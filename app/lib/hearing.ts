import type { Locale } from "./i18n/config";

export type HearingChoice = { id: string; label: string };

export type HearingAnswers = {
  respondent: string;
  respondentOther: string;
  name: string;
  furigana: string;
  stage: string;
  age: string;
  history: string;
  position: string;
  team: string;
  duration: string;
  timing: string;
  parent: string;
  slots: string[];
  note: string;
};

export const emptyHearingAnswers: HearingAnswers = {
  respondent: "",
  respondentOther: "",
  name: "",
  furigana: "",
  stage: "",
  age: "",
  history: "",
  position: "",
  team: "",
  duration: "",
  timing: "",
  parent: "",
  slots: [],
  note: "",
};

type HearingCopy = {
  metaTitle: string;
  metaDescription: string;
  navLabel: string;
  contactHint: string;
  eyebrow: string;
  title: string;
  lead: string;
  quoteNote: string;
  privacy: string;
  back: string;
  next: string;
  finish: string;
  requiredMark: string;
  optionalMark: string;
  chooseError: string;
  nameError: string;
  ageError: string;
  progress: (current: number, total: number) => string;
  who: {
    title: string;
    options: HearingChoice[];
    otherLabel: string;
    otherPlaceholder: string;
  };
  name: { title: string; nameLabel: string; furiganaLabel: string };
  age: { title: string; ageLabel: string; ageSuffix: string; stageLabel: string; stages: HearingChoice[] };
  soccer: {
    title: string;
    historyLabel: string;
    histories: HearingChoice[];
    positionLabel: string;
    positions: HearingChoice[];
    teamLabel: string;
    teamPlaceholder: string;
  };
  duration: { title: string; options: HearingChoice[] };
  timing: { title: string; options: HearingChoice[] };
  parent: { title: string; options: HearingChoice[] };
  slot: { title: string; hint: string; options: HearingChoice[] };
  note: { title: string; placeholder: string };
  result: {
    title: string;
    lead: string;
    copy: string;
    copied: string;
    copyFailed: string;
    openLine: string;
    edit: string;
    again: string;
    delivered: string;
    previewLabel: string;
  };
  message: {
    heading: string;
    respondent: string;
    name: string;
    furigana: string;
    age: string;
    stage: string;
    history: string;
    position: string;
    team: string;
    duration: string;
    timing: string;
    parent: string;
    slots: string;
    note: string;
    listSep: string;
  };
};

const whoJa: HearingChoice[] = [
  { id: "self", label: "ご本人" },
  { id: "parent", label: "保護者の方" },
  { id: "other", label: "その他" },
];

const stagesJa: HearingChoice[] = [
  { id: "elementary", label: "小学生" },
  { id: "junior", label: "中学生" },
  { id: "high", label: "高校生" },
  { id: "university", label: "大学生" },
  { id: "adult", label: "社会人" },
  { id: "other", label: "その他" },
];

const historiesJa: HearingChoice[] = [
  { id: "under1", label: "1年未満" },
  { id: "y1_3", label: "1〜3年" },
  { id: "y4_6", label: "4〜6年" },
  { id: "y7_10", label: "7〜10年" },
  { id: "over10", label: "10年以上" },
];

const positionsJa: HearingChoice[] = [
  { id: "gk", label: "GK" },
  { id: "df", label: "DF" },
  { id: "mf", label: "MF" },
  { id: "fw", label: "FW" },
  { id: "multi", label: "複数・未定" },
];

const durationsJa: HearingChoice[] = [
  { id: "short", label: "短期" },
  { id: "mid", label: "中期" },
  { id: "long", label: "長期" },
  { id: "consult", label: "まだ相談して決めたい" },
];

const timingsJa: HearingChoice[] = [
  { id: "summer", label: "今年の夏休み" },
  { id: "winter", label: "今年の冬休み" },
  { id: "spring", label: "来年の春" },
  { id: "nextSummer", label: "来年の夏休み" },
  { id: "soon", label: "できるだけ早く" },
  { id: "undecided", label: "未定" },
];

const parentsJa: HearingChoice[] = [
  { id: "join", label: "保護者も面談に参加したい" },
  { id: "player", label: "まずは本人のみ" },
  { id: "undecided", label: "まだ未定" },
];

const slotsJa: HearingChoice[] = [
  { id: "weekdayNight", label: "平日の夜" },
  { id: "weekendMorning", label: "土日の午前" },
  { id: "weekendAfternoon", label: "土日の午後" },
  { id: "anytime", label: "いつでも相談可" },
];

