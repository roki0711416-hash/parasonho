import type { Locale } from "./i18n/config";
import type { Club, ClubSectionContent } from "./clubs";

type ClubCopy = {
  location: string;
  ages: string;
  features: string[];
  sections: Record<string, ClubSectionContent>;
  gallery?: { alt: string; caption: string }[];
  facilityVideo?: { title: string; heading: string; description: string };
  lifeVideo?: { title: string; heading: string; description: string };
  metaTitle: string;
  metaDescription: string;
};

const en: Record<string, ClubCopy> = {
  apafut: {
    location: "Caxias do Sul, Rio Grande do Sul, Brazil",
    ages: "13 and older",
    features: ["Para Sonho partner club", "Based in Caxias do Sul, Rio Grande do Sul", "For players aged 13 and older"],
    sections: {
      overview:
        "APAFUT is a Brazilian club that partners with Para Sonho. Based in Caxias do Sul, Rio Grande do Sul, it is a place for players aged 13 and older. Ask us for the club’s history and age-group structure.",
      facilities:
        "APAFUT trains on natural grass, a covered artificial pitch, and an indoor court, so weather stops fewer sessions. A gym, indoor pool, testing and analysis space, and rehab and conditioning facilities support technique, tactics, fitness, and recovery.",
      training: {
        paragraphs: [
          "Daily training uses the natural and artificial pitches, with coaching matched to age and stage. The aim is better technique, tactics, and fitness.",
          "Rain does not cancel training. Futsal continues on the indoor court, so players keep touching the ball through the year.",
        ],
      },
      matches: {
        paragraphs: [
          "APAFUT’s youth sides can face clubs such as Grêmio, Internacional, and Juventude. Playing stronger opponents shows where a player stands and what the next step is.",
          "Para Sonho does not stop at training. We keep talking with the club, based on form and stage, so a player can get into official matches and friendlies whenever that is possible.",
        ],
        note: "Playing time depends on condition, registration, the coach’s decision, and competition rules.",
      },
      life: {
        paragraphs: [
          "Para Sonho arranges an apartment or a hotel for the length of stay and the player’s wishes, and helps with daily life as well as housing.",
          "Caxias do Sul has the shops and malls daily life needs. It is a relatively calm city for focusing on football.",
        ],
        note: "Wherever you stay abroad, look after valuables and avoid walking alone at night.",
      },
      location: {
        addressLines: ["Brazil", "Rio Grande do Sul", "Caxias do Sul", "Rua Francisco Getúlio Vargas, 1130", "Bairro Petrópolis"],
      },
    },
    gallery: [
      { alt: "Players training on APAFUT’s natural grass pitch", caption: "Natural grass pitch" },
      { alt: "Players working on fitness in the APAFUT gym", caption: "Gym" },
      { alt: "Players training on APAFUT’s indoor court", caption: "Indoor court" },
      { alt: "Players training on APAFUT’s covered artificial pitch", caption: "Covered artificial pitch" },
      { alt: "Indoor pool used by APAFUT", caption: "Indoor pool" },
      { alt: "APAFUT testing and analysis space", caption: "Testing and analysis" },
      { alt: "APAFUT rehab and conditioning space", caption: "Rehab and conditioning" },
    ],
    facilityVideo: {
      title: "APAFUT facilities video",
      heading: "APAFUT’s facilities on video",
      description: "A look at the natural grass pitch, indoor facilities, and the rest of the training setup.",
    },
    lifeVideo: {
      title: "Life in Caxias do Sul",
      heading: "Daily life in Caxias do Sul, on video",
      description: "Streets and shopping around APAFUT’s base, so you can picture life during the stay.",
    },
    metaTitle: "APAFUT | Partner club",
    metaDescription:
      "APAFUT, a Para Sonho partner club in Caxias do Sul, Rio Grande do Sul, for players aged 13 and older.",
  },
  "academia-paulo-miranda": {
    location: "Curitiba, Paraná, Brazil",
    ages: "Ages 10–17",
    features: ["Para Sonho partner club", "Based in Curitiba, Paraná", "For players aged 10 to 17"],
    sections: {
      overview:
        "Academia de Futebol Paulo Miranda is a Brazilian academy that partners with Para Sonho. Based in Curitiba, Paraná, it supports players aged 10 to 17. Ask us about the facilities and the coaching setup.",
      facilities: {
        paragraphs: [
          "The academy has natural grass and a maintained artificial pitch, so players can focus on daily training.",
          "A covered artificial court keeps training going in the rain, through the year.",
        ],
      },
      training: {
        paragraphs: [
          "Training on grass and artificial pitches works on technique, decisions, tactics, and fitness, matched to each player’s stage and aimed at real matches.",
          "The covered court limits rain cancellations, so players keep touching the ball.",
        ],
      },
      matches: {
        paragraphs: [
          "The academy plays and trains with strong sides around Curitiba, including Coritiba, Athletico Paranaense, and Paraná.",
          "Matches against a higher level show where a player is and what to work on. Para Sonho works with the club so the stay includes match minutes, not only training.",
        ],
        note: "Opponents and dates change by season. Playing time depends on condition, registration, the coach’s decision, and competition rules.",
      },
      life: {
        paragraphs: [
          "Players stay in housing linked to the academy. The club and Para Sonho look after housing and daily life so the player can focus on football.",
          "A partner clinic can be contacted quickly if a player is injured or unwell.",
          "Curitiba is a major city in southern Brazil, with malls, supermarkets, restaurants, hospitals, and public transport. It is convenient, and relatively calm for a stay.",
        ],
        note: "How a clinic visit works depends on the symptoms, how urgent they are, and the time of year. Travel insurance and ordinary safety habits are part of any stay abroad.",
      },
      location: {
        addressLines: ["Brazil", "Paraná", "Curitiba"],
      },
    },
    gallery: [
      { alt: "The artificial pitch at Academia de Futebol Paulo Miranda", caption: "Artificial pitch" },
      { alt: "The natural grass pitch at Academia de Futebol Paulo Miranda", caption: "Natural grass pitch" },
      { alt: "Training on the artificial pitch at Academia de Futebol Paulo Miranda", caption: "Artificial pitch" },
      { alt: "The covered artificial court at Academia de Futebol Paulo Miranda", caption: "Covered artificial court" },
      { alt: "Inside the covered artificial court at Academia de Futebol Paulo Miranda", caption: "Covered artificial court" },
    ],
    facilityVideo: {
      title: "Academia de Futebol Paulo Miranda video",
      heading: "The academy on video",
      description: "Natural grass, artificial pitches, and the covered court at Academia de Futebol Paulo Miranda.",
    },
    metaTitle: "Academia de Futebol Paulo Miranda | Partner club",
    metaDescription:
      "Academia de Futebol Paulo Miranda, a Para Sonho partner academy in Curitiba, Paraná, for players aged 10 to 17.",
  },
};

