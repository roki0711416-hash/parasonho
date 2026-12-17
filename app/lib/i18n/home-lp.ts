import type { Locale } from "./config";

export type HomeLpCopy = {
  catch1: string;
  catch2: string;
  catchLead: string;
  badges: string[];
  band: string;
  ctaKicker: string;
  ctaBefore: string;
  ctaFree: string;
  ctaAfter: string;
  reassure: string;
  bubble: string;
  consultTitle: string;
  boxes: { title: string; body: string }[];
  aboutKicker: string;
  aboutTitle: string;
  aboutLead: string;
  solo: string;
  ours: string;
  phases: { phase: string; solo: string; ours: string }[];
  whyLead: string;
  whyTitle: string;
  reasons: { title: string; heading: string; body: string }[];
  stepsEyebrow: string;
  stepsTitle: string;
  stepsLead: string;
  steps: { title: string; body: string }[];
  hearingCta: string;
  hearingBadge: string;
  quoteNote: string;
  stepsMore: string;
  staffTitle: string;
  staffLead: string;
  staff: { name: string; role: string; note: string }[];
  clubsTitle: string;
  more: string;
  feesLink: string;
  contactTitle: string;
  contactLead: string;
  formLink: string;
  lineQrAlt: string;
  faqTitle: string;
  closeTitle: string;
};

const ja: HomeLpCopy = {
  catch1: "ブラジルで、",
  catch2: "本気のサッカー留学を。",
  catchLead: "提携クラブでの練習と、現地の生活を支えます。",
  badges: ["日本語と\nポルトガル語", "短期〜長期\nまで個別", "保護者へ\n状況共有"],
  band: "期間もクラブも、決まっていなくて大丈夫です。",
  ctaKicker: "＼ LINEで気軽に！ ／",
  ctaBefore: "まずは",
  ctaFree: "無料",
  ctaAfter: "で相談する",
  reassure: "無理な勧誘は一切いたしませんので、ご安心ください。",
  bubble: "あなたに合うブラジル留学プランを",
  consultTitle: "無料相談でわかること",
  boxes: [
    { title: "期間・目的に合うプラン", body: "短期から長期まで、目標を聞いて一人ずつ提案します。" },
    { title: "クラブと滞在のイメージ", body: "提携クラブと、現地での生活の立ち上げを案内します。" },
    { title: "費用の決まり方", body: "金額の掲載はありません。内訳は個別見積もりです。" },
  ],
  aboutKicker: "新しい留学のかたち",
  aboutTitle: "Para Sonhoとは？",
  aboutLead: "渡航前から帰国後まで、練習・生活・通訳の窓口になります。",
  solo: "個人での手配",
  ours: "Para Sonho",
  phases: [
    {
      phase: "渡航前",
      solo: "クラブ、住まい、手続きを自分で探す。",
      ours: "練習先の調整と、ビザ・航空券・持ち物の手続きを手伝います。",
    },
    {
      phase: "現地",
      solo: "言葉と生活を、自分で回す。",
      ours: "生活の立ち上げ、通訳、空港からの移動、滞在中の相談を現地で支えます。",
    },
    {
      phase: "帰国後",
      solo: "現地との連絡は、自分で続ける。",
      ours: "帰国後のプレーや、次の渡航についても相談できます。",
    },
  ],
  whyLead: "選ばれる理由は、この3つです。",
  whyTitle: "3つの理由",
  reasons: [
    {
      title: "日本語とポルトガル語",
      heading: "代表の松永ケビンが、現地で対応します。",
      body: "生活と手続きを、日本語とポルトガル語で担当します。",
    },
    {
      title: "一人ずつプランを提案",
      heading: "決まりきったコースはありません。",
      body: "目標と期間を聞いて、クラブの候補を含めて提案します。費用は個別見積もりで、金額はサイトに載せていません。",
    },
    {
      title: "保護者の方にも連絡",
      heading: "日本にいるご家族にも、様子が届きます。",
      body: "到着の連絡、滞在中の様子、急なときの連絡を共有します。",
    },
  ],
  stepsEyebrow: "問い合わせ後の流れ",
  stepsTitle: "問い合わせてから、渡航まで",
  stepsLead: "LINE登録から現地サポートまで、5つのステップで進みます。",
  steps: [
    { title: "LINE友だち追加・資料受け取り", body: "まずは気軽にLINE登録。案内PDFもすぐ見られます。" },
    { title: "事前ヒアリング（約2分）", body: "年齢・ポジション・希望時期をシートで簡単に入力できます。" },
    { title: "無料オンライン面談・個別見積もり", body: "ご本人・保護者の方と希望をすり合わせ、受け入れ先と個別プランをご提案します。" },
    { title: "お申し込み・渡航準備", body: "申込手続き、航空券、保険、持ち物まで丁寧にサポートします。" },
    { title: "渡航・現地サポート", body: "空港出迎え、滞在先、クラブ練習参加、保護者の方への定期連絡まで支えます。" },
  ],
  hearingCta: "事前ヒアリングを書く（約2分）",
  hearingBadge: "約2分",
  quoteNote: "料金は時期・期間・受け入れクラブ等に応じて個別にお見積もりします。",
  stepsMore: "この流れを詳しく見る",
  staffTitle: "スタッフ",
  staffLead: "代表は松永ケビンです。清水裕基は留学コーディネーター / サッカーサポートです。",
  staff: [
    { name: "松永 ケビン", role: "代表", note: "日本語・ポルトガル語。サッカー・フットサル歴15年。" },
    { name: "清水 裕基", role: "留学コーディネーター / サッカーサポート", note: "サッカー歴13年。留学の調整を担当します。" },
  ],
  clubsTitle: "提携クラブ",
  more: "詳しく見る",
  feesLink: "費用について",
  contactTitle: "まずは、無料で話を聞かせてください。",
  contactLead: "LINE、資料PDF、フォームのどれからでも大丈夫です。",
  formLink: "フォームで相談する",
  lineQrAlt: "公式LINEのQRコード",
  faqTitle: "よくある質問",
  closeTitle: "ブラジルでサッカーを続ける人の窓口です。",
};