const ja: HearingCopy = {
  metaTitle: "事前ヒアリング",
  metaDescription:
    "ブラジルサッカー留学の事前ヒアリングです。年齢、ポジション、希望時期を約2分で入力し、公式LINEに貼って送れます。料金は個別見積もりです。",
  navLabel: "事前ヒアリング",
  contactHint: "LINEでまとめて送る場合は、事前ヒアリングシートが使えます。",
  eyebrow: "約2分で完了",
  title: "事前ヒアリング",
  lead: "選択肢をタップするだけ。終わると、LINEに貼れる文章ができます。",
  quoteNote: "料金は時期・期間・受け入れクラブ等に応じて個別にお見積もりします。",
  privacy: "記入内容は相談対応のみに使います。",
  back: "戻る",
  next: "次へ",
  finish: "LINE用の文章を作る",
  requiredMark: "必須",
  optionalMark: "任意",
  chooseError: "当てはまるものを選んでください。",
  nameError: "お名前を入力してください。",
  ageError: "年齢を入力してください。",
  progress: (current, total) => `${total}問中 ${current}問目`,
  who: {
    title: "どなたが回答していますか？",
    options: whoJa,
    otherLabel: "関係（任意）",
    otherPlaceholder: "例：兄、コーチ",
  },
  name: {
    title: "お名前を教えてください",
    nameLabel: "お名前",
    furiganaLabel: "ふりがな（任意）",
  },
  age: {
    title: "年齢と学年を教えてください",
    ageLabel: "年齢",
    ageSuffix: "歳",
    stageLabel: "学年・区分",
    stages: stagesJa,
  },
  soccer: {
    title: "サッカー歴・ポジション・所属",
    historyLabel: "サッカー歴",
    histories: historiesJa,
    positionLabel: "ポジション",
    positions: positionsJa,
    teamLabel: "現在の所属チーム",
    teamPlaceholder: "例：市のクラブチーム",
  },
  duration: { title: "希望する留学の形・期間", options: durationsJa },
  timing: { title: "希望時期", options: timingsJa },
  parent: { title: "保護者の方の同伴・事前相談", options: parentsJa },
  slot: {
    title: "オンライン無料面談の希望時間帯",
    hint: "当てはまるものをすべて選べます。",
    options: slotsJa,
  },
  note: {
    title: "特に知りたいこと・不安なこと",
    placeholder: "例：現地の生活、保護者の連絡、練習の頻度",
  },
  result: {
    title: "この文章をLINEに貼ってください",
    lead: "先に文章をコピーし、公式LINEを開いてトークに貼り付けてください。",
    copy: "文章をコピー",
    copied: "コピーしました",
    copyFailed: "コピーできませんでした。下の文章を長押ししてコピーしてください。",
    openLine: "公式LINEを開く",
    edit: "内容を修正する",
    again: "最初から書き直す",
    delivered: "同じ内容を担当にも送りました。LINEへの貼り付けもお願いします。",
    previewLabel: "LINEに貼る文章",
  },
  message: {
    heading: "【Para Sonho 事前ヒアリング】",
    respondent: "回答者",
    name: "お名前",
    furigana: "ふりがな",
    age: "年齢",
    stage: "学年・区分",
    history: "サッカー歴",
    position: "ポジション",
    team: "所属チーム",
    duration: "希望する留学",
    timing: "希望時期",
    parent: "保護者の同伴・相談",
    slots: "面談の希望時間",
    note: "知りたいこと・不安",
    listSep: "、",
  },
};

