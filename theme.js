/* Remember the chosen appearance across all Aimdriod pages. */
(function () {
  'use strict';
  var key = 'aimdriod-theme';
  var root = document.documentElement;
  var theme = 'dark';
  try { if (localStorage.getItem(key) === 'light') theme = 'light'; } catch (err) { /* Storage may be blocked. */ }
  root.setAttribute('data-theme', theme);
  function updateButton() {
    var light = theme === 'light';
    var button = document.getElementById('theme-toggle');
    if (!button) return;
    button.title = light ? 'Switch to dark mode' : 'Switch to light mode';
    button.setAttribute('aria-label', button.title);
    button.querySelector('svg').innerHTML = light
      ? '<path d="M20.9 13.4A9 9 0 0 1 10.6 3.1 9 9 0 1 0 20.9 13.4Z"/>'
      : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = light ? '#f8f9f5' : '#090909';
  }
  document.addEventListener('DOMContentLoaded', function () {
    updateButton();
    var button = document.getElementById('theme-toggle');
    if (!button) return;
    button.addEventListener('click', function () {
      theme = theme === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', theme);
      try { localStorage.setItem(key, theme); } catch (err) { /* Current page still works. */ }
      updateButton();
    });
  });
  window.addEventListener('storage', function (event) {
    if (event.key !== key && event.key !== null) return;
    theme = event.newValue === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', theme);
    updateButton();
  });
})();
