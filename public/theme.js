// Metro's colour theme: System (follows the device), Light or Dark. The choice is saved on this device.
(function () {
  var root = document.documentElement;
  var KEY = 'metros-theme';
  var media = matchMedia('(prefers-color-scheme: light)');
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function apply(choice) {
    if (choice === 'light' || choice === 'dark') root.dataset.theme = choice; else delete root.dataset.theme;
    var dark = choice === 'dark' || (choice !== 'light' && !media.matches);
    root.dataset.mode = dark ? 'dark' : 'light';
    root.dataset.tone = dark ? 'dark' : 'light';
    var bg = getComputedStyle(root).getPropertyValue('--p-bg').trim();
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta && bg) meta.setAttribute('content', bg);
    document.querySelectorAll('[data-theme-choice]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.themeChoice === (choice || 'system')));
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-theme-choice]');
    if (!b) return;
    var c = b.dataset.themeChoice;
    try { if (c === 'system') localStorage.removeItem(KEY); else localStorage.setItem(KEY, c); } catch (err) {}
    apply(c === 'system' ? null : c);
  });
  media.addEventListener('change', function () { if (!saved()) apply(null); });
  apply(saved());
})();

// In the phone and tablet menu, tapping "Products" opens its list (as its arrow does) instead of jumping down the page.
document.addEventListener('click', function (e) {
  var link = e.target.closest && e.target.closest('.nav.is-open .nav__item > .nav__link');
  if (!link) return;
  var btn = link.parentElement.querySelector('.nav__expand');
  if (!btn) return;
  e.preventDefault();
  e.stopPropagation();
  btn.click();
}, true);