const en: HearingCopy = {
  metaTitle: "Hearing sheet",
  metaDescription:
    "A short hearing sheet for football in Brazil. Age, position, and timing take about two minutes, then you paste the text into the official LINE chat. Fees are quoted individually.",
  navLabel: "Hearing sheet",
  contactHint: "To send the details on LINE, use the hearing sheet.",
  eyebrow: "About 2 minutes",
  title: "Hearing sheet",
  lead: "Mostly taps. At the end you get text ready to paste into LINE.",
  quoteNote: "Fees are quoted individually, depending on the timing, length of stay, and host club.",
  privacy: "We use what you write only to respond to your inquiry.",
  back: "Back",
  next: "Next",
  finish: "Make the LINE text",
  requiredMark: "Required",
  optionalMark: "Optional",
  chooseError: "Please choose one.",
  nameError: "Please enter a name.",
  ageError: "Please enter an age.",
  progress: (current, total) => `${current} of ${total}`,
  who: {
    title: "Who is filling this in?",
    options: [
      { id: "self", label: "The player" },
      { id: "parent", label: "A parent or guardian" },
      { id: "other", label: "Someone else" },
    ],
    otherLabel: "Relationship (optional)",
    otherPlaceholder: "Example: older brother, coach",
  },
  name: {
    title: "What is the name?",
    nameLabel: "Name",
    furiganaLabel: "Name reading (optional)",
  },
  age: {
    title: "Age and school stage",
    ageLabel: "Age",
    ageSuffix: "years old",
    stageLabel: "School stage",
    stages: [
      { id: "elementary", label: "Elementary school" },
      { id: "junior", label: "Junior high" },
      { id: "high", label: "High school" },
      { id: "university", label: "University" },
      { id: "adult", label: "Adult" },
      { id: "other", label: "Other" },
    ],
  },
  soccer: {
    title: "Experience, position, and team",
    historyLabel: "Years playing",
    histories: [
      { id: "under1", label: "Under 1 year" },
      { id: "y1_3", label: "1–3 years" },
      { id: "y4_6", label: "4–6 years" },
      { id: "y7_10", label: "7–10 years" },
      { id: "over10", label: "10 years or more" },
    ],
    positionLabel: "Position",
    positions: [
      { id: "gk", label: "GK" },
      { id: "df", label: "DF" },
      { id: "mf", label: "MF" },
      { id: "fw", label: "FW" },
      { id: "multi", label: "Several / not sure" },
    ],
    teamLabel: "Current team",
    teamPlaceholder: "Example: a local club",
  },
  duration: {
    title: "Kind of stay and length",
    options: [
      { id: "short", label: "Short" },
      { id: "mid", label: "Medium" },
      { id: "long", label: "Long" },
      { id: "consult", label: "I want to decide in the meeting" },
    ],
  },
  timing: {
    title: "When would you like to go?",
    options: [
      { id: "summer", label: "This year's summer break (Japan)" },
      { id: "winter", label: "This year's winter break (Japan)" },
      { id: "spring", label: "Next spring" },
      { id: "nextSummer", label: "Next year's summer break (Japan)" },
      { id: "soon", label: "As soon as possible" },
      { id: "undecided", label: "Not decided" },
    ],
  },
  parent: {
    title: "Parents joining the meeting",
    options: [
      { id: "join", label: "A parent wants to join the meeting" },
      { id: "player", label: "The player first" },
      { id: "undecided", label: "Not sure yet" },
    ],
  },
  slot: {
    title: "Preferred time for a free online meeting",
    hint: "You can choose more than one.",
    options: [
      { id: "weekdayNight", label: "Weekday evening" },
      { id: "weekendMorning", label: "Weekend morning" },
      { id: "weekendAfternoon", label: "Weekend afternoon" },
      { id: "anytime", label: "Any time is fine" },
    ],
  },
  note: {
    title: "What you want to know, or what worries you",
    placeholder: "Example: daily life, updates for parents, how often training is",
  },
  result: {
    title: "Paste this into LINE",
    lead: "Copy the text first, open the official LINE, and paste it into the chat.",
    copy: "Copy text",
    copied: "Copied",
    copyFailed: "Could not copy. Press and hold the text below to copy it.",
    openLine: "Open official LINE",
    edit: "Edit answers",
    again: "Start over",
    delivered: "We also sent this to the team. Please still paste it into LINE.",
    previewLabel: "Text to paste into LINE",
  },
  message: {
    heading: "[Para Sonho hearing sheet]",
    respondent: "Filled in by",
    name: "Name",
    furigana: "Name reading",
    age: "Age",
    stage: "School stage",
    history: "Years playing",
    position: "Position",
    team: "Current team",
    duration: "Kind of stay",
    timing: "Timing",
    parent: "Parents at the meeting",
    slots: "Preferred meeting time",
    note: "Questions or worries",
    listSep: ", ",
  },
};

