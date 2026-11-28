/* ==========================================================================
   Volunteering index — language filter.
   The list itself is rendered into the HTML at build time (tools/build.py),
   so it works, and is indexable, with JavaScript switched off.
   ========================================================================== */
(function () {
  'use strict';

  var toolbar = document.querySelector('.post-toolbar');
  if (!toolbar) return;

  var buttons = Array.prototype.slice.call(toolbar.querySelectorAll('.filter-btn'));
  var counter = toolbar.querySelector('.post-count');
  var items = Array.prototype.slice.call(document.querySelectorAll('.post-item'));
  var groups = Array.prototype.slice.call(document.querySelectorAll('.post-year-group'));

  function label(n) {
    return n + (n === 1 ? ' report' : ' reports');
  }

  function apply(lang) {
    var shown = 0;

    items.forEach(function (item) {
      var langs = (item.getAttribute('data-lang') || '').split(' ');
      var match = lang === 'all' || langs.indexOf(lang) !== -1;
      item.hidden = !match;
      if (match) shown++;

      /* an English post and its Ukrainian twin share one entry: point its
         main link and title at the version the reader asked for */
      var link = item.querySelector('[data-href-en]');
      if (link) {
        var v = lang === 'uk' ? 'uk' : 'en';
        link.setAttribute('href', link.getAttribute('data-href-' + v));
        link.textContent = link.getAttribute('data-title-' + v);
        if (v === 'uk') link.setAttribute('lang', 'uk'); else link.removeAttribute('lang');
      }
    });

    /* hide a year when its whole group filtered out */
    groups.forEach(function (group) {
      group.hidden = !group.querySelector('.post-item:not([hidden])');
    });

    /* aria-pressed carries the state for assistive tech; the class carries the
       styling, because attribute-selector restyling did not repaint reliably */
    buttons.forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.setAttribute('aria-pressed', String(on));
      b.classList.toggle('is-on', on);
    });

    if (counter) counter.textContent = label(shown);

    try { history.replaceState(null, '', lang === 'all' ? location.pathname : '?lang=' + lang); }
    catch (e) { /* file:// */ }
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { apply(b.getAttribute('data-lang')); });
  });

  var initial = new URLSearchParams(location.search).get('lang');
  apply(initial === 'en' || initial === 'uk' ? initial : 'all');
})();