const pt: Record<string, ClubCopy> = {
  apafut: {
    location: "Caxias do Sul, Rio Grande do Sul, Brasil",
    ages: "13 anos ou mais",
    features: ["Clube parceiro do Para Sonho", "Base em Caxias do Sul, no Rio Grande do Sul", "Para jogadores a partir de 13 anos"],
    sections: {
      overview:
        "A APAFUT é um clube brasileiro parceiro do Para Sonho. Fica em Caxias do Sul, no Rio Grande do Sul, e recebe jogadores a partir de 13 anos. História e categorias: pergunte na consulta.",
      facilities:
        "A APAFUT treina em grama natural, em sintético coberto e em quadra coberta, então o clima interrompe menos. Academia, piscina coberta, espaço de medição e análise, e área de reabilitação e condicionamento apoiam técnica, tática, físico e recuperação.",
      training: {
        paragraphs: [
          "O treino diário usa a grama natural e o sintético, com orientação de acordo com a idade e a fase. O objetivo é técnica, tática e físico.",
          "A chuva não cancela o treino. O futsal segue na quadra coberta, e o jogador continua em contato com a bola o ano todo.",
        ],
      },
      matches: {
        paragraphs: [
          "As categorias de base da APAFUT podem enfrentar clubes como Grêmio, Internacional e Juventude. Jogar contra um nível alto mostra onde o jogador está e qual é o próximo passo.",
          "O Para Sonho não para no treino. Seguimos em contato com o clube, de acordo com a forma e a fase, para somar jogos oficiais e amistosos sempre que for possível.",
        ],
        note: "Entrar em campo depende da condição, do registro, da decisão da comissão e do regulamento.",
      },
      life: {
        paragraphs: [
          "O Para Sonho organiza apartamento ou hotel conforme o período e o que o jogador precisa, e acompanha a vida no local, não só a moradia.",
          "Caxias do Sul tem comércio e shoppings para o dia a dia. É uma cidade relativamente tranquila para focar no futebol.",
        ],
        note: "Em qualquer estadia no exterior, cuide de objetos de valor e evite andar sozinho à noite.",
      },
      location: {
        addressLines: ["Brasil", "Rio Grande do Sul", "Caxias do Sul", "Rua Francisco Getúlio Vargas, 1130", "Bairro Petrópolis"],
      },
    },
    gallery: [
      { alt: "Jogadores treinando no campo de grama natural da APAFUT", caption: "Campo de grama natural" },
      { alt: "Jogadores na academia de musculação da APAFUT", caption: "Academia" },
      { alt: "Jogadores treinando na quadra coberta da APAFUT", caption: "Quadra coberta" },
      { alt: "Jogadores no sintético coberto da APAFUT", caption: "Sintético coberto" },
      { alt: "Piscina coberta usada pela APAFUT", caption: "Piscina coberta" },
      { alt: "Espaço de medição e análise da APAFUT", caption: "Medição e análise" },
      { alt: "Espaço de reabilitação e condicionamento da APAFUT", caption: "Reabilitação e condicionamento" },
    ],
    facilityVideo: {
      title: "Vídeo das instalações da APAFUT",
      heading: "As instalações da APAFUT em vídeo",
      description: "Campo de grama natural, áreas cobertas e o restante da estrutura de treino.",
    },
    lifeVideo: {
      title: "A vida em Caxias do Sul",
      heading: "O dia a dia em Caxias do Sul, em vídeo",
      description: "Ruas e shoppings em torno da base da APAFUT, para imaginar a estadia.",
    },
    metaTitle: "APAFUT | Clube parceiro",
    metaDescription:
      "APAFUT, clube parceiro do Para Sonho em Caxias do Sul, Rio Grande do Sul, para jogadores a partir de 13 anos.",
  },
  "academia-paulo-miranda": {
    location: "Curitiba, Paraná, Brasil",
    ages: "10 a 17 anos",
    features: ["Clube parceiro do Para Sonho", "Base em Curitiba, no Paraná", "Para jogadores de 10 a 17 anos"],
    sections: {
      overview:
        "A Academia de Futebol Paulo Miranda é uma academia brasileira parceira do Para Sonho. Fica em Curitiba, no Paraná, e acompanha jogadores de 10 a 17 anos. Estrutura e comissão técnica: pergunte na consulta.",
      facilities: {
        paragraphs: [
          "A academia tem grama natural e um sintético cuidado, para o jogador concentrar no treino diário.",
          "Uma quadra sintética coberta mantém o treino na chuva, ao longo do ano.",
        ],
      },
      training: {
        paragraphs: [
          "O treino na grama e no sintético trabalha técnica, decisão, tática e físico, no ritmo de cada jogador e pensando no jogo.",
          "A quadra coberta reduz cancelamentos por chuva, e o contato com a bola continua.",
        ],
      },
      matches: {
        paragraphs: [
          "A academia joga e treina com clubes fortes da região de Curitiba, entre eles Coritiba, Athletico Paranaense e Paraná.",
          "Jogo contra um nível mais alto mostra onde o jogador está e o que melhorar. O Para Sonho combina com o clube para a estadia ter minutos de jogo, não só treino.",
        ],
        note: "Adversários e datas mudam conforme a época. Entrar em campo depende da condição, do registro, da decisão da comissão e do regulamento.",
      },
      life: {
        paragraphs: [
          "A estadia é em uma moradia ligada à academia. O clube e o Para Sonho cuidam da casa e do dia a dia para o jogador focar no futebol.",
          "Uma clínica parceira pode ser acionada rápido em caso de lesão ou mal-estar.",
          "Curitiba é uma grande cidade do sul do Brasil, com shoppings, mercados, restaurantes, hospitais e transporte. É prática e relativamente tranquila para uma estadia.",
        ],
        note: "Como funciona uma ida à clínica depende dos sintomas, da urgência e da época. Seguro viagem e cuidados básicos fazem parte de qualquer estadia no exterior.",
      },
      location: {
        addressLines: ["Brasil", "Paraná", "Curitiba"],
      },
    },
    gallery: [
      { alt: "O campo sintético da Academia de Futebol Paulo Miranda", caption: "Campo sintético" },
      { alt: "O campo de grama natural da Academia de Futebol Paulo Miranda", caption: "Campo de grama natural" },
      { alt: "Treino no sintético da Academia de Futebol Paulo Miranda", caption: "Campo sintético" },
      { alt: "A quadra sintética coberta da Academia de Futebol Paulo Miranda", caption: "Quadra sintética coberta" },
      { alt: "O interior da quadra sintética coberta da Academia de Futebol Paulo Miranda", caption: "Quadra sintética coberta" },
    ],
    facilityVideo: {
      title: "Vídeo da Academia de Futebol Paulo Miranda",
      heading: "A academia em vídeo",
      description: "Grama natural, sintético e a quadra coberta da Academia de Futebol Paulo Miranda.",
    },
    metaTitle: "Academia de Futebol Paulo Miranda | Clube parceiro",
    metaDescription:
      "Academia de Futebol Paulo Miranda, academia parceira do Para Sonho em Curitiba, Paraná, para jogadores de 10 a 17 anos.",
  },
};

