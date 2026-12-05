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
    eyebrow: "FLOW",
    title: "Da conversa até a volta",
    lead: "Consulta gratuita, vida no Brasil e o retorno. Quem vem pela primeira vez segue esta ordem.",
    steps: [
      { title: "Consulta gratuita", body: "Pelo LINE ou pelo formulário. Só conversar também pode." },
      { title: "Escuta", body: "Perguntamos o objetivo, o período e as preocupações da família." },
      { title: "Proposta", body: "Propomos um plano para aquele jogador, inclusive o clube." },
      { title: "Preparação", body: "Ajudamos com visto, passagem, bagagem e os trâmites." },
      { title: "No Brasil", body: "Do aeroporto e da chegada em casa até treino e jogos, a equipe local acompanha." },
      { title: "Volta", body: "Depois do retorno, também dá para falar de seguir jogando ou do próximo desafio." },
    ],
  },
  staff: {
    eyebrow: "STAFF",
    title: "Quem acompanha",
    lead: "O responsável, um assessor local e um coordenador de intercâmbio apoiam do Japão e do Brasil.",
    moreTitle: "Equipe",
    moreBody: "As trajetórias completas estão na página da equipe.",
    members: [
      {
        id: "kevin",
        name: "Kevin Matsunaga",
        role: "Responsável",
        body: "Apoia a vida local, os trâmites e a conversa com o clube em japonês e português.",
        imageAlt: "Kevin Matsunaga, responsável",
      },
      {
        id: "wellington",
        name: "Wellington Monteiro",
        role: "Assessor especial",
        body: "Ex-jogador profissional e treinador. Conversa sobre o jogo, o caminho e a escolha do clube.",
        imageAlt: "Wellington Monteiro, assessor especial",
      },
      {
        id: "hiroki",
        name: "Hiroki Shimizu",
        role: "Coordenador de intercâmbio / apoio no futebol",
        body: "Praticante do Santos FC sub-17, Lajeadense e C.E. União. Coordena um plano para cada jogador, a partir da experiência de jogo em clubes no Brasil.",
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
