const CONFIG = {
  empresa: 'Mister Franguito',
  telefone: '5571981414079',
  whatsapp: '5571981414079',
  instagram: 'https://instagram.com/mister.franguito.2021',
  endereco: 'Rua Chile, 320 - Plataforma',
  horario: {
    segunda: '16:00-23:00',
    terca: 'Fechado',
    quarta: '16:00-23:00',
    quinta: '16:00-23:00',
    sexta: '16:00-23:00',
    sabado: '10:00-23:00',
    domingo: '10:00-23:00',
  },
  pagLabels: {
    dinheiro: 'Dinheiro',
    pix: 'PIX',
    debito: 'Cartão de Débito',
    credito: 'Cartão de Crédito',
  },
};

function formatarPreco(valor) {
  return 'R$ ' + valor.toFixed(2).replace('.', ',');
}