function mergeSection(base: ClubSectionContent, next: ClubSectionContent | undefined): ClubSectionContent {
  if (!next) return base;
  if (typeof base === "string" || typeof next === "string") return next;
  return {
    ...base,
    ...next,
    paragraphs: next.paragraphs ?? base.paragraphs,
    addressLines: next.addressLines ?? base.addressLines,
    note: next.note ?? base.note,
    mapUrl: base.mapUrl,
  };
}

export function presentClub(club: Club, locale: Locale): Club {
  const copy = locale === "pt" ? pt[club.slug] : locale === "ja" ? undefined : en[club.slug];
  if (!copy) return club;

  const sections = { ...club.sections };
  for (const key of Object.keys(copy.sections)) {
    const current = sections[key as keyof typeof sections];
    const translated = copy.sections[key];
    if (current && translated) sections[key as keyof typeof sections] = mergeSection(current, translated);
  }

  return {
    ...club,
    location: copy.location,
    ages: copy.ages,
    features: copy.features,
    sections,
    facilityGallery: club.facilityGallery?.map((photo, index) => ({
      ...photo,
      alt: copy.gallery?.[index]?.alt ?? photo.alt,
      caption: copy.gallery?.[index]?.caption ?? photo.caption,
    })),
    facilityVideo: club.facilityVideo
      ? { ...club.facilityVideo, ...copy.facilityVideo }
      : club.facilityVideo,
    lifeVideo: club.lifeVideo ? { ...club.lifeVideo, ...copy.lifeVideo } : club.lifeVideo,
    metaTitle: copy.metaTitle,
    metaDescription: copy.metaDescription,
  };
}