const en: HomeLpCopy = {
  catch1: "Football in Brazil,",
  catch2: "with people on the ground.",
  catchLead: "Club training, daily life, and interpreting.",
  badges: ["Japanese &\nPortuguese", "Short to\nlong stays", "Updates\nfor parents"],
  band: "You do not need a club or dates yet.",
  ctaKicker: "Start on LINE",
  ctaBefore: "A ",
  ctaFree: "free",
  ctaAfter: " consultation",
  reassure: "There is no hard sell.",
  bubble: "A plan that fits this player",
  consultTitle: "What a free talk covers",
  boxes: [
    { title: "Length and purpose", body: "We suggest a plan for that player, from a short stay to a long one." },
    { title: "Club and daily life", body: "Partner clubs, and help settling in." },
    { title: "How fees are set", body: "No prices on the site. Each quote is individual." },
  ],
  aboutKicker: "What we do",
  aboutTitle: "What is Para Sonho?",
  aboutLead: "A contact for training, daily life, and interpreting, from before the trip until after the return.",
  solo: "Arranging it yourself",
  ours: "Para Sonho",
  phases: [
    {
      phase: "Before",
      solo: "You find the club, housing, and paperwork yourself.",
      ours: "We help arrange training and the visa, flights, and packing.",
    },
    {
      phase: "In Brazil",
      solo: "Language and daily life are on you.",
      ours: "Settling in, interpreting, the airport transfer, and someone to ask while you stay.",
    },
    {
      phase: "After",
      solo: "You keep in touch with Brazil yourself.",
      ours: "You can still ask us about playing at home, or the next trip.",
    },
  ],
  whyLead: "Three reasons families write to us.",
  whyTitle: "3 reasons",
  reasons: [
    {
      title: "Japanese and Portuguese",
      heading: "Kevin Matsunaga, the representative, handles Brazil in both languages.",
      body: "Daily life and paperwork, in Japanese and Portuguese.",
    },
    {
      title: "A plan for each player",
      heading: "There is no single package.",
      body: "We ask about the goal and the length of stay, then suggest a club. Fees are quoted individually. No amounts are listed here.",
    },
    {
      title: "Parents stay in the loop",
      heading: "Families in Japan hear how it is going.",
      body: "Arrival, updates during the stay, and a contact if something urgent happens.",
    },
  ],
  stepsEyebrow: "After you get in touch",
  stepsTitle: "From the first message to arrival",
  stepsLead: "Five steps, from adding us on LINE to support in Brazil.",
  steps: [
    { title: "Add LINE and open the guide", body: "Start by adding the official LINE. The guide PDF is ready to read." },
    { title: "Hearing sheet (about 2 minutes)", body: "Age, position, and timing — a few taps on the sheet." },
    {
      title: "Free online meeting and an individual quote",
      body: "We align with the player and parents, then suggest a host club and a personal plan.",
    },
    { title: "Application and travel prep", body: "We help with the application, flights, insurance, and what to pack." },
    { title: "Travel and support in Brazil", body: "Airport pickup, housing, club training, and regular updates for parents." },
  ],
  hearingCta: "Fill in the hearing sheet (about 2 min)",
  hearingBadge: "About 2 min",
  quoteNote: "Fees are quoted individually, depending on the timing, length of stay, and host club.",
  stepsMore: "Read this flow",
  staffTitle: "Staff",
  staffLead: "Kevin Matsunaga is the representative. Hiroki Shimizu is the study coordinator and football support.",
  staff: [
    { name: "Kevin Matsunaga", role: "Representative", note: "Japanese and Portuguese. 15 years in football and futsal." },
    { name: "Hiroki Shimizu", role: "Study coordinator / football support", note: "13 years in football. He coordinates the stay." },
  ],
  clubsTitle: "Partner clubs",
  more: "Read more",
  feesLink: "How fees are set",
  contactTitle: "Start with a free conversation.",
  contactLead: "LINE, the PDF, or the form.",
  formLink: "Use the form",
  lineQrAlt: "Official LINE QR code",
  faqTitle: "Questions",
  closeTitle: "A local contact for playing football in Brazil.",
};

