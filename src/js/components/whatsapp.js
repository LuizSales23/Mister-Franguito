class CheckoutWhatsApp {
  constructor() {
    this.modalEl = document.getElementById('checkoutModal');
    if (!this.modalEl) return;

    this.modal = new bootstrap.Modal(this.modalEl, { backdrop: 'static' });
    this.formData = {};
    this._initEventos();
  }

  /* ─── Abrir modal ─── */

  abrir() {
    if (!carrinho || carrinho.quantidadeTotal === 0) return;
    this._resetar();
    this.modal.show();
  }

  _resetar() {
    this.formData = {};
    this._irPasso(1);
    document.getElementById('checkoutModal').querySelectorAll('.checkout-input').forEach((el) => {
      el.value = '';
      el.classList.remove('is-invalid');
    });
    document.querySelectorAll('.checkout-error').forEach((el) => (el.textContent = ''));
    document.querySelector('[name="tipo"][value="retirada"]').checked = true;
    document.querySelector('[name="pagamento"][value="dinheiro"]').checked = true;
    document.getElementById('addressFields').style.display = 'none';
    document.getElementById('fieldTroco').style.display = 'none';
    document.getElementById('pixInfo').style.display = 'none';
  }

  /* ─── Passos do checkout ─── */

  _irPasso(passo) {
    document.querySelectorAll('.checkout-panel').forEach((p) => {
      p.style.display = p.dataset.step == passo ? '' : 'none';
    });
    document.querySelectorAll('.checkout-step__indicator').forEach((i) => {
      i.classList.toggle('active', parseInt(i.dataset.step) <= passo);
    });
  }

  /* ─── Validação do formulário ─── */

  _validarFormulario() {
    this._limparErros();
    let valido = true;

    const nome = document.getElementById('fieldNome').value.trim();
    if (!nome) {
      this._mostrarErro('nome', 'Informe seu nome.');
      valido = false;
    }

    const tel = document.getElementById('fieldTelefone').value.trim();
    if (!tel) {
      this._mostrarErro('telefone', 'Informe seu telefone.');
      valido = false;
    }

    const tipo = document.querySelector('[name="tipo"]:checked');
    if (!tipo) {
      this._mostrarErro('tipo', 'Selecione retirada ou delivery.');
      valido = false;
    }

    if (tipo && tipo.value === 'delivery') {
      const end = document.getElementById('fieldEndereco').value.trim();
      const bairro = document.getElementById('fieldBairro').value.trim();
      if (!end) {
        this._mostrarErro('endereco', 'Informe o endereço.');
        valido = false;
      }
      if (!bairro) {
        this._mostrarErro('bairro', 'Informe o bairro.');
        valido = false;
      }
    }

    const pag = document.querySelector('[name="pagamento"]:checked');
    if (!pag) {
      this._mostrarErro('pagamento', 'Selecione a forma de pagamento.');
      valido = false;
    }

    return valido;
  }

  _mostrarErro(campo, msg) {
    const el = document.querySelector(`[data-error="${campo}"]`);
    if (el) {
      el.textContent = msg;
      el.classList.add('is-visible');
    }
    const input = document.querySelector(`#field${campo.charAt(0).toUpperCase() + campo.slice(1)}`);
    if (input) input.classList.add('is-invalid');
  }

  _limparErros() {
    document.querySelectorAll('.checkout-error').forEach((el) => {
      el.textContent = '';
      el.classList.remove('is-visible');
    });
    document.querySelectorAll('.checkout-input.is-invalid').forEach((el) => {
      el.classList.remove('is-invalid');
    });
  }

  /* ─── Coletar dados do formulário ─── */

  _coletarDados() {
    const tipo = document.querySelector('[name="tipo"]:checked')?.value;
    const pag = document.querySelector('[name="pagamento"]:checked')?.value;

    this.formData = {
      nome: document.getElementById('fieldNome').value.trim(),
      telefone: document.getElementById('fieldTelefone').value.trim(),
      tipo,
      endereco: tipo === 'delivery' ? document.getElementById('fieldEndereco').value.trim() : '',
      complemento: tipo === 'delivery' ? document.getElementById('fieldComplemento').value.trim() : '',
      bairro: tipo === 'delivery' ? document.getElementById('fieldBairro').value.trim() : '',
      referencia: tipo === 'delivery' ? document.getElementById('fieldReferencia').value.trim() : '',
      pagamento: pag,
      troco: pag === 'dinheiro' ? document.getElementById('fieldTrocoValor').value.trim() : '',
      obs: document.getElementById('fieldObs').value.trim(),
    };
  }

  /* ─── Resumo do pedido ─── */

  _montarResumo() {
    const itens = carrinho.itens;
    const total = carrinho.total;
    const d = this.formData;

    let htmlItens = '';
    itens.forEach((item) => {
      htmlItens += `<div class="checkout-resumo__item">
        <span class="checkout-resumo__qty">${String(item.quantidade).padStart(2, '0')}x</span>
        <span class="checkout-resumo__name">${item.nome}</span>
        <span class="checkout-resumo__sub">${formatarPreco(item.preco * item.quantidade)}</span>
      </div>`;
    });

    document.getElementById('checkoutResumo').innerHTML = htmlItens;
    document.getElementById('checkoutResumoTotal').innerHTML = '<strong>TOTAL:</strong> ' + formatarPreco(total);

    let infoHtml = '<div class="checkout-resumo__info">';
    infoHtml += '<p><strong>CLIENTE</strong></p>';
    infoHtml += '<p>Nome: ' + d.nome + '</p>';
    infoHtml += '<p>Telefone: ' + d.telefone + '</p>';
    infoHtml += '<br>';

    infoHtml += '<p><strong>ENTREGA</strong></p>';
    infoHtml += '<p>' + (d.tipo === 'delivery' ? 'Delivery' : 'Retirada') + '</p>';
    if (d.tipo === 'delivery') {
      infoHtml += '<p>' + d.endereco;
      if (d.complemento) infoHtml += ', ' + d.complemento;
      infoHtml += '</p>';
      infoHtml += '<p>' + d.bairro + '</p>';
      if (d.referencia) infoHtml += '<p>Ref: ' + d.referencia + '</p>';
    }
    infoHtml += '<br>';

    infoHtml += '<p><strong>PAGAMENTO</strong></p>';
    infoHtml += '<p>' + (CONFIG.pagLabels[d.pagamento] || d.pagamento) + '</p>';
    if (d.troco) infoHtml += '<p>Troco para: R$ ' + d.troco + '</p>';
    infoHtml += '<br>';

    infoHtml += '<p><strong>OBSERVAÇÕES</strong></p>';
    infoHtml += '<p>' + (d.obs || 'Sem observações.') + '</p>';

    infoHtml += '</div>';
    document.getElementById('checkoutResumoDados').innerHTML = infoHtml;
  }

  /* ─── Montar mensagem ─── */

  _montarMensagem() {
    const d = this.formData;

    const linha = '='.repeat(30);
    const linhaSep = '-'.repeat(30);

    let msg = '';
    msg += linha + '\n';
    msg += CONFIG.empresa.toUpperCase() + '\n';
    msg += 'NOVO PEDIDO\n';
    msg += linha + '\n\n';

    msg += 'CLIENTE\n';
    msg += 'Nome: ' + d.nome + '\n';
    msg += 'Telefone: ' + d.telefone + '\n\n';
    msg += linhaSep + '\n\n';

    msg += 'ITENS\n\n';

    carrinho.itens.forEach((item) => {
      const qtd = String(item.quantidade).padStart(2, '0');
      const nome = item.nome;
      const preco = formatarPreco(item.preco * item.quantidade);
      const padding = 38 - nome.length;
      const espacos = padding > 0 ? ' '.repeat(padding) : '  ';
      msg += qtd + 'x ' + nome + espacos + preco + '\n';
    });

    msg += '\n' + linhaSep + '\n\n';
    msg += 'TOTAL: ' + formatarPreco(carrinho.total) + '\n\n';
    msg += linhaSep + '\n\n';

    msg += 'ENTREGA\n\n';
    if (d.tipo === 'delivery') {
      msg += 'Delivery\n';
      msg += d.endereco;
      if (d.complemento) msg += ', ' + d.complemento;
      msg += '\n' + d.bairro;
      if (d.referencia) msg += '\n\nReferencia:\n' + d.referencia;
    } else {
      msg += 'Retirada';
    }

    msg += '\n\n' + linhaSep + '\n\n';

    msg += 'PAGAMENTO\n\n';
    msg += (CONFIG.pagLabels[d.pagamento] || d.pagamento) + '\n';
    if (d.troco) msg += 'Troco para: R$ ' + d.troco + '\n';

    msg += '\n' + linhaSep + '\n\n';

    msg += 'OBSERVAÇÕES\n\n';
    msg += (d.obs || 'Sem observações.') + '\n\n';

    msg += linha + '\n';
    msg += 'Pedido realizado pelo site.\n';
    msg += linha;

    return msg;
  }

  /* ─── Enviar para WhatsApp ─── */

  _abrirWhatsApp() {
    const msg = this._montarMensagem();
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener');

    this.modal.hide();
    carrinho.esvaziar();

    const offcanvas = document.getElementById('cartOffcanvas');
    const instance = bootstrap.Offcanvas?.getInstance(offcanvas);
    if (instance) instance.hide();
  }

  /* ─── Eventos ─── */

  _initEventos() {
    document.addEventListener('click', (e) => {
      const finalizar = e.target.closest('.cart-footer__btn');
      if (finalizar) {
        e.preventDefault();
        this.abrir();
        return;
      }

      const avancar = e.target.closest('[data-avancar]');
      if (avancar) {
        if (this._validarFormulario()) {
          this._coletarDados();
          this._montarResumo();
          this._irPasso(2);
        }
        return;
      }

      const voltar = e.target.closest('[data-voltar]');
      if (voltar) {
        this._irPasso(1);
        return;
      }

      const confirmar = e.target.closest('[data-confirmar]');
      if (confirmar) {
        this._abrirWhatsApp();
      }
    });

    document.addEventListener('change', (e) => {
      const tipo = e.target.closest('[name="tipo"]');
      if (tipo) {
        const addr = document.getElementById('addressFields');
        addr.style.display = tipo.value === 'delivery' ? '' : 'none';
      }

      const pag = e.target.closest('[name="pagamento"]');
      if (pag) {
        const troco = document.getElementById('fieldTroco');
        const pixInfo = document.getElementById('pixInfo');
        troco.style.display = pag.value === 'dinheiro' ? '' : 'none';
        pixInfo.style.display = pag.value === 'pix' ? '' : 'none';
      }
    });

    this.modalEl.addEventListener('hidden.bs.modal', () => {
      this._resetar();
    });
  }
}