const pt: HearingCopy = {
  metaTitle: "Questionário prévio",
  metaDescription:
    "Questionário prévio para o intercâmbio de futebol no Brasil. Idade, posição e período em cerca de dois minutos, para colar no LINE oficial. O valor sai em orçamento individual.",
  navLabel: "Questionário",
  contactHint: "Para enviar os dados pelo LINE, use o questionário prévio.",
  eyebrow: "Cerca de 2 minutos",
  title: "Questionário prévio",
  lead: "Quase só toques. No fim, o texto fica pronto para colar no LINE.",
  quoteNote: "O valor é um orçamento individual, conforme a época, o período e o clube de acolhida.",
  privacy: "Usamos o que você escrever só para responder à consulta.",
  back: "Voltar",
  next: "Avançar",
  finish: "Gerar o texto do LINE",
  requiredMark: "Obrigatório",
  optionalMark: "Opcional",
  chooseError: "Escolha uma opção.",
  nameError: "Informe o nome.",
  ageError: "Informe a idade.",
  progress: (current, total) => `${current} de ${total}`,
  who: {
    title: "Quem está respondendo?",
    options: [
      { id: "self", label: "O próprio jogador" },
      { id: "parent", label: "Pai, mãe ou responsável" },
      { id: "other", label: "Outra pessoa" },
    ],
    otherLabel: "Relação (opcional)",
    otherPlaceholder: "Ex.: irmão, treinador",
  },
  name: {
    title: "Qual é o nome?",
    nameLabel: "Nome",
    furiganaLabel: "Leitura do nome (opcional)",
  },
  age: {
    title: "Idade e etapa escolar",
    ageLabel: "Idade",
    ageSuffix: "anos",
    stageLabel: "Etapa escolar",
    stages: [
      { id: "elementary", label: "Ensino fundamental (anos iniciais)" },
      { id: "junior", label: "Ensino fundamental (anos finais)" },
      { id: "high", label: "Ensino médio" },
      { id: "university", label: "Universidade" },
      { id: "adult", label: "Adulto" },
      { id: "other", label: "Outro" },
    ],
  },
  soccer: {
    title: "Tempo de futebol, posição e time",
    historyLabel: "Tempo jogando",
    histories: [
      { id: "under1", label: "Menos de 1 ano" },
      { id: "y1_3", label: "1 a 3 anos" },
      { id: "y4_6", label: "4 a 6 anos" },
      { id: "y7_10", label: "7 a 10 anos" },
      { id: "over10", label: "Mais de 10 anos" },
    ],
    positionLabel: "Posição",
    positions: [
      { id: "gk", label: "GK" },
      { id: "df", label: "DF" },
      { id: "mf", label: "MF" },
      { id: "fw", label: "FW" },
      { id: "multi", label: "Várias / ainda não sei" },
    ],
    teamLabel: "Time atual",
    teamPlaceholder: "Ex.: clube da cidade",
  },
  duration: {
    title: "Tipo e duração do intercâmbio",
    options: [
      { id: "short", label: "Curto prazo" },
      { id: "mid", label: "Médio prazo" },
      { id: "long", label: "Longo prazo" },
      { id: "consult", label: "Quero decidir na conversa" },
    ],
  },
  timing: {
    title: "Quando pretende ir?",
    options: [
      { id: "summer", label: "Férias de verão deste ano (Japão)" },
      { id: "winter", label: "Férias de inverno deste ano (Japão)" },
      { id: "spring", label: "Primavera do ano que vem" },
      { id: "nextSummer", label: "Férias de verão do ano que vem (Japão)" },
      { id: "soon", label: "O quanto antes" },
      { id: "undecided", label: "Ainda não sei" },
    ],
  },
  parent: {
    title: "Família na reunião prévia",
    options: [
      { id: "join", label: "A família quer participar da reunião" },
      { id: "player", label: "Primeiro só o jogador" },
      { id: "undecided", label: "Ainda não sei" },
    ],
  },
  slot: {
    title: "Horário para a reunião online gratuita",
    hint: "Pode marcar mais de um.",
    options: [
      { id: "weekdayNight", label: "Noite em dia de semana" },
      { id: "weekendMorning", label: "Manhã no fim de semana" },
      { id: "weekendAfternoon", label: "Tarde no fim de semana" },
      { id: "anytime", label: "Qualquer horário" },
    ],
  },
  note: {
    title: "O que você quer saber, ou o que preocupa",
    placeholder: "Ex.: o dia a dia, contato com a família, frequência dos treinos",
  },
  result: {
    title: "Cole este texto no LINE",
    lead: "Primeiro copie o texto, abra o LINE oficial e cole na conversa.",
    copy: "Copiar texto",
    copied: "Copiado",
    copyFailed: "Não foi possível copiar. Segure o texto abaixo para copiar.",
    openLine: "Abrir o LINE oficial",
    edit: "Corrigir respostas",
    again: "Começar de novo",
    delivered: "Também enviamos isto à equipe. Cole no LINE mesmo assim.",
    previewLabel: "Texto para colar no LINE",
  },
  message: {
    heading: "[Para Sonho — questionário prévio]",
    respondent: "Quem responde",
    name: "Nome",
    furigana: "Leitura do nome",
    age: "Idade",
    stage: "Etapa escolar",
    history: "Tempo jogando",
    position: "Posição",
    team: "Time atual",
    duration: "Tipo de intercâmbio",
    timing: "Período desejado",
    parent: "Família na reunião",
    slots: "Horário da reunião",
    note: "Dúvidas ou preocupações",
    listSep: ", ",
  },
};

