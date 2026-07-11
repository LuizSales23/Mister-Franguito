let categoriaAtiva = 'todos';

function extrairCategorias() {
  const nomes = produtos.map((p) => p.categoria);
  return [...new Set(nomes)];
}

function renderizarCategorias() {
  const nav = document.querySelector('.categoria-nav');
  if (!nav) return;

  const todas = extrairCategorias();
  let html = '<button class="categoria-btn active" data-categoria="todos">Todos</button>';

  todas.forEach((cat) => {
    html += `<button class="categoria-btn" data-categoria="${cat}">${cat}</button>`;
  });

  nav.innerHTML = html;

  nav.addEventListener('click', (e) => {
    const btn = e.target.closest('.categoria-btn');
    if (!btn) return;

    const cat = btn.dataset.categoria;
    filtrarCategoria(cat);
  });
}

function renderizarProdutos(categoria) {
  const grid = document.getElementById('cardapioGrid');
  if (!grid) return;

  const filtrados =
    categoria === 'todos'
      ? produtos
      : produtos.filter((p) => p.categoria === categoria);

  grid.innerHTML = filtrados
    .map(
      (p) => `
    <div class="col-lg-4 col-md-6">
      <article class="card-product" data-id="${p.id}" data-name="${p.nome}" data-price="${p.preco}">
        <div class="card-product__image">
          <img src="${p.imagem}" alt="${p.nome}">
        </div>
        <div class="card-product__body">
          <h3 class="card-product__name">${p.nome}</h3>
          <p class="card-product__desc">${p.descricao}</p>
          <span class="card-product__price">${formatarPreco(p.preco)}</span>
          <button class="card-product__btn" type="button" data-add-cart="${p.id}">Adicionar</button>
        </div>
      </article>
    </div>`
    )
    .join('');
}

function filtrarCategoria(categoria) {
  categoriaAtiva = categoria;

  document.querySelectorAll('.categoria-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.categoria === categoria);
  });

  renderizarProdutos(categoria);
}
