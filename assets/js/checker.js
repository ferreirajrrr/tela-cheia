(function () {
  var btn = document.getElementById('tc-check-btn');
  if (!btn) return;

  btn.addEventListener('click', function () {
    var cores = navigator.hardwareConcurrency || null;
    var mem = navigator.deviceMemory || null;
    var tier = 'médio';
    var games = ['CS2', 'Valorant', 'Stardew Valley'];

    if ((cores && cores <= 2) || (mem && mem <= 2)) {
      tier = 'leve';
      games = ['Stardew Valley', 'Among Us', 'jogos via emulador retrô'];
    } else if (cores && cores >= 8 && mem && mem >= 8) {
      tier = 'pesado';
      games = ['Cyberpunk 2077', "Baldur's Gate 3", 'Elden Ring'];
    }

    document.getElementById('tc-cores').textContent = cores ? cores : 'não detectado';
    document.getElementById('tc-mem').textContent = mem ? (mem + ' gb') : 'não detectado';
    document.getElementById('tc-tier').textContent = tier;

    var list = document.getElementById('tc-games');
    list.innerHTML = '';
    games.forEach(function (g) {
      var li = document.createElement('li');
      li.textContent = g;
      list.appendChild(li);
    });

    document.getElementById('tc-result').style.display = 'block';
  });
})();