const es: HearingCopy = {
  metaTitle: "Cuestionario previo",
  metaDescription:
    "Cuestionario previo para el intercambio de fútbol en Brasil. Edad, posición y fechas en unos dos minutos, para pegar en el LINE oficial. El importe se presupuesta de forma individual.",
  navLabel: "Cuestionario",
  contactHint: "Para enviar los datos por LINE, usa el cuestionario previo.",
  eyebrow: "Unos 2 minutos",
  title: "Cuestionario previo",
  lead: "Casi solo toques. Al final, el texto queda listo para pegar en LINE.",
  quoteNote: "El importe se presupuesta de forma individual, según la época, la duración y el club de acogida.",
  privacy: "Usamos lo que escribas solo para responder a la consulta.",
  back: "Atrás",
  next: "Siguiente",
  finish: "Crear el texto de LINE",
  requiredMark: "Obligatorio",
  optionalMark: "Opcional",
  chooseError: "Elige una opción.",
  nameError: "Escribe el nombre.",
  ageError: "Escribe la edad.",
  progress: (current, total) => `${current} de ${total}`,
  who: {
    title: "¿Quién responde?",
    options: [
      { id: "self", label: "El propio jugador" },
      { id: "parent", label: "Padre, madre o tutor" },
      { id: "other", label: "Otra persona" },
    ],
    otherLabel: "Relación (opcional)",
    otherPlaceholder: "Ej.: hermano, entrenador",
  },
  name: { title: "¿Cómo se llama?", nameLabel: "Nombre", furiganaLabel: "Lectura del nombre (opcional)" },
  age: {
    title: "Edad y etapa escolar",
    ageLabel: "Edad",
    ageSuffix: "años",
    stageLabel: "Etapa escolar",
    stages: [
      { id: "elementary", label: "Primaria" },
      { id: "junior", label: "Secundaria" },
      { id: "high", label: "Bachillerato" },
      { id: "university", label: "Universidad" },
      { id: "adult", label: "Adulto" },
      { id: "other", label: "Otro" },
    ],
  },
  soccer: {
    title: "Años jugando, posición y equipo",
    historyLabel: "Años jugando",
    histories: [
      { id: "under1", label: "Menos de 1 año" },
      { id: "y1_3", label: "1 a 3 años" },
      { id: "y4_6", label: "4 a 6 años" },
      { id: "y7_10", label: "7 a 10 años" },
      { id: "over10", label: "Más de 10 años" },
    ],
    positionLabel: "Posición",
    positions: [
      { id: "gk", label: "GK" },
      { id: "df", label: "DF" },
      { id: "mf", label: "MF" },
      { id: "fw", label: "FW" },
      { id: "multi", label: "Varias / aún no lo sé" },
    ],
    teamLabel: "Equipo actual",
    teamPlaceholder: "Ej.: club de la ciudad",
  },
  duration: {
    title: "Tipo y duración de la estancia",
    options: [
      { id: "short", label: "Corta" },
      { id: "mid", label: "Media" },
      { id: "long", label: "Larga" },
      { id: "consult", label: "Quiero decidirlo en la reunión" },
    ],
  },
  timing: {
    title: "¿Cuándo te gustaría ir?",
    options: [
      { id: "summer", label: "Vacaciones de verano de este año (Japón)" },
      { id: "winter", label: "Vacaciones de invierno de este año (Japón)" },
      { id: "spring", label: "Primavera del año que viene" },
      { id: "nextSummer", label: "Vacaciones de verano del año que viene (Japón)" },
      { id: "soon", label: "Lo antes posible" },
      { id: "undecided", label: "Sin decidir" },
    ],
  },
  parent: {
    title: "Familia en la reunión",
    options: [
      { id: "join", label: "La familia quiere participar" },
      { id: "player", label: "Primero solo el jugador" },
      { id: "undecided", label: "Aún no lo sé" },
    ],
  },
  slot: {
    title: "Horario para la reunión online gratuita",
    hint: "Puedes marcar más de uno.",
    options: [
      { id: "weekdayNight", label: "Noche entre semana" },
      { id: "weekendMorning", label: "Mañana de fin de semana" },
      { id: "weekendAfternoon", label: "Tarde de fin de semana" },
      { id: "anytime", label: "Cualquier horario" },
    ],
  },
  note: {
    title: "Qué quieres saber, o qué te preocupa",
    placeholder: "Ej.: la vida allí, el contacto con la familia, la frecuencia de los entrenamientos",
  },
  result: {
    title: "Pega este texto en LINE",
    lead: "Primero copia el texto, abre el LINE oficial y pégalo en el chat.",
    copy: "Copiar texto",
    copied: "Copiado",
    copyFailed: "No se pudo copiar. Mantén pulsado el texto de abajo para copiarlo.",
    openLine: "Abrir el LINE oficial",
    edit: "Corregir respuestas",
    again: "Empezar de nuevo",
    delivered: "También lo enviamos al equipo. Pégalo en LINE de todas formas.",
    previewLabel: "Texto para pegar en LINE",
  },
  message: {
    heading: "[Para Sonho — cuestionario previo]",
    respondent: "Quién responde",
    name: "Nombre",
    furigana: "Lectura del nombre",
    age: "Edad",
    stage: "Etapa escolar",
    history: "Años jugando",
    position: "Posición",
    team: "Equipo actual",
    duration: "Tipo de estancia",
    timing: "Fechas",
    parent: "Familia en la reunión",
    slots: "Horario de la reunión",
    note: "Dudas o preocupaciones",
    listSep: ", ",
  },
};

