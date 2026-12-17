// Norwegian by default. ?lang=en (or #en) opens the English version, e.g. for the English App Store listing.
(function () {
  var root = document.documentElement;
  var q = new URLSearchParams(location.search).get('lang');
  var lang = q === 'en' || location.hash === '#en' ? 'en' : q === 'nb' || q === 'no' ? 'nb' : null;
  if (!lang) { try { lang = localStorage.getItem('miniro-site-lang'); } catch (e) {} }
  function set(l) {
    root.dataset.lang = l;
    root.lang = l === 'en' ? 'en' : 'nb';
    document.querySelectorAll('.langs button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.value === l)); });
    document.querySelectorAll('a[data-keep-lang]').forEach(function (a) {
      var u = new URL(a.getAttribute('href'), location.href);
      if (l === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang');
      a.href = (u.pathname.split('/').pop() || './') + u.search;
    });
    var t = document.querySelector('title[data-' + l + ']');
    if (t) document.title = t.getAttribute('data-' + l);
  }
  lang = lang === 'en' ? 'en' : 'nb';
  root.dataset.lang = lang;
  document.addEventListener('DOMContentLoaded', function () { set(lang); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.langs button');
    if (!b) return;
    set(b.value);
    try { localStorage.setItem('miniro-site-lang', b.value); } catch (e2) {}
  });
})();