const pt: HomeLpCopy = {
  catch1: "No Brasil,",
  catch2: "um intercâmbio de futebol de verdade.",
  catchLead: "Treino em clubes parceiros e apoio à vida no local.",
  badges: ["Japonês e\nportuguês", "Do curto ao\nlongo prazo", "Notícias para\na família"],
  band: "Ainda não precisa ter clube nem datas.",
  ctaKicker: "＼ Fale pelo LINE ／",
  ctaBefore: "Consulta ",
  ctaFree: "grátis",
  ctaAfter: "",
  reassure: "Não insistimos para fechar. Pode ficar tranquilo.",
  bubble: "Um plano de intercâmbio no Brasil para você",
  consultTitle: "O que a consulta gratuita esclarece",
  boxes: [
    { title: "Plano para o período e o objetivo", body: "Do curto ao longo prazo, ouvimos o objetivo e propomos um plano para cada jogador." },
    { title: "Clube e a vida no local", body: "Apresentamos os clubes parceiros e o começo da vida no Brasil." },
    { title: "Como o custo é definido", body: "Não publicamos valores. O detalhamento sai em um orçamento individual." },
  ],
  aboutKicker: "Outra forma de intercâmbio",
  aboutTitle: "O que é o Para Sonho?",
  aboutLead: "Da preparação da viagem até depois da volta, somos o contato de treino, vida e interpretação.",
  solo: "Organizar por conta própria",
  ours: "Para Sonho",
  phases: [
    {
      phase: "Antes da viagem",
      solo: "Você mesmo procura clube, moradia e documentos.",
      ours: "Ajudamos a combinar o treino e os trâmites de visto, passagem e bagagem.",
    },
    {
      phase: "No Brasil",
      solo: "Idioma e dia a dia ficam por sua conta.",
      ours: "Instalação, interpretação, transfer do aeroporto e alguém para consultar durante a estadia.",
    },
    {
      phase: "Depois da volta",
      solo: "O contato com o Brasil continua por sua conta.",
      ours: "Dá para falar de seguir jogando depois da volta, ou da próxima viagem.",
    },
  ],
  whyLead: "São estes os três motivos.",
  whyTitle: "3 motivos",
  reasons: [
    {
      title: "Japonês e português",
      heading: "Kevin Matsunaga, o representante, atende no local.",
      body: "Cuida da vida e dos trâmites em japonês e em português.",
    },
    {
      title: "Um plano para cada jogador",
      heading: "Não existe um pacote único.",
      body: "Ouvimos o objetivo e o período e propomos, inclusive, os clubes. O custo é um orçamento individual. Os valores não estão no site.",
    },
    {
      title: "A família também recebe notícias",
      heading: "Quem está no Japão acompanha como está a estadia.",
      body: "Avisamos a chegada, como vai a estadia e o contato se algo urgente acontecer.",
    },
  ],
  stepsEyebrow: "Depois do contato",
  stepsTitle: "Do primeiro contato até a viagem",
  stepsLead: "Cinco passos, do LINE até o suporte no Brasil.",
  steps: [
    { title: "Adicionar o LINE e receber o material", body: "Comece com um cadastro simples no LINE. O PDF de apresentação já pode ser aberto." },
    { title: "Questionário prévio (cerca de 2 minutos)", body: "Idade, posição e período — em poucos toques na ficha." },
    {
      title: "Reunião online gratuita e orçamento individual",
      body: "Alinhamos com o jogador e a família e propomos o clube e um plano individual.",
    },
    { title: "Inscrição e preparação da viagem", body: "Acompanhamos a inscrição, a passagem, o seguro e a bagagem." },
    { title: "Viagem e suporte local", body: "Recepção no aeroporto, hospedagem, treino no clube e contato regular com a família." },
  ],
  hearingCta: "Preencher o questionário (cerca de 2 min)",
  hearingBadge: "Cerca de 2 min",
  quoteNote: "O valor é um orçamento individual, conforme a época, o período e o clube de acolhida.",
  stepsMore: "Ver este fluxo",
  staffTitle: "Equipe",
  staffLead: "O representante é Kevin Matsunaga. Hiroki Shimizu é coordenador de intercâmbio e apoio no futebol.",
  staff: [
    { name: "Kevin Matsunaga", role: "Representante", note: "Japonês e português. 15 anos de futebol e futsal." },
    {
      name: "Hiroki Shimizu",
      role: "Coordenador de intercâmbio / apoio no futebol",
      note: "13 anos de futebol. Coordena o intercâmbio.",
    },
  ],
  clubsTitle: "Clubes parceiros",
  more: "Ver mais",
  feesLink: "Sobre o custo",
  contactTitle: "Comece contando, sem custo.",
  contactLead: "LINE, PDF ou formulário — qualquer um serve.",
  formLink: "Consultar pelo formulário",
  lineQrAlt: "QR code do LINE oficial",
  faqTitle: "Perguntas frequentes",
  closeTitle: "O contato de quem segue jogando futebol no Brasil.",
};

export function homeLp(locale: Locale): HomeLpCopy {
  if (locale === "ja") return ja;
  if (locale === "pt") return pt;
  return en;
}
