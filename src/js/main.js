let carrinho;
let checkout;

function initScrollReveal() {
  const targets = document.querySelectorAll('.best-sellers .col-lg-6');

  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2,
  });

  targets.forEach((el) => observer.observe(el));
}

function initCardapio() {
  renderizarCategorias();
  renderizarProdutos('todos');
}

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initCardapio();
  initInstitucional();
  carrinho = new Carrinho();
  checkout = new CheckoutWhatsApp();
});
