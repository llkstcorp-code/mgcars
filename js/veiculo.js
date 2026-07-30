// ============================================
// Página de detalhe do veículo
// ============================================

const params2 = new URLSearchParams(location.search);
const id = params2.get('id');
const veiculo = getVeiculoPorId(id);

const container = document.getElementById('veiculoDetalhe');
const extras = document.getElementById('veiculoExtras');
const crumb = document.getElementById('crumb-nome');

if (!veiculo) {
  container.innerHTML = `
    <div class="empty-state" style="grid-column: 1 / -1;">
      <h3>Veículo não encontrado</h3>
      <p>O veículo que você procura não está mais disponível.</p>
      <a href="estoque.html" class="btn btn-primary" style="margin-top: 24px;">Voltar ao estoque</a>
    </div>
  `;
} else {
  document.title = `${veiculo.marca} ${veiculo.modelo} ${veiculo.ano} — MG Cars`;
  crumb.textContent = `${veiculo.marca} ${veiculo.modelo}`;

  const galeria = veiculo.galeria && veiculo.galeria.length ? veiculo.galeria : [veiculo.imagem];
  const parcela = (veiculo.preco * 0.02).toFixed(0);
  const parcelaFmt = (parcela * 1).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 });

  container.innerHTML = `
    <div class="galeria">
      <div class="galeria-main">
        <img id="galeriaMain" src="${galeria[0]}" alt="${veiculo.marca} ${veiculo.modelo}">
        ${veiculo.destaque ? '<span class="badge" style="top: 20px; right: 20px; left: auto;">Destaque</span>' : ''}
      </div>
      ${galeria.length > 1 ? `
        <div class="galeria-thumbs">
          ${galeria.map((img, i) => `
            <div class="galeria-thumb ${i === 0 ? 'active' : ''}" data-src="${img}">
              <img src="${img}" alt="Foto ${i+1}" loading="lazy">
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>

    <aside class="veiculo-info-panel">
      <div class="veiculo-marca">${veiculo.marca}</div>
      <h1>${veiculo.modelo}</h1>
      <div class="ano-km">${veiculo.ano}/${veiculo.anoModelo} · ${formatarKm(veiculo.km)} · ${veiculo.cor}</div>

      <div class="preco-grande">${formatarPreco(veiculo.preco)}</div>
      <div class="parcelas">ou 60x de <strong style="color: var(--text);">${parcelaFmt}</strong> — sem entrada*</div>

      <div class="painel-actions">
        <a href="https://wa.me/551140028922?text=Ol%C3%A1!%20Tenho%20interesse%20no%20${encodeURIComponent(veiculo.marca + ' ' + veiculo.modelo + ' ' + veiculo.ano)}"
           target="_blank" rel="noopener" class="btn btn-primary btn-lg">
          <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg>
          Falar no WhatsApp
        </a>
        <a href="contato.html?veiculo=${veiculo.id}" class="btn btn-outline">Simular financiamento</a>
        <a href="tel:+551140028922" class="btn btn-ghost" style="text-align:center;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          (11) 4002-8922
        </a>
      </div>

      <div style="margin-top: 24px; padding-top: 20px; border-top: 1px solid var(--border); display: flex; gap: 12px; font-size: 0.8rem; color: var(--text-muted);">
        <span style="display: inline-flex; align-items: center; gap: 6px;">
          <svg viewBox="0 0 24 24" fill="none" stroke="var(--red)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
          Vistoriado
        </span>
        <span style="display: inline-flex; align-items: center; gap: 6px;">
          <svg viewBox="0 0 24 24" fill="none" stroke="var(--red)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
          Docs em dia
        </span>
        <span style="display: inline-flex; align-items: center; gap: 6px;">
          <svg viewBox="0 0 24 24" fill="none" stroke="var(--red)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
          Garantia
        </span>
      </div>
    </aside>
  `;

  // Extras: specs, opcionais, similares
  const similares = VEICULOS.filter(v => v.id !== veiculo.id && v.categoria === veiculo.categoria).slice(0, 3);

  extras.innerHTML = `
    <div class="detalhe-section">
      <h3>Ficha técnica</h3>
      <div class="specs-detalhe">
        <div class="spec-item"><span class="spec-item-label">Marca</span><span class="spec-item-value">${veiculo.marca}</span></div>
        <div class="spec-item"><span class="spec-item-label">Modelo</span><span class="spec-item-value">${veiculo.modelo}</span></div>
        <div class="spec-item"><span class="spec-item-label">Ano</span><span class="spec-item-value">${veiculo.ano}/${veiculo.anoModelo}</span></div>
        <div class="spec-item"><span class="spec-item-label">Quilometragem</span><span class="spec-item-value">${formatarKm(veiculo.km)}</span></div>
        <div class="spec-item"><span class="spec-item-label">Motor</span><span class="spec-item-value">${veiculo.motor}</span></div>
        <div class="spec-item"><span class="spec-item-label">Potência</span><span class="spec-item-value">${veiculo.potencia}</span></div>
        <div class="spec-item"><span class="spec-item-label">Câmbio</span><span class="spec-item-value">${veiculo.cambio}</span></div>
        <div class="spec-item"><span class="spec-item-label">Combustível</span><span class="spec-item-value">${veiculo.combustivel}</span></div>
        <div class="spec-item"><span class="spec-item-label">Cor</span><span class="spec-item-value">${veiculo.cor}</span></div>
        <div class="spec-item"><span class="spec-item-label">Portas</span><span class="spec-item-value">${veiculo.portas}</span></div>
        <div class="spec-item"><span class="spec-item-label">Final placa</span><span class="spec-item-value">${veiculo.final}</span></div>
        <div class="spec-item"><span class="spec-item-label">Categoria</span><span class="spec-item-value">${veiculo.categoria}</span></div>
      </div>
    </div>

    <div class="detalhe-section">
      <h3>Itens & opcionais</h3>
      <div class="opcionais-lista">
        ${veiculo.opcionais.map(o => `<div class="opcional">${o}</div>`).join('')}
      </div>
    </div>

    ${similares.length ? `
      <div class="detalhe-section">
        <h3>Você também pode gostar</h3>
        <div class="veiculos-grid">
          ${similares.map(renderCardVeiculo).join('')}
        </div>
      </div>
    ` : ''}
  `;

  // Galeria interativa
  document.querySelectorAll('.galeria-thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      document.querySelectorAll('.galeria-thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      const mainImg = document.getElementById('galeriaMain');
      mainImg.style.opacity = '0';
      setTimeout(() => {
        mainImg.src = thumb.dataset.src;
        mainImg.style.opacity = '1';
      }, 150);
    });
  });

  aplicarAnimacoes();
}
