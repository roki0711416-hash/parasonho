import type { LandingCopy } from "./ja";

const landing: LandingCopy = {
  hero: {
    eyebrow: "BRAZIL FOOTBALL",
    titleLines: ["브라질에서,", "진짜 도전을."],
    subtitle: "사람으로서 성장하는 유학부터, 프로를 목표로 하는 도전까지.",
    lead: "브라질에서만 얻을 수 있는 경험이 인생과 축구를 바꿉니다.",
    secondaryCta: "간단한 상담 양식",
    imageAlt: "브라질 제휴 클럽 관계자와 그라운드에 선 선수들",
  },
  worries: {
    eyebrow: "FOR PARENTS",
    title: "이런 걱정, 있으신가요",
    lead: "미성년자의 유학, 언어, 처음인 해외. 상담만 해도 됩니다.",
    items: [
      {
        q: "미성년자도 갈 수 있나요?",
        a: "가능합니다. 보호자에게 미리 설명하고, 출국 전부터 현지 생활까지 따라갑니다.",
      },
      {
        q: "포르투갈어를 못 합니다",
        a: "문제없습니다. 일본어와 포르투갈어로 대응하는 현지 스태프가 지원합니다.",
      },
      {
        q: "처음인 해외, 경험이 적어도",
        a: "지금의 수준과 목표에 맞춰 참가처와 지원 내용을 제안합니다.",
      },
      {
        q: "상담만 해도 되나요?",
        a: "물론입니다. 목적과 걱정을 듣고, 맞는 플랜을 안내합니다.",
      },
    ],
  },
  about: {
    eyebrow: "ABOUT",
    title: "Para Sonho란",
    lead: "브라질 현지의 제휴 클럽과, 일본어·포르투갈어를 하는 스태프가 한 사람 한 사람의 도전을 돕습니다.",
    imageAlt: "APAFUT 관계자와 선물을 들고 있는 Para Sonho 멤버",
    points: [
      {
        title: "현지 클럽과의 네트워크",
        body: "제휴 클럽과의 관계를 살려, 나이와 목표에 맞는 연습과 실전 기회를 조정합니다.",
      },
      {
        title: "일본어·포르투갈어 스태프",
        body: "연습, 생활, 절차, 클럽과의 소통까지, 언어의 벽을 낮춰 돕습니다.",
      },
    ],
  },
  strengths: {
    eyebrow: "STRENGTHS",
    title: "도전에 집중하게 하는 4가지",
    lead: "현지와 일본 양쪽에서 선수와 보호자를 돕습니다.",
    items: [
      {
        id: "support",
        title: "24시간 현지 지원",
        body: "생활, 연습, 문제 대응까지, 체류 중에는 현지 스태프가 돕습니다.",
        imageAlt: "APAFUT 라커룸에서 이야기하는 스태프와 선수",
      },
      {
        id: "interpreting",
        title: "연습과 생활의 통역",
        body: "일본어와 포르투갈어로, 클럽과 일상의 소통을 돕습니다.",
        imageAlt: "현지 지원을 맡는 마쓰나가 케빈",
      },
      {
        id: "matches",
        title: "실전의 기회",
        body: "트레이닝으로 끝나지 않도록, 경기 경험을 쌓게 제휴 클럽과 조정합니다.",
        imageAlt: "APAFUT 천연잔디 그라운드에서 연습하는 선수들",
      },
      {
        id: "reports",
        title: "보호자에게 상황 전달",
        body: "멀리 있어도 알 수 있도록, 체류 중 상황을 보호자에게 전합니다.",
        imageAlt: "현지에서 함께 식사하며 교류하는 모습",
      },
    ],
  },
  clubs: {
    eyebrow: "CLUBS",
    title: "제휴 클럽",
    lead: "연습과 실전의 기회는 브라질 현지 제휴 클럽에서 만듭니다.",
    detail: "자세히 보기",
    all: "제휴 클럽 목록",
    scrollHint: "옆으로 밀어 다른 클럽을 보세요",
    agesLabel: "대상",
    facilitiesLabel: "시설",
    matchesLabel: "주요 경기·교류",
    rainLabel: "비 오는 날",
    items: [
      {
        slug: "apafut",
        name: "APAFUT",
        region: "카시아스두술",
        ages: "13세 이상",
        facilities: "천연잔디, 지붕 있는 인조잔디, 실내 코트",
        matches: "그레미우, 인테르나시오나우, 주벤투지 등",
        rain: "비가 오면 실내 코트에서 연습을 이어갑니다",
        imageAlt: "APAFUT 실내 코트에서 연습하는 선수들",
      },
      {
        slug: "academia-paulo-miranda",
        name: "Academia Paulo Miranda",
        region: "쿠리치바",
        ages: "10〜17세",
        facilities: "천연잔디, 인조잔디, 지붕 있는 코트",
        matches: "쿠리치바의 클럽, 아틀레치코 파라나엔세, 파라나 등",
        rain: "비가 와도 지붕 있는 코트에서 연습을 이어갑니다",
        imageAlt: "Academia Paulo Miranda의 천연잔디 그라운드",
      },
    ],
  },
  programs: {
    eyebrow: "PROGRAMS",
    title: "프로그램",
    lead: "단기부터 프로 도전까지. 기간과 목적에 맞춰 제안합니다.",
    cta: "이 내용으로 상담",
    scrollHint: "옆으로 밀어 다른 프로그램을 보세요",
    items: [
      {
        id: "short",
        period: "약 1개월",
        title: "단기 유학",
        description: "긴 방학 등을 이용해 현지 연습 환경을 경험하고 싶은 선수에게.",
        points: ["현지 클럽 연습", "생활 지원", "공항 픽업"],
        imageAlt: "Academia Paulo Miranda의 인조잔디 그라운드",
      },
      {
        id: "mid",
        period: "약 3개월",
        title: "중기 유학",
        description: "실전적인 트레이닝으로 진지하게 레벨업하고 싶은 선수에게.",
        points: ["실전 트레이닝", "언어 지원", "현지 지원"],
        imageAlt: "APAFUT의 지붕 있는 인조잔디 코트",
      },
      {
        id: "long",
        period: "약 6개월〜1년",
        title: "장기 유학",
        description: "지속적인 현지 지원 아래, 본격적으로 해외에서 겨루고 싶은 선수에게.",
        points: ["지속 지원", "진로 상담", "정기 면담"],
        imageAlt: "APAFUT의 트레이닝 짐",
      },
      {
        id: "pro",
        period: "2주〜",
        title: "프로 도전",
        description: "프로 계약이나 상위 카테고리를 목표로 하는 선수의 입단 테스트 지원.",
        points: ["응시 클럽 선정", "테스트 동행", "계약 협의 지원"],
        imageAlt: "브라질 현지 트레이닝에서 공을 다루는 선수",
      },
    ],
  },
  flow: {
    eyebrow: "문의 이후",
    title: "첫 연락부터 출국까지",
    lead: "LINE 추가부터 현지 지원까지, 5단계로 진행합니다.",
    steps: [
      { title: "LINE 친구 추가와 자료 받기", body: "먼저 가볍게 LINE에 등록하세요. 안내 PDF도 바로 볼 수 있습니다." },
      { title: "사전 질문지 (약 2분)", body: "나이, 포지션, 희망 시기를 시트에서 간단히 입력합니다." },
      { title: "무료 온라인 면담과 개별 견적", body: "본인과 보호자의 희망을 맞춘 뒤, 수용 클럽과 개별 플랜을 제안합니다." },
      { title: "신청과 출국 준비", body: "신청 절차, 항공권, 보험, 준비물까지 꼼꼼히 지원합니다." },
      { title: "출국과 현지 지원", body: "공항 마중, 숙소, 클럽 훈련 참가, 보호자께 정기 연락까지 함께합니다." },
    ],
    hearingCta: "사전 질문지 작성 (약 2분)",
    hearingBadge: "약 2분",
    quoteNote: "비용은 시기, 기간, 수용 클럽 등에 따라 개별 견적으로 안내합니다.",
  },
  staff: {
    eyebrow: "STAFF",
    title: "곁에서 돕는 사람",
    lead: "대표, 현지 어드바이저, 유학 코디네이터가 일본과 브라질 양쪽에서 돕습니다.",
    moreTitle: "스태프 소개",
    moreBody: "자세한 경력은 스태프 페이지에서 볼 수 있습니다.",
    members: [
      {
        id: "kevin",
        name: "마쓰나가 케빈",
        role: "대표",
        body: "일본어와 포르투갈어로 현지 생활, 절차, 클럽과의 소통을 돕습니다.",
        imageAlt: "대표 마쓰나가 케빈",
      },
      {
        id: "wellington",
        name: "웰링턴 몬테이로",
        role: "스페셜 어드바이저",
        body: "전 프로 선수이자 지도자. 플레이, 진로, 클럽 선택에 대해 상담합니다.",
        imageAlt: "스페셜 어드바이저 웰링턴 몬테이로",
      },
      {
        id: "hiroki",
        name: "시미즈 히로키",
        role: "유학 코디네이터 / 축구 서포트",
        body: "Santos FC U-17 연습생, Lajeadense, C.E. União. 브라질 클럽에서의 경기 경험을 살려, 한 사람 한 사람에게 맞는 유학을 조율합니다.",
        imageAlt: "유학 코디네이터 시미즈 히로키",
      },
    ],
  },
  finalCta: {
    title: "브라질로의 도전을, 여기서 시작하세요.",
    lead: "상담만 해도 됩니다. LINE, 또는 아래의 간단한 양식으로.",
    imageAlt: "맑은 하늘 아래, 쿠리치바의 천연잔디 그라운드",
  },
};

export default landing;
