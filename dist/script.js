/* MUE / Minecraft Unity Edition — theme + mobile menu */
(function () {
  var themeButton = document.getElementById('themeButton');
  function syncThemeIcon() {
    if (themeButton) themeButton.textContent =
      document.documentElement.dataset.theme === 'light' ? '☾' : '☀';
  }
  if (themeButton) {
    themeButton.addEventListener('click', function () {
      var next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('mue-theme', next); } catch (e) {}
      syncThemeIcon();
    });
    syncThemeIcon();
  }

  var menuButton = document.getElementById('menuButton');
  var nav = document.getElementById('mainNav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function () {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
