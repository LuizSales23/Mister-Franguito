# Mister Franguito

Landing page de restaurante de frango frito artesanal, localizado em Salvador — BA.

## Sobre

O site foi criado para divulgar o cardápio do Mister Franguito, facilitar pedidos pelo WhatsApp e mostrar informações como endereço, horário de funcionamento e redes sociais.

## Funcionalidades

- Cardápio com filtro por categoria
- Carrinho de compras com persistência no navegador (localStorage)
- Checkout com validação de campos e revisão do pedido
- Envio do pedido direto pelo WhatsApp
- Seção "Mais Vendidos" com produtos em destaque
- Mapa de localização integrado
- Layout responsivo para desktop, tablet e celular

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript ES6
- Bootstrap 5.3 (Grid, Navbar, Offcanvas, Modal)

## Estrutura do projeto

```
src/
├── assets/images/       Imagens do projeto (banners, ícones, logo, produtos)
├── css/
│   ├── style.css        Estilos gerais, hero, cardápio e seções
│   ├── header.css       Navbar e offcanvas do menu
│   ├── cart.css         Estilos do carrinho lateral
│   ├── whatsapp.css     Modal de checkout
│   ├── institucional.css Seções institucionais (como funciona, sobre, contato, mapa)
│   └── footer.css       Rodapé
├── js/
│   ├── config.js        Configurações do restaurante (telefone, endereço, horários)
│   ├── data.js          Lista de produtos do cardápio
│   ├── main.js          Inicialização dos componentes
│   └── components/
│       ├── cardapio.js  Renderização e filtro do cardápio
│       ├── cart.js      Lógica do carrinho de compras
│       ├── whatsapp.js  Checkout e envio via WhatsApp
│       └── institucional.js Preenchimento de contato, mapa e animações
├── index.html           Página principal
├── robots.txt
└── sitemap.xml
```

## Como executar

Basta abrir o arquivo `src/index.html` em qualquer navegador. O projeto não utiliza build tools ou servidor local — tudo roda direto no navegador.

## Responsividade

O site foi desenvolvido para funcionar bem em desktop, tablet e celular. O layout utiliza Bootstrap Grid junto com media queries customizadas.

## Autor

**[Luiz Otávio Sales]**
