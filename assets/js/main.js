(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById('tc-theme-btn');

  var saved = null;
  try { saved = localStorage.getItem('tela-cheia-theme'); } catch (e) {}
  if (saved === 'light') {
    root.setAttribute('data-theme', 'light');
    if (themeBtn) themeBtn.textContent = 'modo escuro';
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var isLight = root.getAttribute('data-theme') === 'light';
      if (isLight) {
        root.setAttribute('data-theme', 'dark');
        themeBtn.textContent = 'modo claro';
        try { localStorage.setItem('tela-cheia-theme', 'dark'); } catch (e) {}
      } else {
        root.setAttribute('data-theme', 'light');
        themeBtn.textContent = 'modo escuro';
        try { localStorage.setItem('tela-cheia-theme', 'light'); } catch (e) {}
      }
    });
  }

  var ipEl = document.getElementById('tc-ip');
  if (ipEl) {
    fetch('https://api.ipify.org?format=json')
      .then(function (r) { return r.json(); })
      .then(function (d) { ipEl.textContent = 'seu ip: ' + d.ip; })
      .catch(function () { ipEl.textContent = 'seu ip: indisponível'; });
  }
})();