const zh: HearingCopy = {
  metaTitle: "事前问卷",
  metaDescription: "巴西足球留学的事前问卷。年龄、位置和希望时间大约两分钟填完，再贴到官方 LINE。费用按个别报价。",
  navLabel: "事前问卷",
  contactHint: "如果想整理后用 LINE 发送，可以使用事前问卷。",
  eyebrow: "大约 2 分钟",
  title: "事前问卷",
  lead: "几乎只需点选。完成后会生成可以直接贴到 LINE 的文字。",
  quoteNote: "费用会按时间、时长和接收俱乐部单独报价。",
  privacy: "填写内容只用于回复咨询。",
  back: "返回",
  next: "下一步",
  finish: "生成 LINE 文字",
  requiredMark: "必填",
  optionalMark: "选填",
  chooseError: "请选择一项。",
  nameError: "请填写姓名。",
  ageError: "请填写年龄。",
  progress: (current, total) => `第 ${current} / ${total} 问`,
  who: {
    title: "谁在填写？",
    options: [
      { id: "self", label: "选手本人" },
      { id: "parent", label: "家长" },
      { id: "other", label: "其他" },
    ],
    otherLabel: "关系（选填）",
    otherPlaceholder: "例如：哥哥、教练",
  },
  name: { title: "请告诉我姓名", nameLabel: "姓名", furiganaLabel: "读音（选填）" },
  age: {
    title: "年龄和学年",
    ageLabel: "年龄",
    ageSuffix: "岁",
    stageLabel: "学年",
    stages: [
      { id: "elementary", label: "小学生" },
      { id: "junior", label: "初中生" },
      { id: "high", label: "高中生" },
      { id: "university", label: "大学生" },
      { id: "adult", label: "社会人" },
      { id: "other", label: "其他" },
    ],
  },
  soccer: {
    title: "踢球年限、位置和所属",
    historyLabel: "踢球年限",
    histories: [
      { id: "under1", label: "不满 1 年" },
      { id: "y1_3", label: "1–3 年" },
      { id: "y4_6", label: "4–6 年" },
      { id: "y7_10", label: "7–10 年" },
      { id: "over10", label: "10 年以上" },
    ],
    positionLabel: "位置",
    positions: [
      { id: "gk", label: "GK" },
      { id: "df", label: "DF" },
      { id: "mf", label: "MF" },
      { id: "fw", label: "FW" },
      { id: "multi", label: "多个 / 未定" },
    ],
    teamLabel: "目前所属球队",
    teamPlaceholder: "例如：市内俱乐部",
  },
  duration: {
    title: "希望的留学形式和时长",
    options: [
      { id: "short", label: "短期" },
      { id: "mid", label: "中期" },
      { id: "long", label: "长期" },
      { id: "consult", label: "想在面谈时再决定" },
    ],
  },
  timing: {
    title: "希望时间",
    options: [
      { id: "summer", label: "今年暑假（日本）" },
      { id: "winter", label: "今年寒假（日本）" },
      { id: "spring", label: "明年春天" },
      { id: "nextSummer", label: "明年暑假（日本）" },
      { id: "soon", label: "尽快" },
      { id: "undecided", label: "未定" },
    ],
  },
  parent: {
    title: "家长是否一起参加面谈",
    options: [
      { id: "join", label: "家长也想参加面谈" },
      { id: "player", label: "先由本人参加" },
      { id: "undecided", label: "尚未确定" },
    ],
  },
  slot: {
    title: "免费线上面谈的方便时间",
    hint: "可以多选。",
    options: [
      { id: "weekdayNight", label: "平日晚上" },
      { id: "weekendMorning", label: "周末上午" },
      { id: "weekendAfternoon", label: "周末下午" },
      { id: "anytime", label: "随时可以" },
    ],
  },
  note: { title: "特别想了解或担心的事", placeholder: "例如：当地生活、和家长的联系、训练频率" },
  result: {
    title: "请把这段文字贴到 LINE",
    lead: "先复制文字，再打开官方 LINE，贴到聊天里。",
    copy: "复制文字",
    copied: "已复制",
    copyFailed: "无法复制。请长按下面的文字来复制。",
    openLine: "打开官方 LINE",
    edit: "修改内容",
    again: "重新填写",
    delivered: "同样的内容也发给了负责人。请仍然贴到 LINE。",
    previewLabel: "贴到 LINE 的文字",
  },
  message: {
    heading: "【Para Sonho 事前问卷】",
    respondent: "填写人",
    name: "姓名",
    furigana: "读音",
    age: "年龄",
    stage: "学年",
    history: "踢球年限",
    position: "位置",
    team: "所属球队",
    duration: "希望的留学",
    timing: "希望时间",
    parent: "家长参加面谈",
    slots: "面谈时间",
    note: "想了解或担心的事",
    listSep: "、",
  },
};

