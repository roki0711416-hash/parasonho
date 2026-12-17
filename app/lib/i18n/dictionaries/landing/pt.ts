import type { LandingCopy } from "./ja";

const landing: LandingCopy = {
  hero: {
    eyebrow: "BRAZIL FOOTBALL",
    titleLines: ["No Brasil,", "um desafio de verdade."],
    subtitle: "De uma estadia que faz crescer como pessoa até o desafio de mirar o profissional.",
    lead: "A experiência que só o Brasil oferece muda a vida e o futebol.",
    secondaryCta: "Formulário rápido",
    imageAlt: "Jogadores e pessoas dos clubes parceiros juntos em um campo no Brasil",
  },
  worries: {
    eyebrow: "FOR PARENTS",
    title: "Estas dúvidas são suas?",
    lead: "Um menor no exterior, o idioma, a primeira viagem. Só conversar também pode.",
    items: [
      {
        q: "Um menor pode ir?",
        a: "Sim. Explicamos antes aos responsáveis e acompanhamos da preparação até a vida no local.",
      },
      {
        q: "Não falamos português",
        a: "Não tem problema. A equipe local atende em japonês e em português.",
      },
      {
        q: "Primeira vez fora, ou pouca experiência",
        a: "Sugerimos o clube e o apoio de acordo com o nível e o objetivo de agora.",
      },
      {
        q: "Posso só conversar?",
        a: "Claro. Ouvimos o objetivo e as dúvidas e indicamos um plano que caiba.",
      },
    ],
  },
  about: {
    eyebrow: "ABOUT",
    title: "O que é o Para Sonho",
    lead: "Clubes parceiros no Brasil e uma equipe que fala japonês e português apoiam o desafio de cada jogador.",
    imageAlt: "Integrantes do Para Sonho com pessoas do APAFUT, segurando lembranças",
    points: [
      {
        title: "Rede com clubes locais",
        body: "Usamos a relação com os clubes parceiros para ajustar treino e jogos à idade e ao objetivo.",
      },
      {
        title: "Equipe em japonês e português",
        body: "Do treino e da vida diária aos trâmites e à conversa com o clube, reduzimos a barreira do idioma.",
      },
    ],
  },
  strengths: {
    eyebrow: "STRENGTHS",
    title: "Quatro apoios para focar no desafio",
    lead: "Acompanhamos jogadores e famílias a partir do Brasil e do Japão.",
    items: [
      {
        id: "support",
        title: "Apoio local 24 horas",
        body: "A equipe local acompanha vida, treino e imprevistos durante a estadia.",
        imageAlt: "Equipe e jogador conversando no vestiário do APAFUT",
      },
      {
        id: "interpreting",
        title: "Interpretação no treino e no dia a dia",
        body: "Ajudamos na conversa com o clube e no cotidiano, em japonês e português.",
        imageAlt: "Kevin Matsunaga, responsável pelo apoio local",
      },
      {
        id: "matches",
        title: "Chance de jogo real",
        body: "O treino não é o fim. Combinamos com os clubes parceiros para somar experiência de jogo.",
        imageAlt: "Jogadores treinando no campo de grama natural do APAFUT",
      },
      {
        id: "reports",
        title: "Notícias para a família",
        body: "Compartilhamos como está a estadia, para a família acompanhar de longe.",
        imageAlt: "Uma refeição juntos durante a visita no Brasil",
      },
    ],
  },
  clubs: {
    eyebrow: "CLUBS",
    title: "Clubes parceiros",
    lead: "Treino e jogos acontecem com clubes parceiros no Brasil.",
    detail: "Ver detalhes",
    all: "Lista de clubes",
    scrollHint: "Deslize para ver o outro clube",
    agesLabel: "Idades",
    facilitiesLabel: "Estrutura",
    matchesLabel: "Jogos e intercâmbio",
    rainLabel: "Dias de chuva",
    items: [
      {
        slug: "apafut",
        name: "APAFUT",
        region: "Caxias do Sul",
        ages: "13 anos ou mais",
        facilities: "Grama natural, sintético coberto e quadra coberta",
        matches: "Grêmio, Internacional, Juventude e outros",
        rain: "Na chuva, o treino continua na quadra coberta",
        imageAlt: "Jogadores treinando na quadra coberta do APAFUT",
      },
      {
        slug: "academia-paulo-miranda",
        name: "Academia Paulo Miranda",
        region: "Curitiba",
        ages: "10 a 17 anos",
        facilities: "Grama natural, sintético e quadra coberta",
        matches: "Clubes de Curitiba, Athletico Paranaense, Paraná e outros",
        rain: "Na chuva, o treino continua na quadra coberta",
        imageAlt: "Campo de grama natural da Academia Paulo Miranda",
      },
    ],
  },
  programs: {
    eyebrow: "PROGRAMS",
    title: "Programas",
    lead: "Da estadia curta ao teste profissional. O plano segue o período e o objetivo.",
    cta: "Falar sobre este",
    scrollHint: "Deslize para o lado e veja os outros programas",
    items: [
      {
        id: "short",
        period: "Cerca de 1 mês",
        title: "Curta",
        description: "Para quem quer viver o treino no Brasil nas férias longas.",
        points: ["Treino no clube", "Apoio no dia a dia", "Transfer do aeroporto"],
        imageAlt: "Campo sintético da Academia Paulo Miranda",
      },
      {
        id: "mid",
        period: "Cerca de 3 meses",
        title: "Média",
        description: "Para quem quer subir de nível com treino de jogo.",
        points: ["Treino competitivo", "Apoio de idioma", "Apoio local"],
        imageAlt: "Quadra sintética coberta do APAFUT",
      },
      {
        id: "long",
        period: "Cerca de 6 meses a 1 ano",
        title: "Longa",
        description: "Para quem quer competir fora com apoio local contínuo.",
        points: ["Apoio contínuo", "Conversa de caminho", "Encontros regulares"],
        imageAlt: "Academia de treino do APAFUT",
      },
      {
        id: "pro",
        period: "A partir de 2 semanas",
        title: "Teste profissional",
        description: "Apoio a teste para quem mira contrato profissional ou uma categoria acima.",
        points: ["Escolha do clube", "Acompanhamento no teste", "Apoio na conversa de contrato"],
        imageAlt: "Jogador com a bola em um treino no Brasil",
      },
    ],
  },
  flow: {
    eyebrow: "Depois do contato",
    title: "Do primeiro contato até a viagem",
    lead: "Cinco passos, do LINE até o suporte no Brasil.",
    steps: [
      { title: "Adicionar o LINE e receber o material", body: "Comece com um cadastro simples no LINE. O PDF de apresentação já pode ser aberto." },
      { title: "Questionário prévio (cerca de 2 minutos)", body: "Idade, posição e período — em poucos toques na ficha." },
      { title: "Reunião online gratuita e orçamento individual", body: "Alinhamos com o jogador e a família e propomos o clube e um plano individual." },
      { title: "Inscrição e preparação da viagem", body: "Acompanhamos a inscrição, a passagem, o seguro e a bagagem." },
      { title: "Viagem e suporte local", body: "Recepção no aeroporto, hospedagem, treino no clube e contato regular com a família." },
    ],
    hearingCta: "Preencher o questionário (cerca de 2 min)",
    hearingBadge: "Cerca de 2 min",
    quoteNote: "O valor é um orçamento individual, conforme a época, o período e o clube de acolhida.",
  },
  staff: {
    eyebrow: "STAFF",
    title: "Quem acompanha",
    lead: "O representante, o coordenador de intercâmbio e um assessor local.",
    moreTitle: "Equipe",
    moreBody: "As trajetórias completas estão na página da equipe.",
    members: [
      {
        id: "kevin",
        name: "Kevin Matsunaga",
        role: "Representante",
        body: "Vida local e trâmites no Brasil, em japonês e português.",
        imageAlt: "Kevin Matsunaga, responsável",
      },
      {
        id: "wellington",
        name: "Wellington Monteiro",
        role: "Assessor especial",
        body: "Ex-jogador profissional e treinador. Conversa sobre o jogo, o caminho e o clube.",
        imageAlt: "Wellington Monteiro, assessor especial",
      },
      {
        id: "hiroki",
        name: "Hiroki Shimizu",
        role: "Coordenador de intercâmbio / apoio no futebol",
        body: "A experiência de jogo em clubes no Brasil entra no plano de cada jogador.",
        imageAlt: "Hiroki Shimizu, coordenador de intercâmbio",
      },
    ],
  },
  finalCta: {
    title: "O desafio no Brasil começa aqui.",
    lead: "Só conversar também pode. Use o LINE ou o formulário curto abaixo.",
    imageAlt: "Campo de grama natural em Curitiba, sob céu azul",
  },
};

export default landing;
