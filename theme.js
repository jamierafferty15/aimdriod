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
    button.setAttribute('aria-pressed', String(light));
    button.title = light ? 'Switch to dark mode' : 'Switch to light mode';
    button.querySelector('.theme-label').textContent = light ? 'Dark mode' : 'Light mode';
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
