class Carrinho {
  constructor() {
    this.itens = [];
    this.storageKey = 'mf_carrinho';
    this._carregar();
    this._initEventos();
    this._atualizarUI();
  }

  /* ─── Produto lookup ─── */

  _buscarProduto(id) {
    return produtos.find((p) => p.id === id);
  }

  _buscarItem(id) {
    return this.itens.find((i) => i.id === id);
  }

  /* ─── Operações principais ─── */

  adicionar(id) {
    const produto = this._buscarProduto(id);
    if (!produto) return;

    const existe = this._buscarItem(id);
    if (existe) {
      existe.quantidade += 1;
    } else {
      this.itens.push({
        id: produto.id,
        nome: produto.nome,
        preco: produto.preco,
        imagem: produto.imagem,
        quantidade: 1,
      });
    }

    this._salvar();
    this._atualizarUI();
  }

  remover(id) {
    const item = this._buscarItem(id);
    if (!item) return;

    const el = document.querySelector(`.cart-item[data-id="${id}"]`);
    if (el) {
      el.classList.add('cart-item--removing');
      setTimeout(() => {
        this.itens = this.itens.filter((i) => i.id !== id);
        this._salvar();
        this._atualizarUI();
      }, 300);
    } else {
      this.itens = this.itens.filter((i) => i.id !== id);
      this._salvar();
      this._atualizarUI();
    }
  }

  aumentarQuantidade(id) {
    const item = this._buscarItem(id);
    if (!item) return;
    item.quantidade += 1;
    this._salvar();
    this._atualizarUI();
  }

  diminuirQuantidade(id) {
    const item = this._buscarItem(id);
    if (!item) return;

    if (item.quantidade <= 1) {
      this.remover(id);
      return;
    }

    item.quantidade -= 1;
    this._salvar();
    this._atualizarUI();
  }

  esvaziar() {
    this.itens = [];
    this._salvar();
    this._atualizarUI();
  }

  /* ─── Valores calculados ─── */

  get quantidadeTotal() {
    return this.itens.reduce((acc, i) => acc + i.quantidade, 0);
  }

  get total() {
    return this.itens.reduce((acc, i) => acc + i.preco * i.quantidade, 0);
  }

  /* ─── Persistência ─── */

  _salvar() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.itens));
    } catch {
    }
  }

  _carregar() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (raw) this.itens = JSON.parse(raw);
    } catch {
      this.itens = [];
    }
  }

  /* ─── Renderização ─── */

  _renderizarCarrinho() {
    const body = document.getElementById('cartBody');
    const footer = document.getElementById('cartFooter');
    if (!body) return;

    if (this.itens.length === 0) {
      body.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty__icon">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
          </div>
          <p class="cart-empty__text">Seu carrinho está vazio.</p>
          <button class="cart-empty__btn" data-fechar-cardapio>Ver Cardápio</button>
        </div>`;
      if (footer) footer.classList.add('cart-footer--hidden');
      return;
    }

    if (footer) footer.classList.remove('cart-footer--hidden');

    const fragment = document.createDocumentFragment();

    this.itens.forEach((item, index) => {
      const div = document.createElement('div');
      div.className = 'cart-item';
      div.dataset.id = item.id;
      div.style.animationDelay = `${index * 0.06}s`;
      div.innerHTML = `
        <img src="${item.imagem}" alt="${item.nome}" class="cart-item__img" loading="lazy">
        <div class="cart-item__info">
          <h4 class="cart-item__name">${item.nome}</h4>
          <span class="cart-item__price">${formatarPreco(item.preco)}</span>
          <div class="cart-item__qty">
            <button class="cart-item__qty-btn" data-diminuir="${item.id}" type="button" aria-label="Diminuir quantidade">−</button>
            <span class="cart-item__qty-value">${item.quantidade}</span>
            <button class="cart-item__qty-btn" data-aumentar="${item.id}" type="button" aria-label="Aumentar quantidade">+</button>
          </div>
        </div>
        <div class="cart-item__subtotal">
          <span class="cart-item__subtotal-value">${formatarPreco(item.preco * item.quantidade)}</span>
          <button class="cart-item__remove" data-remover="${item.id}" type="button" aria-label="Remover item">&times;</button>
        </div>`;
      fragment.appendChild(div);
    });

    body.innerHTML = '';
    body.appendChild(fragment);

    document.getElementById('cartTotal').textContent = formatarPreco(this.total);
  }

  _atualizarBadge() {
    const badge = document.getElementById('cartBadge');
    if (!badge) return;

    const qtd = this.quantidadeTotal;

    if (qtd > 0) {
      badge.textContent = qtd > 99 ? '99+' : qtd;
      badge.classList.add('cart-badge--visible');
      badge.classList.remove('cart-badge--pulse');
      /* força reflow para reiniciar a animação do badge */
      void badge.offsetWidth;
      badge.classList.add('cart-badge--pulse');
    } else {
      badge.classList.remove('cart-badge--visible');
      badge.textContent = '0';
    }

    const announcer = document.getElementById('cartAnnouncer');
    if (announcer) {
      announcer.textContent = qtd > 0
        ? qtd + (qtd === 1 ? ' item no carrinho' : ' itens no carrinho')
        : 'Carrinho vazio';
    }
  }

  _atualizarUI() {
    this._renderizarCarrinho();
    this._atualizarBadge();
  }

  /* ─── Eventos ─── */

  _initEventos() {
    document.body.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add-cart]');
      if (btn) {
        e.preventDefault();
        const id = btn.dataset.addCart || btn.closest('.card-product')?.dataset.id;
        if (id) this.adicionar(id);
        return;
      }

      const diminuir = e.target.closest('[data-diminuir]');
      if (diminuir) {
        this.diminuirQuantidade(diminuir.dataset.diminuir);
        return;
      }

      const aumentar = e.target.closest('[data-aumentar]');
      if (aumentar) {
        this.aumentarQuantidade(aumentar.dataset.aumentar);
        return;
      }

      const remover = e.target.closest('[data-remover]');
      if (remover) {
        this.remover(remover.dataset.remover);
        return;
      }

      const fechar = e.target.closest('[data-fechar-cardapio]');
      if (fechar) {
        const offcanvas = document.getElementById('cartOffcanvas');
        const instance = bootstrap?.Offcanvas?.getInstance(offcanvas);
        instance?.hide();
        document.getElementById('cardapio')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
}
