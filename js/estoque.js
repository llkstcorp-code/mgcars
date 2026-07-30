// ============================================
// Página de Estoque — filtros e listagem
// ============================================

const grid = document.getElementById('estoqueGrid');
const emptyState = document.getElementById('emptyState');
const countEl = document.getElementById('countVeiculos');

const fMarca = document.getElementById('fMarca');
const fCategoria = document.getElementById('fCategoria');
const fCambio = document.getElementById('fCambio');
const fPreco = document.getElementById('fPreco');
const fOrdem = document.getElementById('fOrdem');
const btnLimpar = document.getElementById('limparFiltros');

// Popular selects dinamicamente
const marcas = [...new Set(VEICULOS.map(v => v.marca))].sort();
marcas.forEach(m => fMarca.innerHTML += `<option value="${m}">${m}</option>`);

const categorias = [...new Set(VEICULOS.map(v => v.categoria))].sort();
categorias.forEach(c => fCategoria.innerHTML += `<option value="${c}">${c}</option>`);

// Ler categoria da URL (?cat=SUV)
const params = new URLSearchParams(location.search);
if (params.get('cat')) fCategoria.value = params.get('cat');

function filtrarERenderizar() {
  let lista = [...VEICULOS];

  if (fMarca.value) lista = lista.filter(v => v.marca === fMarca.value);
  if (fCategoria.value) lista = lista.filter(v => v.categoria === fCategoria.value);
  if (fCambio.value) lista = lista.filter(v => v.cambio.startsWith(fCambio.value));
  if (fPreco.value) lista = lista.filter(v => v.preco <= parseInt(fPreco.value));

  // Ordenação
  switch (fOrdem.value) {
    case 'preco-asc': lista.sort((a, b) => a.preco - b.preco); break;
    case 'preco-desc': lista.sort((a, b) => b.preco - a.preco); break;
    case 'km-asc': lista.sort((a, b) => a.km - b.km); break;
    case 'ano-desc': lista.sort((a, b) => b.ano - a.ano); break;
    default: lista.sort((a, b) => (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0));
  }

  countEl.textContent = lista.length;

  if (lista.length === 0) {
    grid.style.display = 'none';
    emptyState.style.display = 'block';
  } else {
    grid.style.display = 'grid';
    emptyState.style.display = 'none';
    grid.innerHTML = lista.map(renderCardVeiculo).join('');
    aplicarAnimacoes();
  }
}

[fMarca, fCategoria, fCambio, fPreco, fOrdem].forEach(el => {
  el.addEventListener('change', filtrarERenderizar);
});

btnLimpar.addEventListener('click', () => {
  fMarca.value = fCategoria.value = fCambio.value = fPreco.value = '';
  fOrdem.value = 'destaque';
  filtrarERenderizar();
});

filtrarERenderizar();
