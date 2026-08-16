(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById('tc-theme-btn');

  // 1. Theme Management (Preserved)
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

  // 2. Fetch User IP (Preserved)
  var ipEl = document.getElementById('tc-ip');
  if (ipEl) {
    fetch('https://api.ipify.org?format=json')
      .then(function (r) { return r.json(); })
      .then(function (d) { ipEl.textContent = 'ip: ' + d.ip; })
      .catch(function () { ipEl.textContent = 'ip: local_net'; });
  }

  // 3. Gamer HUD Scroll Progress Indicator
  var progressBar = document.createElement('div');
  progressBar.id = 'tc-scroll-progress';
  document.body.prepend(progressBar);

  function updateScrollProgress() {
    var winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    var height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    var scrolled = (height > 0) ? (winScroll / height) * 100 : 0;
    progressBar.style.width = scrolled + '%';
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  // 4. Mouse-reactive lighting effect on interactive gamer cards
  function initMouseGlow() {
    var cards = document.querySelectorAll('.tc-article, .tc-cat-card, .tc-featured-card, .tc-cyber-card, .tc-box');
    cards.forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', x + 'px');
        card.style.setProperty('--mouse-y', y + 'px');
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMouseGlow);
  } else {
    initMouseGlow();
  }
})();
