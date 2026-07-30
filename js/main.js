// ============================================
// MG Cars — Comportamento geral
// ============================================

// --- Nav scroll ---
const nav = document.getElementById('nav');
if (nav) {
  const onScroll = () => {
    if (window.scrollY > 20) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// --- Nav mobile toggle ---
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.addEventListener('click', e => {
    if (e.target.tagName === 'A') navLinks.classList.remove('open');
  });
}

// --- Fade-up animações ao scrollar ---
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -80px 0px' });

// Aplica animação em elementos de seção depois do render
function aplicarAnimacoes() {
  document.querySelectorAll('.veiculo-card, .beneficio, .depoimento, .categoria-card, .info-card, .spec-item, .opcional').forEach(el => {
    el.classList.add('fade-up');
    io.observe(el);
  });
}

// --- Renderiza card de veículo ---
function renderCardVeiculo(v) {
  return `
    <a href="veiculo.html?id=${v.id}" class="veiculo-card">
      <div class="veiculo-img">
        ${v.destaque ? '<span class="badge">Destaque</span>' : ''}
        <img src="${v.imagem}" alt="${v.marca} ${v.modelo}" loading="lazy">
      </div>
      <div class="veiculo-body">
        <div class="veiculo-marca">${v.marca}</div>
        <div class="veiculo-nome">${v.modelo}</div>
        <div class="veiculo-specs">
          <span class="spec"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="16" y1="2" x2="16" y2="6"/></svg> ${v.ano}/${v.anoModelo}</span>
          <span class="spec"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> ${formatarKm(v.km)}</span>
          <span class="spec"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6"/><path d="M10 20H4v-6"/><path d="M20 4l-8 8"/><path d="M4 20l8-8"/></svg> ${v.cambio.split(' ')[0]}</span>
        </div>
        <div class="veiculo-footer">
          <div class="veiculo-preco">
            <small>a partir de</small>
            ${formatarPreco(v.preco)}
          </div>
          <span class="veiculo-cta">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </span>
        </div>
      </div>
    </a>
  `;
}

// --- Homepage: renderizar destaques ---
const destaquesGrid = document.getElementById('destaquesGrid');
if (destaquesGrid && typeof VEICULOS !== 'undefined') {
  const destaques = VEICULOS.filter(v => v.destaque).slice(0, 6);
  destaquesGrid.innerHTML = destaques.map(renderCardVeiculo).join('');
}

// --- Homepage: contadores de categoria ---
if (typeof VEICULOS !== 'undefined') {
  ['Hatch', 'Sedan', 'SUV', 'Picape', 'Premium'].forEach(cat => {
    const el = document.getElementById(`cat-count-${cat}`);
    if (el) {
      const count = VEICULOS.filter(v => v.categoria === cat).length;
      el.textContent = `${count} ${count === 1 ? 'veículo' : 'veículos'}`;
    }
  });
}

// Aplica animações depois que tudo foi renderizado
aplicarAnimacoes();
