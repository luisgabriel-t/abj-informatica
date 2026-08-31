// ================================================================
//  ABJ Informatica - Scripts principais
//  Arquivo: js/main.js
// ================================================================

window.addEventListener('scroll', function() {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

function toggleMenu() {
  var links = document.querySelector('.nav-links');
  if (links.style.display === 'flex') {
    links.style.display = 'none';
  } else {
    links.style.display = 'flex';
    links.style.flexDirection = 'column';
    links.style.position = 'absolute';
    links.style.top = '70px'; links.style.left = '0'; links.style.right = '0';
    links.style.background = 'rgba(10,10,10,0.98)';
    links.style.padding = '24px'; links.style.gap = '20px';
    links.style.borderBottom = '1px solid rgba(255,255,255,0.08)';
  }
}

window.addEventListener('scroll', function() {
  var pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  var bar = document.getElementById('scroll-bar');
  if (bar) bar.style.width = pct + '%';
  var btn = document.getElementById('back-top');
  if (btn) btn.classList.toggle('visible', window.scrollY > 400);
});

function animateCounter(el, target, suffix) {
  var start = null;
  function step(ts) {
    if (!start) start = ts;
    var p = Math.min((ts - start) / 1800, 1);
    var ease = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(ease * target) + suffix;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
var cObs = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      var el = entry.target, txt = el.textContent;
      if (txt.indexOf('+') > -1) animateCounter(el, parseInt(txt), '+');
      else if (txt.indexOf('%') > -1) animateCounter(el, parseInt(txt), '%');
      cObs.unobserve(el);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num').forEach(function(el) { cObs.observe(el); });

var rObs = new IntersectionObserver(function(entries) {
  entries.forEach(function(e) {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.service-card, .plan-card, .product-card, .maint-item').forEach(function(el) {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease, background 0.3s';
  rObs.observe(el);
});

function enviarWhatsApp() {
  var nome     = document.getElementById('nome').value.trim();
  var telefone = document.getElementById('telefone').value.trim();
  var assunto  = document.getElementById('assunto').value.trim();
  var mensagem = document.getElementById('mensagem').value.trim();
  if (!nome)     { alert('Preencha seu nome.');     return; }
  if (!telefone) { alert('Preencha seu telefone.'); return; }
  var nl = String.fromCharCode(10);
  var texto = 'Nova mensagem - ABJ Informatica' + nl + nl
            + 'Nome: '     + nome     + nl
            + 'Telefone: ' + telefone + nl;
  if (assunto)  texto += 'Assunto: '  + assunto  + nl;
  if (mensagem) texto += nl + 'Mensagem: ' + mensagem;
  var url = 'https://wa.me/5544988398471?text=' + encodeURIComponent(texto);
  window.open(url, '_blank');
  document.getElementById('contato-form').reset();
}

// Dropdown "Contratos" - clique para abrir/fechar (fica fixo até clicar fora ou numa opção)
function toggleContratos(e) {
  e.preventDefault();
  e.stopPropagation();
  var dropdown = document.getElementById('contratos-dropdown');
  dropdown.classList.toggle('open');
  return false;
}
// Fecha o dropdown ao clicar em qualquer lugar fora dele
document.addEventListener('click', function(e) {
  var dropdown = document.getElementById('contratos-dropdown');
  if (dropdown && !dropdown.contains(e.target)) {
    dropdown.classList.remove('open');
  }
});
// Fecha o dropdown ao selecionar uma das opções (Comodato ou SCM)
document.addEventListener('DOMContentLoaded', function() {
  var dropdown = document.getElementById('contratos-dropdown');
  if (dropdown) {
    dropdown.querySelectorAll('.dropdown-menu a').forEach(function(link) {
      link.addEventListener('click', function() {
        dropdown.classList.remove('open');
      });
    });
  }
});