const ko: HearingCopy = {
  metaTitle: "사전 질문지",
  metaDescription:
    "브라질 축구 유학 사전 질문지입니다. 나이, 포지션, 희망 시기를 약 2분에 입력하고 공식 LINE에 붙여 보낼 수 있습니다. 비용은 개별 견적입니다.",
  navLabel: "사전 질문지",
  contactHint: "LINE으로 정리해서 보내려면 사전 질문지를 이용해 주세요.",
  eyebrow: "약 2분",
  title: "사전 질문지",
  lead: "대부분 탭으로 끝납니다. 끝나면 LINE에 붙일 문장이 만들어집니다.",
  quoteNote: "비용은 시기, 기간, 수용 클럽 등에 따라 개별 견적으로 안내합니다.",
  privacy: "입력 내용은 상담 답변에만 사용합니다.",
  back: "뒤로",
  next: "다음",
  finish: "LINE용 문장 만들기",
  requiredMark: "필수",
  optionalMark: "선택",
  chooseError: "해당하는 항목을 골라 주세요.",
  nameError: "이름을 입력해 주세요.",
  ageError: "나이를 입력해 주세요.",
  progress: (current, total) => `${total}문항 중 ${current}번째`,
  who: {
    title: "누가 답하고 있나요?",
    options: [
      { id: "self", label: "본인" },
      { id: "parent", label: "보호자" },
      { id: "other", label: "기타" },
    ],
    otherLabel: "관계 (선택)",
    otherPlaceholder: "예: 형, 코치",
  },
  name: { title: "이름을 알려 주세요", nameLabel: "이름", furiganaLabel: "이름 읽는 법 (선택)" },
  age: {
    title: "나이와 학년",
    ageLabel: "나이",
    ageSuffix: "세",
    stageLabel: "학년",
    stages: [
      { id: "elementary", label: "초등학생" },
      { id: "junior", label: "중학생" },
      { id: "high", label: "고등학생" },
      { id: "university", label: "대학생" },
      { id: "adult", label: "사회인" },
      { id: "other", label: "기타" },
    ],
  },
  soccer: {
    title: "축구 경력, 포지션, 소속",
    historyLabel: "축구 경력",
    histories: [
      { id: "under1", label: "1년 미만" },
      { id: "y1_3", label: "1–3년" },
      { id: "y4_6", label: "4–6년" },
      { id: "y7_10", label: "7–10년" },
      { id: "over10", label: "10년 이상" },
    ],
    positionLabel: "포지션",
    positions: [
      { id: "gk", label: "GK" },
      { id: "df", label: "DF" },
      { id: "mf", label: "MF" },
      { id: "fw", label: "FW" },
      { id: "multi", label: "복수 / 미정" },
    ],
    teamLabel: "현재 소속 팀",
    teamPlaceholder: "예: 지역 클럽",
  },
  duration: {
    title: "희망하는 유학 형태와 기간",
    options: [
      { id: "short", label: "단기" },
      { id: "mid", label: "중기" },
      { id: "long", label: "장기" },
      { id: "consult", label: "상담하며 정하고 싶어요" },
    ],
  },
  timing: {
    title: "희망 시기",
    options: [
      { id: "summer", label: "올해 여름방학 (일본)" },
      { id: "winter", label: "올해 겨울방학 (일본)" },
      { id: "spring", label: "내년 봄" },
      { id: "nextSummer", label: "내년 여름방학 (일본)" },
      { id: "soon", label: "가능한 한 빨리" },
      { id: "undecided", label: "미정" },
    ],
  },
  parent: {
    title: "보호자 동행과 사전 상담",
    options: [
      { id: "join", label: "보호자도 면담에 참여하고 싶어요" },
      { id: "player", label: "우선 본인만" },
      { id: "undecided", label: "아직 미정" },
    ],
  },
  slot: {
    title: "무료 온라인 면담 희망 시간",
    hint: "해당하는 것을 모두 고를 수 있습니다.",
    options: [
      { id: "weekdayNight", label: "평일 밤" },
      { id: "weekendMorning", label: "주말 오전" },
      { id: "weekendAfternoon", label: "주말 오후" },
      { id: "anytime", label: "언제든 상담 가능" },
    ],
  },
  note: { title: "특히 알고 싶은 점, 걱정되는 점", placeholder: "예: 현지 생활, 보호자 연락, 연습 빈도" },
  result: {
    title: "이 문장을 LINE에 붙여 주세요",
    lead: "먼저 문장을 복사한 뒤, 공식 LINE을 열어 대화에 붙여 넣으세요.",
    copy: "문장 복사",
    copied: "복사했습니다",
    copyFailed: "복사하지 못했습니다. 아래 문장을 길게 눌러 복사해 주세요.",
    openLine: "공식 LINE 열기",
    edit: "내용 수정",
    again: "처음부터 다시 쓰기",
    delivered: "같은 내용을 담당에게도 보냈습니다. LINE에도 붙여 넣어 주세요.",
    previewLabel: "LINE에 붙일 문장",
  },
  message: {
    heading: "[Para Sonho 사전 질문지]",
    respondent: "답변자",
    name: "이름",
    furigana: "이름 읽는 법",
    age: "나이",
    stage: "학년",
    history: "축구 경력",
    position: "포지션",
    team: "소속 팀",
    duration: "희망 유학",
    timing: "희망 시기",
    parent: "보호자 면담",
    slots: "면담 희망 시간",
    note: "알고 싶은 점·걱정",
    listSep: ", ",
  },
};

