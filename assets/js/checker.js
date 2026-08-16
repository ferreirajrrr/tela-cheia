(function () {
  var checkBtn = document.getElementById('tc-check-btn');
  var resultEl = document.getElementById('tc-result');
  var coresEl = document.getElementById('tc-cores');
  var memEl = document.getElementById('tc-mem');
  var tierEl = document.getElementById('tc-tier');
  var gamesEl = document.getElementById('tc-games');

  var currentRes = '1080p';

  var GAME_BENCHMARKS = [
    { name: "Elden Ring: Tarnished Ed.", baseFps: { '1080p': 60, '1440p': 50, '4k': 35 }, type: "AAA / Ação RPG" },
    { name: "Counter-Strike 2 / Valorant", baseFps: { '1080p': 240, '1440p': 180, '4k': 120 }, type: "Competitivo FPS" },
    { name: "Cyberpunk 2077 / Ray Tracing", baseFps: { '1080p': 55, '1440p': 42, '4k': 28 }, type: "Heavy AAA" },
    { name: "RetroArch & Emuladores (PS2/Switch)", baseFps: { '1080p': 120, '1440p': 120, '4k': 60 }, type: "Emulação" },
    { name: "GTA V / Red Dead Redemption II", baseFps: { '1080p': 90, '1440p': 72, '4k': 48 }, type: "Mundo Aberto" }
  ];

  // Resolution selector buttons
  var resBtns = document.querySelectorAll('.tc-res-btn');
  resBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      resBtns.forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      currentRes = btn.getAttribute('data-res') || '1080p';
      if (resultEl && resultEl.style.display !== 'none') {
        runBenchmark();
      }
    });
  });

  function runBenchmark() {
    var cores = navigator.hardwareConcurrency || 4;
    var mem = navigator.deviceMemory || 8;

    if (coresEl) coresEl.textContent = cores + ' NÚCLEOS';
    if (memEl) memEl.textContent = 'APROX. ' + mem + ' GB';

    var multiplier = 1;
    var tier = 'MID-RANGE';
    var tierColor = 'var(--accent-cyan)';

    if (cores >= 8 && mem >= 16) {
      tier = 'BEAST RIG';
      multiplier = 1.4;
      tierColor = 'var(--accent-red)';
    } else if (cores >= 6 || mem >= 8) {
      tier = 'HIGH-END';
      multiplier = 1.15;
      tierColor = 'var(--accent-cyan)';
    } else if (cores >= 4) {
      tier = 'MID-RANGE';
      multiplier = 0.85;
      tierColor = '#ffb703';
    } else {
      tier = 'ENTRY LEVEL';
      multiplier = 0.6;
      tierColor = '#9c9c9e';
    }

    if (tierEl) {
      tierEl.textContent = tier;
      tierEl.style.color = tierColor;
    }

    if (gamesEl) {
      gamesEl.innerHTML = GAME_BENCHMARKS.map(function (game) {
        var base = game.baseFps[currentRes] || 60;
        var estimatedFps = Math.min(240, Math.round(base * multiplier));
        var barWidth = Math.min(100, Math.round((estimatedFps / 144) * 100));

        return '<li class="tc-fps-item">' +
          '<div class="tc-fps-info">' +
          '<span class="tc-fps-game">' + game.name + '</span>' +
          '<span class="tc-label" style="font-size:10px;">' + game.type + ' • ' + currentRes.toUpperCase() + '</span>' +
          '</div>' +
          '<div style="display:flex; align-items:center; gap:12px;">' +
          '<div class="tc-fps-bar-wrap"><div class="tc-fps-bar" style="width: ' + barWidth + '%;"></div></div>' +
          '<span class="tc-fps-val">' + estimatedFps + ' FPS</span>' +
          '</div>' +
          '</li>';
      }).join('');
    }

    if (resultEl) resultEl.style.display = 'block';
  }

  if (checkBtn) {
    checkBtn.addEventListener('click', runBenchmark);
  }
})();
