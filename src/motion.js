// Ajuste aqui todas as animações do site: durações, easing e intensidades.
// Só transform, opacity e clip-path são animados. Com "reduzir movimento" ligado no aparelho,
// o parallax e a máscara são desligados e a troca de página vira um fade curto.

export const movimento = {
  // Easing suave usado em tudo (cubic-bezier).
  easing: [0.22, 1, 0.36, 1],

  // 1) Parallax do início. Velocidade = quanto a camada acompanha o scroll
  // (1 = rola junto com a página, menor = parece mais distante e rola mais devagar).
  parallax: {
    velocidadeFundo: 0.3, // foto de fundo
    // Faixa vermelha diagonal: começa alta no topo e vai baixando até o tamanho final conforme rola.
    faixa: {
      alturaInicial: { desktop: 160, celular: 160 }, // px, no topo da página
      alturaFinal: { desktop: 64, celular: 48 }, // px, depois de rolar
      fimDoScroll: 0.4, // fração do início já rolada em que a faixa chega ao tamanho final
    },
    // O texto e os botões ficam em 1x: não recebem movimento extra.
    excessoFundo: 0.15, // a foto é 15% mais alta que o início, para nunca aparecer vazio
    fatorCelular: 0.5, // intensidade no celular (metade)
    larguraCelular: 768, // abaixo disso (px) vale o fator de celular
  },

  // 2) Imagem com máscara (fachada).
  mascara: {
    duracao: 0.9, // segundos
    zoomInicial: 1.15, // zoom que volta para 1 durante a revelação
    visivelParaIniciar: 0.3, // fração da imagem visível para disparar
  },

  // 3) Transição entre páginas.
  pagina: {
    duracaoCortina: 0.8, // total: cobre (metade) + sai (metade)
    fadeReduzido: 0.15, // com "reduzir movimento"
    alturaLogo: 120, // altura da logo na cortina (px)
  },

  // Rotas que são páginas de verdade (e não seções do início). Rota nova: adicione aqui o nome
  // e embrulhe o conteúdo com <PageTransition pagina={...}>. Hoje todas as rotas são seções do início.
  paginas: [],
}
