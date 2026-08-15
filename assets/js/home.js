(function () {
  var POSTS = [
    { title: "Elden Ring: Tarnished Edition chega ao Switch 2 em 28 de agosto", url: "posts/elden-ring-tarnished-edition-switch2.html", cat: "jogos", tag: "news", tagLabel: ".news", excerpt: "A versão definitiva de Elden Ring estreia no Switch 2 com Shadow of the Erdtree incluso.", img: "assets/img/hero-elden-ring.png", featured: true, pick: true },
    { title: "Turbine seu Windows: 8 ajustes nativos pra deixar seu PC mais rápido", url: "posts/otimizar-windows-11.html", cat: "windows", tag: "tutorial", tagLabel: ".tutorial", img: "assets/img/hero-windows.png", pick: true },
    { title: "Windows 10 ou 11: qual instalar em 2026", url: "posts/windows-10-ou-11.html", cat: "windows", tag: "tutorial", tagLabel: ".tutorial", img: "assets/img/hero-w10-11.png" },
    { title: "Como fazer backup automático dos seus arquivos no Windows", url: "posts/backup-automatico-windows.html", cat: "windows", tag: "tutorial", tagLabel: ".tutorial", img: "assets/img/hero-backup.png" },
    { title: "PC travando ao abrir programas: 5 causas comuns e como resolver", url: "posts/pc-travando-ao-abrir-programas.html", cat: "windows", tag: "dica", tagLabel: ".dica", img: "assets/img/hero-erro-pc.png" },
    { title: "Como saber se seu PC roda um jogo antes de comprar", url: "posts/como-saber-se-pc-roda-jogo.html", cat: "jogos", tag: "tutorial", tagLabel: ".tutorial", img: "assets/img/hero-requisitos.png", pick: true },
    { title: "RetroArch: como configurar seu primeiro emulador com segurança", url: "posts/configurar-retroarch-emulador.html", cat: "jogos", tag: "download", tagLabel: ".download", img: "assets/img/hero-retroarch.png" },
    { title: "Configurações gráficas pra ganhar FPS sem perder qualidade", url: "posts/configuracoes-graficas-fps.html", cat: "jogos", tag: "dica", tagLabel: ".dica", img: "assets/img/hero-fps.png" },
    { title: "Mods essenciais pra revitalizar jogos clássicos", url: "posts/mods-essenciais-jogos-classicos.html", cat: "jogos", tag: "download", tagLabel: ".download", img: "assets/img/hero-mods.png" }
  ];

  // ticker: mostra as 6 últimas atualizações passando devagar
  var ticker = document.getElementById('tc-ticker-track');
  if (ticker) {
    var items = POSTS.slice(0, 6).map(function (p) { return '<span>&gt;_</span>' + p.title; });
    ticker.innerHTML = items.concat(items).map(function (t) {
      return '<span class="tc-ticker-item">' + t + '</span>';
    }).join('');
  }

  // matéria em destaque
  var featured = POSTS.find(function (p) { return p.featured; });
  var featuredEl = document.getElementById('tc-featured-card');
  if (featured && featuredEl) {
    featuredEl.href = featured.url;
    featuredEl.innerHTML =
      '<img src="' + featured.img + '" alt="' + featured.title + '">' +
      '<div class="tc-featured-content">' +
      '<p class="tc-featured-tag">$ em destaque</p>' +
      '<h2>' + featured.title + '</h2>' +
      (featured.excerpt ? '<p>' + featured.excerpt + '</p>' : '') +
      '</div>';
  }

  // grid de artigos: busca + abas (recentes / destaques) + chips de categoria
  var grid = document.getElementById('tc-article-grid');
  var emptyMsg = document.getElementById('tc-empty-search');
  var currentTab = 'recentes';
  var currentCat = 'todos';
  var currentQuery = '';

  function render() {
    var list = POSTS.filter(function (p) { return !p.featured; });

    if (currentTab === 'destaques') {
      list = list.filter(function (p) { return p.pick; });
    }
    if (currentCat !== 'todos') {
      list = list.filter(function (p) { return p.cat === currentCat; });
    }
    if (currentQuery.trim()) {
      var q = currentQuery.trim().toLowerCase();
      list = list.filter(function (p) { return p.title.toLowerCase().indexOf(q) !== -1; });
    }

    grid.innerHTML = list.map(function (p) {
      return '<a class="tc-article tc-reveal" href="' + p.url + '" style="text-decoration:none;">' +
        '<div><p class="title">' + p.title + '</p><p class="meta">' + p.cat + ' · ' + p.tag + '</p></div>' +
        '<span class="tc-tag tag-' + (p.tag === 'news' ? 'download' : p.tag) + '">' + p.tagLabel + '</span>' +
        '</a>';
    }).join('');

    emptyMsg.style.display = list.length ? 'none' : 'block';
    observeReveals();
  }

  document.querySelectorAll('.tc-tab-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.tc-tab-btn').forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      currentTab = btn.getAttribute('data-tab');
      render();
    });
  });

  document.querySelectorAll('.tc-chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      document.querySelectorAll('.tc-chip').forEach(function (c) { c.classList.remove('is-active'); });
      chip.classList.add('is-active');
      currentCat = chip.getAttribute('data-cat');
      render();
    });
  });

  var searchInput = document.getElementById('tc-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      currentQuery = searchInput.value;
      render();
    });
  }

  render();

  // animação de entrada dos cards ao rolar a página
  function observeReveals() {
    var els = document.querySelectorAll('.tc-reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    els.forEach(function (el) { obs.observe(el); });
  }

  // botão de voltar ao topo
  var topBtn = document.getElementById('tc-top-btn');
  if (topBtn) {
    window.addEventListener('scroll', function () {
      topBtn.classList.toggle('is-visible', window.scrollY > 500);
    });
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
