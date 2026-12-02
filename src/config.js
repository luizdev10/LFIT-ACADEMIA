// Site da LFIT Academia (Barbalha - CE).
// Todos os textos e dados do site vêm daqui.
// Listas vazias fazem a seção correspondente desaparecer sozinha.

export const config = {
  nome: 'LFIT Academia',
  cidade: 'Barbalha - CE',
  endereco: 'Av. Gen. Costa Cavalcante, 366, Nossa Sra. de Fátima, Barbalha - CE, 63180-110',
  enderecoCurto: 'Av. Gen. Costa Cavalcante, 366, Nossa Sra. de Fátima, Barbalha - CE',
  mapsLink:
    'https://www.google.com/maps/search/?api=1&query=Av.+Gen.+Costa+Cavalcante+366+Nossa+Sra.+de+F%C3%A1tima+Barbalha+CE+63180-110',

  tituloAba: 'LFIT Academia | Barbalha - CE',
  descricaoSEO: 'LFIT Academia, em Barbalha - CE. Kickboxing, aula de dança e spinning. Veja horários e localização e fale pelo WhatsApp.',

  whatsapp: '5588921651499',
  mensagemWhatsapp: 'Olá! Vim pelo site da LFIT e gostaria de saber sobre os planos.',
  // O botão principal do início usa esta mensagem: aqui ele serve para consultar planos.
  mensagemExperimental: 'Olá! Vim pelo site da LFIT e gostaria de saber sobre os planos.',
  mensagemPlano: () => 'Olá! Vim pelo site da LFIT e gostaria de saber sobre os planos.',
  mensagemModalidade: (nome) => `Olá! Vim pelo site da LFIT e gostaria de saber mais sobre ${nome}.`,

  // Agendamento de aula experimental (sistema externo da academia). Vazio esconde os botões.
  linkAulaExperimental:
    'https://vendas.online.sistemapacto.com.br/agenda-aulas?linkVisitante=true&un=1&k=786fe9ebea73550e7f493f6b9476b9fc&fr=20',

  instagram: 'academia.lfit',
  instagramLink: 'https://www.instagram.com/academia.lfit/',

  // Enquanto o <meta name="robots" content="noindex"> estiver no index.html, o rodapé avisa que é uma prévia.
  previa: true, // REMOVER quando o cliente aprovar

  // Paleta única: preto, vermelho e branco. Ajuste o tom aqui; o site inteiro acompanha.
  cores: {
    preto: '#0B0B0C', // fundo principal
    pretoCartao: '#151517', // cartões e seções alternadas
    vermelho: '#D10F14', // botões, faixas, selos e destaques
    branco: '#FFFFFF', // textos sobre preto e sobre vermelho
  },

  // Logo oficial (fundo vermelho): o arquivo fica em public/logo.webp.
  // Enquanto o arquivo não existir, o site mostra o nome em texto.
  logo: { src: '/logo.webp', alt: 'LFIT Academia' },

  // Foto de fundo da tela inicial (arquivo em public/). Vazio usa só o fundo preto.
  fotoHero: { src: '/hero.webp', alt: '' },

  // Foto de fundo da seção Modalidades (arquivo em public/). Vazio usa só o fundo preto.
  fotoModalidades: { src: '/modalidades.webp', alt: '' },

  // Horários de funcionamento (fuso America/Fortaleza). dias: 0 = domingo ... 6 = sábado.
  // Feriados não têm dia fixo (dias: []): aparecem na lista, mas não entram no cálculo de "aberto agora".
  horarios: [
    { rotulo: 'Segunda a sexta', curto: 'Seg a sex', dias: [1, 2, 3, 4, 5], abre: '05:00', fecha: '23:00' },
    { rotulo: 'Sábado', curto: 'Sábado', dias: [6], abre: '08:00', fecha: '16:00' },
    { rotulo: 'Domingo', curto: 'Domingo', dias: [0], abre: '08:00', fecha: '13:00' },
    { rotulo: 'Feriados', curto: 'Feriados', dias: [], abre: '08:00', fecha: '16:00' },
  ],

  textos: {
    nav: { planos: 'Planos', modalidades: 'Modalidades', horarios: 'Horários', localizacao: 'Localização' },
    botaoWhatsapp: 'Falar no WhatsApp',
    hero: {
      titulo: 'LFIT Academia em Barbalha',
      apoio: 'Kickboxing, aula de dança e spinning. Fale com a LFIT pelo WhatsApp.',
      botaoPrincipal: 'Consultar planos no WhatsApp',
      botaoSecundario: 'Ver planos',
      botaoAulaExperimental: 'Agendar aula experimental',
      precoPrefixo: 'a partir de',
      painelTitulo: 'Informações rápidas',
    },
    horarios: { titulo: 'Horários de funcionamento', hoje: 'Hoje' },
    planos: {
      titulo: 'Planos',
      apoio: '',
      botao: 'Consultar planos no WhatsApp',
      botaoSemPreco: 'Consultar planos no WhatsApp',
      selo: 'Em destaque',
      consultar: 'Consultar valor',
    },
    modalidades: {
      titulo: 'Modalidades',
      apoio: 'O que você encontra na LFIT.',
      acao: 'Perguntar no WhatsApp',
      selo: '',
      anterior: 'Modalidades anteriores',
      proximo: 'Próximas modalidades',
    },
    chamada: {
      titulo: 'Fale com a LFIT',
      apoio: 'Consulte os planos pelo WhatsApp.',
      botao: 'Consultar planos no WhatsApp',
      botaoAulaExperimental: 'Agendar aula experimental',
    },
    estrutura: { titulo: 'Onde estamos' },
    localizacao: { titulo: 'Localização', botao: 'Como chegar', horarios: 'Horários' },
    faq: { titulo: 'Dúvidas' },
    rodape: { previa: 'Prévia do site, em avaliação' },
  },

  // Só o que foi informado: nenhum texto de apoio inventado.
  modalidades: [
    {
      id: 'kickboxing',
      nome: 'Kickboxing',
      grupo: 'Lutas',
      descricao: '6 horas semanais',
      horarios: 'Terça e sexta, às 18h. Aluno LFIT: R$ 49,90. Não aluno: R$ 99,90.',
    },
    {
      id: 'danca',
      nome: 'Aula de dança',
      grupo: 'Aulas',
      // Valores informados, mas ainda a confirmar com a academia.
      horarios: 'Segunda e quarta às 19h, sexta às 17h. Aluno LFIT: R$ 29,90. Não aluno: R$ 49,90 (valores a confirmar).',
    },
    {
      id: 'spinning',
      nome: 'Spinning',
      grupo: 'Aulas',
      descricao: 'Três turmas, em três horários por semana',
      horarios: 'Terças e quintas, das 8h às 9h (manhã) e das 19h às 20h (noite). Quartas e sextas, das 18h às 19h (noite).',
    },
  ],

  mostrarPreco: false,
  avisoPrecos: '',

  // Sem tabela de planos e sem mensalidade: a lista vazia esconde a seção e o botão "Ver planos".
  planos: [],

  // Só entram as fotos com src preenchido; o arquivo fica em public/.
  fotos: [{ src: '/fachada.webp', alt: 'Salão de musculação da LFIT Academia', legenda: 'Salão da LFIT' }],

  // usarHorarios: true monta a resposta a partir de config.horarios.
  // Só respostas com dados já informados pela academia.
  // link (opcional): botão dentro da resposta. href: 'experimental' (agenda) ou 'planos' (WhatsApp).
  faq: [
    { pergunta: 'Quais são os horários?', usarHorarios: true },
    { pergunta: 'Onde fica a LFIT?', resposta: 'Av. Gen. Costa Cavalcante, 366, Nossa Sra. de Fátima, Barbalha - CE, 63180-110.' },
    {
      pergunta: 'Como agendo uma aula experimental?',
      resposta: 'Clique no botão "Agendar aula experimental" para escolher o dia e o horário da sua aula.',
      link: { texto: 'Agendar aula experimental', href: 'experimental' },
    },
    {
      pergunta: 'Como consulto os planos?',
      resposta: 'Clique no botão "Consultar planos no WhatsApp" para falar com a LFIT.',
      link: { texto: 'Consultar planos no WhatsApp', href: 'planos' },
    },
    {
      pergunta: 'Quais os dias e horários do Kickboxing?',
      resposta: 'Terça e sexta, às 18h. Aluno LFIT: R$ 49,90. Não aluno: R$ 99,90.',
    },
    {
      pergunta: 'Quais os dias e horários da aula de dança?',
      resposta: 'Segunda e quarta às 19h, sexta às 17h. Aluno LFIT: R$ 29,90. Não aluno: R$ 49,90 (valores a confirmar).',
    },
    {
      pergunta: 'Quais os dias e horários do Spinning?',
      resposta: 'Terças e quintas, das 8h às 9h (manhã) e das 19h às 20h (noite). Quartas e sextas, das 18h às 19h (noite).',
    },
    { pergunta: 'A LFIT abre nos feriados?', resposta: 'Sim, nos feriados a LFIT funciona das 8h às 16h.' },
  ],
}

const wa = (texto) => `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(texto)}`

export const linkWhatsapp = wa(config.mensagemWhatsapp)
export const linkWhatsappExperimental = wa(config.mensagemExperimental)
export const linkWhatsappPlano = (nome) => wa(config.mensagemPlano(nome))
export const linkWhatsappModalidade = (nome) => wa(config.mensagemModalidade(nome))

export const formatarPreco = (valor) =>
  `R$ ${valor.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
