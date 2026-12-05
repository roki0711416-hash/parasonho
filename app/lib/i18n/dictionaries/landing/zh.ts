import type { LandingCopy } from "./ja";

const landing: LandingCopy = {
  hero: {
    eyebrow: "BRAZIL FOOTBALL",
    titleLines: ["在巴西，", "认真挑战。"],
    subtitle: "从让人成长的留学，到以职业为目标的挑战。",
    lead: "只有在巴西才能得到的经历，会改变人生和足球。",
    secondaryCta: "简易咨询表",
    imageAlt: "球员与巴西合作俱乐部的相关人员一起站在球场上",
  },
  worries: {
    eyebrow: "FOR PARENTS",
    title: "有这些担心吗",
    lead: "未成年人出国、语言、第一次海外。只咨询也可以。",
    items: [
      {
        q: "未成年人可以去吗？",
        a: "可以。我们会事先向监护人说明，并从出发前一直跟到当地生活。",
      },
      {
        q: "不会葡萄牙语",
        a: "没有问题。能用日语和葡萄牙语对应的当地人员会提供支持。",
      },
      {
        q: "第一次出国，或经验还少",
        a: "我们会按现在的水平和目标，提议去处和支持内容。",
      },
      {
        q: "只咨询可以吗？",
        a: "当然可以。我们先听目标和担心，再介绍合适的方案。",
      },
    ],
  },
  about: {
    eyebrow: "ABOUT",
    title: "Para Sonho 是什么",
    lead: "巴西当地的合作俱乐部，以及会说日语和葡萄牙语的人员，支持每一位选手的挑战。",
    imageAlt: "Para Sonho 成员与 APAFUT 相关人员一起拿着礼物",
    points: [
      {
        title: "与当地俱乐部的网络",
        body: "借助与合作俱乐部的关系，按年龄和目标安排训练和实战机会。",
      },
      {
        title: "会日语和葡萄牙语的人员",
        body: "从训练、生活、手续到与俱乐部的沟通，减少语言上的障碍。",
      },
    ],
  },
  strengths: {
    eyebrow: "STRENGTHS",
    title: "让人专注挑战的四项支持",
    lead: "从巴西和日本两侧，支持选手和监护人。",
    items: [
      {
        id: "support",
        title: "24小时当地支持",
        body: "生活、训练和突发情况，停留期间由当地人员支持。",
        imageAlt: "工作人员和选手在 APAFUT 更衣室里交谈",
      },
      {
        id: "interpreting",
        title: "训练和生活中的翻译",
        body: "用日语和葡萄牙语，支持与俱乐部及日常生活中的沟通。",
        imageAlt: "负责当地支持的松永凯文",
      },
      {
        id: "matches",
        title: "实战机会",
        body: "不只是训练。我们会与合作俱乐部协调，争取比赛经验。",
        imageAlt: "选手们在 APAFUT 的天然草球场训练",
      },
      {
        id: "reports",
        title: "向监护人说明情况",
        body: "会把停留中的情况告诉监护人，人在远处也能了解近况。",
        imageAlt: "在巴西当地一起用餐交流的场面",
      },
    ],
  },
  clubs: {
    eyebrow: "CLUBS",
    title: "合作俱乐部",
    lead: "训练和实战机会，在巴西当地的合作俱乐部安排。",
    detail: "查看详情",
    all: "合作俱乐部一览",
    scrollHint: "向左右滑动，查看另一家俱乐部",
    agesLabel: "对象",
    facilitiesLabel: "设施",
    matchesLabel: "主要比赛与交流",
    rainLabel: "雨天",
    items: [
      {
        slug: "apafut",
        name: "APAFUT",
        region: "南卡希亚斯",
        ages: "13岁以上",
        facilities: "天然草、有顶棚的人工草、室内球场",
        matches: "格雷米奥、国际、尤文图德等",
        rain: "下雨时在室内球场继续训练",
        imageAlt: "选手们在 APAFUT 的室内球场训练",
      },
      {
        slug: "academia-paulo-miranda",
        name: "Academia Paulo Miranda",
        region: "库里蒂巴",
        ages: "10至17岁",
        facilities: "天然草、人工草、有顶棚的球场",
        matches: "库里蒂巴的俱乐部、巴拉纳竞技、巴拉纳等",
        rain: "下雨时也在有顶棚的球场继续训练",
        imageAlt: "Academia Paulo Miranda 的天然草球场",
      },
    ],
  },
  programs: {
    eyebrow: "PROGRAMS",
    title: "项目",
    lead: "从短期到职业试训。按时间和目标来提议。",
    cta: "咨询这项",
    scrollHint: "向左右滑动，查看其他项目",
    items: [
      {
        id: "short",
        period: "约1个月",
        title: "短期",
        description: "适合想利用长假，体验巴西训练环境的选手。",
        points: ["当地俱乐部训练", "生活支持", "机场接送"],
        imageAlt: "Academia Paulo Miranda 的人工草球场",
      },
      {
        id: "mid",
        period: "约3个月",
        title: "中期",
        description: "适合想通过实战训练认真提高的选手。",
        points: ["实战训练", "语言支持", "当地支持"],
        imageAlt: "APAFUT 有顶棚的人工草球场",
      },
      {
        id: "long",
        period: "约6个月至1年",
        title: "长期",
        description: "适合想在持续的当地支持下，认真在海外较量的选手。",
        points: ["持续支持", "出路商谈", "定期面谈"],
        imageAlt: "APAFUT 的训练馆",
      },
      {
        id: "pro",
        period: "2周起",
        title: "职业挑战",
        description: "面向以职业合同或更高组别为目标的选手，提供入队测试支持。",
        points: ["选择应试俱乐部", "陪同测试", "合同沟通支持"],
        imageAlt: "在巴西当地训练中控球的选手",
      },
    ],
  },
  flow: {
    eyebrow: "FLOW",
    title: "从咨询到回国",
    lead: "从免费咨询到当地，再到回国。第一次的人也按这个顺序进行。",
    steps: [
      { title: "免费咨询", body: "从 LINE 或表单开始。只咨询也可以。" },
      { title: "倾听", body: "我们会询问目标、时间，以及家里的担心。" },
      { title: "方案提议", body: "包括选择俱乐部在内，为每一位选手提议合适的方案。" },
      { title: "出发准备", body: "签证、机票、行李等手续，我们会协助。" },
      { title: "在当地", body: "从机场接送和生活安顿，到训练和比赛，当地人员会一路陪伴。" },
      { title: "回国", body: "回国后，也可以商量继续踢球，或下一步挑战。" },
    ],
  },
  staff: {
    eyebrow: "STAFF",
    title: "支持的人",
    lead: "代表人、当地顾问和留学协调员，从日本和巴西两侧提供支持。",
    moreTitle: "工作人员",
    moreBody: "更完整的经历见工作人员页面。",
    members: [
      {
        id: "kevin",
        name: "松永 凯文",
        role: "代表人",
        body: "用日语和葡萄牙语，支持当地生活、手续，以及与俱乐部的沟通。",
        imageAlt: "代表人松永凯文",
      },
      {
        id: "wellington",
        name: "惠灵顿·蒙泰罗",
        role: "特别顾问",
        body: "前职业球员、教练。可以商量踢球、出路和俱乐部的选择。",
        imageAlt: "特别顾问惠灵顿·蒙泰罗",
      },
      {
        id: "hiroki",
        name: "清水裕基",
        role: "留学协调 / 足球支持",
        body: "曾为桑托斯FC U-17练习生，并效力拉热阿登塞与C.E. União。凭借在巴西俱乐部的比赛经验，为每一位选手协调适合的留学。",
        imageAlt: "留学协调员清水裕基",
      },
    ],
  },
  finalCta: {
    title: "在巴西的挑战，从这里开始。",
    lead: "只咨询也可以。请用 LINE，或填写下面的简易表单。",
    imageAlt: "晴空下，库里蒂巴的天然草球场",
  },
};

export default landing;
