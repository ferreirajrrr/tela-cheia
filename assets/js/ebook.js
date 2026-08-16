(function () {
  // ⚠️ troque pela URL do seu Apps Script (termina com /exec) — veja o passo a passo em assets/apps-script-crm.gs
  var BASE = window.TC_BASE || "";
  var CRM_URL = "https://script.google.com/macros/s/AKfycbwfpBRDqyuv4CVT61reffF_joCFMEZQWliTs08G_Y_Vnjn3d6-8eDw7Ee2okTzMN4CFHw/exec";
  var EBOOK_PATH = BASE + "assets/ebook/checklist-tela-cheia.pdf";

  var overlay = document.getElementById('tc-ebook-overlay');
  if (!overlay) return;

  var form = document.getElementById('tc-ebook-form');
  var msg = document.getElementById('tc-ebook-msg');
  var submitBtn = document.getElementById('tc-ebook-submit-btn');

  function openModal() { overlay.classList.add('is-open'); }
  function closeModal() { overlay.classList.remove('is-open'); }

  document.getElementById('tc-ebook-close').addEventListener('click', closeModal);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) closeModal(); });

  var tab = document.getElementById('tc-ebook-tab');
  if (tab) tab.addEventListener('click', openModal);

  // abre sozinho só na primeira visita, com um pequeno delay
  var seen = null;
  try { seen = localStorage.getItem('tela-cheia-ebook-seen'); } catch (e) {}
  if (!seen) {
    setTimeout(function () {
      openModal();
      try { localStorage.setItem('tela-cheia-ebook-seen', '1'); } catch (e) {}
    }, 2500);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    msg.style.display = 'none';
    msg.className = 'tc-ebook-msg';

    var dados = {
      nome: document.getElementById('tc-ebook-nome').value.trim(),
      sobrenome: document.getElementById('tc-ebook-sobrenome').value.trim(),
      telefone: document.getElementById('tc-ebook-telefone').value.trim(),
      email: document.getElementById('tc-ebook-email').value.trim()
    };

    if (!dados.nome || !dados.email) {
      msg.textContent = 'preencha nome e email pra continuar.';
      msg.classList.add('is-error');
      msg.style.display = 'block';
      return;
    }

    if (CRM_URL.indexOf('COLE_AQUI') !== -1) {
      // apps script ainda não configurado — libera o download mesmo assim, só avisa no console
      console.warn('CRM_URL não configurada em assets/js/ebook.js — os dados não estão sendo salvos ainda.');
      startDownload();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'enviando...';

    fetch(CRM_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(dados)
    }).then(function () {
      startDownload();
    }).catch(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = 'baixar ebook grátis';
      msg.textContent = 'algo deu errado, tenta de novo em instantes.';
      msg.classList.add('is-error');
      msg.style.display = 'block';
    });
  });

  function startDownload() {
    msg.textContent = 'prontinho! seu download vai começar em instantes.';
    msg.classList.add('is-success');
    msg.style.display = 'block';
    submitBtn.textContent = 'baixado ✓';

    var link = document.createElement('a');
    link.href = EBOOK_PATH;
    link.download = 'checklist-tela-cheia.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(closeModal, 1800);
  }
})();
