(function () {
  var POSTS = [
    { 
      title: "Elden Ring: Tarnished Edition chega ao Switch 2 em 28 de agosto", 
      url: "posts/elden-ring-tarnished-edition-switch2.html", 
      cat: "jogos", 
      tag: "news", 
      tagLabel: ".notícia", 
      excerpt: "A versão definitiva de Elden Ring estreia no Switch 2 com a expansão Shadow of the Erdtree e novidades exclusivas de hardware.", 
      img: "assets/img/hero-elden-ring.svg", 
      featured: true, 
      pick: true 
    },
    { 
      title: "Turbine seu Windows: 8 ajustes nativos para deixar o PC mais rápido", 
      url: "posts/otimizar-windows-11.html", 
      cat: "windows", 
      tag: "tutorial", 
      tagLabel: ".tutorial", 
      img: "assets/img/hero-windows.svg", 
      pick: true 
    },
    { 
      title: "Windows 10 ou Windows 11: qual vale mais a pena instalar em 2026?", 
      url: "posts/windows-10-ou-11.html", 
      cat: "windows", 
      tag: "tutorial", 
      tagLabel: ".comparativo", 
      img: "assets/img/hero-w10-11.svg" 
    },
    { 
      title: "Como fazer backup automático dos seus arquivos no Windows com segurança", 
      url: "posts/backup-automatico-windows.html", 
      cat: "windows", 
      tag: "tutorial", 
      tagLabel: ".tutorial", 
      img: "assets/img/hero-backup.svg" 
    },
    { 
      title: "PC travando ao abrir programas? Veja 5 causas comuns e como resolver", 
      url: "posts/pc-travando-ao-abrir-programas.html", 
      cat: "windows", 
      tag: "dica", 
      tagLabel: ".solução", 
      img: "assets/img/hero-erro-pc.svg" 
    },
    { 
      title: "Como saber se o seu PC roda um jogo antes de comprar", 
      url: "posts/como-saber-se-pc-roda-jogo.html", 
      cat: "jogos", 
      tag: "tutorial", 
      tagLabel: ".tutorial", 
      img: "assets/img/hero-requisitos.svg", 
      pick: true 
    },
    { 
      title: "RetroArch: como configurar o seu primeiro emulador com segurança", 
      url: "posts/configurar-retroarch-emulador.html", 
      cat: "jogos", 
      tag: "download", 
      tagLabel: ".guia", 
      img: "assets/img/hero-retroarch.svg" 
    },
    { 
      title: "Configurações gráficas: como ganhar FPS sem perder qualidade visual", 
      url: "posts/configuracoes-graficas-fps.html", 
      cat: "jogos", 
      tag: "dica", 
      tagLabel: ".dica", 
      img: "assets/img/hero-fps.svg" 
    },
    { 
      title: "Mods essenciais para dar vida nova aos jogos clássicos", 
      url: "posts/mods-essenciais-jogos-classicos.html", 
      cat: "jogos", 
      tag: "download", 
      tagLabel: ".guia", 
      img: "assets/img/hero-mods.svg" 
    }
  ];

  // 1. News Ticker
  var ticker = document.getElementById('tc-ticker-track');
  if (ticker) {
    var items = POSTS.slice(0, 6).map(function (p) { return '<span>[DESTAQUE]</span>' + p.title; });
    ticker.innerHTML = items.concat(items).map(function (t) {
      return '<span class="tc-ticker-item">' + t + '</span>';
    }).join('');
  }

  // 2. Featured Hero Card
  var featured = POSTS.find(function (p) { return p.featured; });
  var featuredEl = document.getElementById('tc-featured-card');
  if (featured && featuredEl) {
    featuredEl.href = featured.url;
    featuredEl.innerHTML =
      '<img src="' + featured.img + '" alt="' + featured.title + '">' +
      '<div class="tc-featured-content">' +
      '<p class="tc-featured-tag">$ em destaque // lançamento</p>' +
      '<h2>' + featured.title + '</h2>' +
      (featured.excerpt ? '<p>' + featured.excerpt + '</p>' : '') +
      '</div>';
  }

  // 3. Grid of Articles (Search + Tabs + Category Chips)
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

    grid.innerHTML = list.map(function (p, index) {
      var delay = (index % 4) * 0.08;
      return '<a class="tc-article tc-reveal" href="' + p.url + '" style="text-decoration:none; animation-delay:' + delay + 's;">' +
        '<div>' +
        '<p class="title">' + p.title + '</p>' +
        '<p class="meta">// ' + p.cat + ' • ' + p.tag + '</p>' +
        '</div>' +
        '<span class="tc-tag tag-' + (p.tag === 'news' ? 'download' : p.tag) + '">' + p.tagLabel + '</span>' +
        '</a>';
    }).join('');

    if (emptyMsg) emptyMsg.style.display = list.length ? 'none' : 'block';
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

  // Scroll Entrance Observer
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
    }, { threshold: 0.1 });
    els.forEach(function (el) { obs.observe(el); });
  }

  // Top scroll button listener
  var topBtn = document.getElementById('tc-top-btn');
  if (topBtn) {
    window.addEventListener('scroll', function () {
      topBtn.classList.toggle('is-visible', window.scrollY > 400);
    }, { passive: true });
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