const copies: Partial<Record<Locale, HearingCopy>> = { ja, en, pt, es, zh, ko };

export function hearingCopy(locale: string): HearingCopy {
  if (locale in copies) return copies[locale as Locale]!;
  return en;
}

export function hearingNavLabel(locale: string): string {
  return hearingCopy(locale).navLabel;
}

function labelOf(options: HearingChoice[], id: string): string {
  return options.find((item) => item.id === id)?.label ?? "";
}

function formatAge(locale: string, age: string, suffix: string): string {
  if (locale === "ja" || locale === "zh" || locale === "ko") return `${age}${suffix}`;
  return `${age} ${suffix}`;
}

export function formatHearingMessage(locale: string, copy: HearingCopy, answers: HearingAnswers): string {
  const m = copy.message;
  const lines: string[] = [m.heading];
  const respondent = labelOf(copy.who.options, answers.respondent);
  const other = answers.respondentOther.trim();
  const respondentValue =
    answers.respondent === "other" && other
      ? locale === "ja"
        ? `${respondent}（${other}）`
        : `${respondent} (${other})`
      : respondent;
  lines.push(`${m.respondent}: ${respondentValue}`);
  lines.push(`${m.name}: ${answers.name.trim()}`);
  const furigana = answers.furigana.trim();
  if (furigana) lines.push(`${m.furigana}: ${furigana}`);
  lines.push(`${m.age}: ${formatAge(locale, answers.age.trim(), copy.age.ageSuffix)}`);
  lines.push(`${m.stage}: ${labelOf(copy.age.stages, answers.stage)}`);
  const history = labelOf(copy.soccer.histories, answers.history);
  if (history) lines.push(`${m.history}: ${history}`);
  const position = labelOf(copy.soccer.positions, answers.position);
  if (position) lines.push(`${m.position}: ${position}`);
  const team = answers.team.trim();
  if (team) lines.push(`${m.team}: ${team}`);
  lines.push(`${m.duration}: ${labelOf(copy.duration.options, answers.duration)}`);
  lines.push(`${m.timing}: ${labelOf(copy.timing.options, answers.timing)}`);
  lines.push(`${m.parent}: ${labelOf(copy.parent.options, answers.parent)}`);
  const slots = answers.slots
    .map((id) => labelOf(copy.slot.options, id))
    .filter(Boolean)
    .join(m.listSep);
  lines.push(`${m.slots}: ${slots}`);
  const note = answers.note.trim();
  if (note) {
    lines.push("");
    lines.push(`${m.note}:`);
    lines.push(note);
  }
  lines.push("");
  lines.push(copy.quoteNote);
  return lines.join("\n");
}
