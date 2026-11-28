/* Metro's — small enhancements. The page works without this file. */
(function () {
  'use strict';

  var root = document.documentElement;
  var STORAGE_KEY = 'metros-theme';

  /* ---------- Theme: system / light / dark ---------- */
  var themeButtons = document.querySelectorAll('[data-theme-choice]');
  var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  var themeColorMetas = document.querySelectorAll('meta[name="theme-color"]');

  function currentChoice() {
    var t = root.getAttribute('data-theme');
    return t === 'light' || t === 'dark' ? t : 'system';
  }

  function syncThemeColor() {
    var choice = currentChoice();
    var isDark = choice === 'dark' || (choice === 'system' && darkQuery.matches);
    themeColorMetas.forEach(function (m) {
      m.setAttribute('content', isDark ? '#17122B' : '#FFFBF3');
    });
  }

  function applyTheme(choice) {
    if (choice === 'light' || choice === 'dark') {
      root.setAttribute('data-theme', choice);
    } else {
      root.removeAttribute('data-theme');
    }
    try {
      if (choice === 'system') localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, choice);
    } catch (e) { /* private mode: theme still applies for this visit */ }
    themeButtons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-theme-choice') === choice));
    });
    syncThemeColor();
  }

  themeButtons.forEach(function (b) {
    b.addEventListener('click', function () { applyTheme(b.getAttribute('data-theme-choice')); });
  });
  if (darkQuery.addEventListener) darkQuery.addEventListener('change', syncThemeColor);
  applyTheme(currentChoice());

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var menu = document.getElementById('mobile-menu');

  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuBtn.focus();
      }
    });
    window.matchMedia('(min-width: 861px)').addEventListener('change', function (e) {
      if (e.matches) setMenu(false);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduceMotion) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Contact form ----------
     With a Formspree ID: sends in the background and shows a thank-you.
     Without one (action still says YOUR_FORM_ID): opens the visitor's
     email app with the message filled in. */
  var form = document.querySelector('form.rsvp');
  if (form) {
    var note = form.querySelector('.rsvp__note');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(form);

      if (form.action.indexOf('YOUR_FORM_ID') !== -1) {
        var to = form.getAttribute('data-fallback-email');
        var subject = 'Hello Metro\'s: ' + (data.get('topic') || 'Message');
        var body = data.get('message') + '\n\n' + data.get('name') + '\n' + data.get('email');
        window.location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        note.textContent = 'Opening your email app…';
        return;
      }

      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      note.textContent = 'Sending…';
      fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        .then(function (res) {
          if (!res.ok) throw new Error('Request failed');
          form.reset();
          note.textContent = 'Thanks! Your message is on its way. We\'ll reply soon.';
        })
        .catch(function () {
          note.textContent = 'Sorry, that didn\'t send. Please email us at ' + form.getAttribute('data-fallback-email') + '.';
        })
        .then(function () { btn.disabled = false; });
    });
  }
})();
