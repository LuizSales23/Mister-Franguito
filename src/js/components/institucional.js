function initInstitucional() {
  _preencherContato();
  _initMapa();
  _initScrollRevealInstitucional();
}

function _preencherContato() {
  const h = CONFIG.horario;

  /* Endereço */
  const elEndereco = document.getElementById('contatoEndereco');
  if (elEndereco) elEndereco.textContent = CONFIG.endereco;

  /* WhatsApp — formatar número */
  const elWhatsapp = document.getElementById('contatoWhatsapp');
  if (elWhatsapp) {
    const raw = CONFIG.whatsapp;
    const ddd = raw.slice(2, 4);
    const num = raw.slice(4);
    elWhatsapp.textContent = '(' + ddd + ') ' + num.slice(0, 5) + '-' + num.slice(5);
  }

  const whatsappBtns = document.querySelectorAll('[data-whatsapp-btn]');
  whatsappBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      window.open('https://wa.me/' + CONFIG.whatsapp, '_blank', 'noopener');
    });
  });

  /* Instagram */
  const elInstagram = document.getElementById('contatoInstagram');
  if (elInstagram) {
    const username = CONFIG.instagram.replace(/https?:\/\/(www\.)?instagram\.com\//, '').replace(/\/$/, '');
    elInstagram.textContent = '@' + username;
  }

  const instaBtns = document.querySelectorAll('[data-instagram-btn]');
  instaBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      window.open(CONFIG.instagram, '_blank', 'noopener');
    });
  });

  /* Horário — agrupado por período */
  const elHorario = document.getElementById('contatoHorario');
  if (elHorario) {
    const grupos = [
      { dias: 'Segunda, Quarta, Quinta e Sexta', chaves: ['segunda', 'quarta', 'quinta', 'sexta'] },
      { dias: 'Terça', chaves: ['terca'] },
      { dias: 'Sábado, Domingo e Feriados', chaves: ['sabado', 'domingo'] },
    ];

    grupos.forEach(function (grupo) {
      const p = document.createElement('p');
      const valores = grupo.chaves.map(function (k) { return h[k]; });
      const unicos = [...new Set(valores)];

      if (unicos.length === 1 && unicos[0] === 'Fechado') {
        p.innerHTML = '<strong>' + grupo.dias + ':</strong> <span class="fechado">Fechado</span>';
      } else if (unicos.length === 1) {
        const parts = unicos[0].split('-');
        p.innerHTML = '<strong>' + grupo.dias + ':</strong> ' + parts[0] + ' às ' + parts[1];
      }
      elHorario.appendChild(p);
    });
  }
}

function _initMapa() {
  const wrapper = document.getElementById('mapaWrapper');
  if (!wrapper) return;

  const iframe = document.createElement('iframe');
  iframe.setAttribute('loading', 'lazy');
  iframe.setAttribute('allowfullscreen', '');
  iframe.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
  iframe.setAttribute('title', 'Localização do Mister Franguito no Google Maps');
  iframe.src = 'https://maps.google.com/maps?q=Rua%20Chile%20320%20Plataforma%20Salvador&output=embed';
  wrapper.appendChild(iframe);
}

function _initScrollRevealInstitucional() {
  const targets = document.querySelectorAll('.institucional-section');
  if (!targets.length) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(function (el) { observer.observe(el); });
}
