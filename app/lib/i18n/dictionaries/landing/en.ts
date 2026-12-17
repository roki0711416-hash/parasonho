import type { LandingCopy } from "./ja";

const landing: LandingCopy = {
  hero: {
    eyebrow: "Football in Brazil",
    titleLines: ["A local contact for players", "continuing football in Brazil."],
    subtitle: "For players, and for the families sending them.",
    lead: "Club training, help settling in, and Japanese–Portuguese interpreting.",
    secondaryCta: "Short consultation form",
    imageAlt: "Players and partner-club staff standing together on a pitch in Brazil",
  },
  worries: {
    eyebrow: "FOR PARENTS",
    title: "Worries like these?",
    lead: "A minor going abroad, the language, a first trip overseas. A consultation alone is welcome.",
    items: [
      {
        q: "Can a minor study abroad?",
        a: "Yes. We brief parents in advance and follow up from before departure through life on the ground.",
      },
      {
        q: "We don't speak Portuguese",
        a: "That is fine. Local staff who work in Japanese and Portuguese provide support.",
      },
      {
        q: "First time abroad, or still new to football",
        a: "We propose a club and the support to match the player's current level and goals.",
      },
      {
        q: "Can we start with a consultation only?",
        a: "Yes. We listen to your goals and concerns, then suggest a plan that fits.",
      },
    ],
  },
  about: {
    eyebrow: "ABOUT",
    title: "What Para Sonho is",
    lead: "Partner clubs in Brazil, and staff who speak Japanese and Portuguese, support each player's challenge.",
    imageAlt: "Para Sonho members with APAFUT staff, holding gifts together",
    points: [
      {
        title: "A network of local clubs",
        body: "We use relationships with partner clubs to arrange training and match opportunities that fit age and goals.",
      },
      {
        title: "Japanese- and Portuguese-speaking staff",
        body: "From training and daily life to paperwork and club communication, we lower the language barrier.",
      },
    ],
  },
  strengths: {
    eyebrow: "STRENGTHS",
    title: "Four kinds of support, so players can focus",
    lead: "We support players and parents from both Brazil and Japan.",
    items: [
      {
        id: "support",
        title: "Local support, 24 hours",
        body: "Local staff stay available for daily life, training, and trouble during the stay.",
        imageAlt: "Staff and a player talking in the APAFUT locker room",
      },
      {
        id: "interpreting",
        title: "Interpreting for training and daily life",
        body: "We help with club and everyday communication in Japanese and Portuguese.",
        imageAlt: "Kevin Matsunaga, who provides local support",
      },
      {
        id: "matches",
        title: "Chances to play real matches",
        body: "Training is not the end of it. We work with partner clubs so players can gain match experience.",
        imageAlt: "Players training on APAFUT's natural-grass pitch",
      },
      {
        id: "reports",
        title: "Updates for parents",
        body: "We share how the stay is going, so families can follow from home.",
        imageAlt: "A meal together during a visit in Brazil",
      },
    ],
  },
  clubs: {
    eyebrow: "CLUBS",
    title: "Partner clubs",
    lead: "Training and match opportunities are arranged with partner clubs in Brazil.",
    detail: "See details",
    all: "All partner clubs",
    scrollHint: "Swipe to see the other club",
    agesLabel: "Ages",
    facilitiesLabel: "Facilities",
    matchesLabel: "Matches and exchanges",
    rainLabel: "Rainy days",
    items: [
      {
        slug: "apafut",
        name: "APAFUT",
        region: "Caxias do Sul",
        ages: "13 and up",
        facilities: "Natural grass, covered artificial turf, and an indoor court",
        matches: "Including Grêmio, Internacional, and Juventude",
        rain: "Training continues indoors when it rains",
        imageAlt: "Players training on APAFUT's indoor court",
      },
      {
        slug: "academia-paulo-miranda",
        name: "Academia Paulo Miranda",
        region: "Curitiba",
        ages: "Ages 10–17",
        facilities: "Natural grass, artificial turf, and a covered court",
        matches: "Including clubs in Curitiba, Athletico Paranaense, and Paraná",
        rain: "Training continues on the covered court when it rains",
        imageAlt: "The natural-grass pitch at Academia Paulo Miranda",
      },
    ],
  },
  programs: {
    eyebrow: "PROGRAMS",
    title: "Programs",
    lead: "From a short stay to a pro trial. We propose a plan around length and purpose.",
    cta: "Consult about this",
    scrollHint: "Swipe sideways for the other programs",
    items: [
      {
        id: "short",
        period: "About 1 month",
        title: "Short stay",
        description: "For players who want to try a Brazilian training environment during a long break.",
        points: ["Local club training", "Daily-life support", "Airport transfer"],
        imageAlt: "Artificial-turf pitch at Academia Paulo Miranda",
      },
      {
        id: "mid",
        period: "About 3 months",
        title: "Mid-length stay",
        description: "For players serious about improving through competitive training.",
        points: ["Competitive training", "Language support", "Local support"],
        imageAlt: "Covered artificial-turf court at APAFUT",
      },
      {
        id: "long",
        period: "About 6 months to 1 year",
        title: "Long stay",
        description: "For players who want to compete overseas with ongoing local support.",
        points: ["Ongoing support", "Career talks", "Regular check-ins"],
        imageAlt: "Training gym at APAFUT",
      },
      {
        id: "pro",
        period: "From 2 weeks",
        title: "Pro trial",
        description: "Trial support for players aiming at a pro contract or a higher category.",
        points: ["Club selection", "Attending the trial", "Contract-talk support"],
        imageAlt: "A player on the ball during training in Brazil",
      },
    ],
  },
  flow: {
    eyebrow: "After you get in touch",
    title: "From the first message to arrival",
    lead: "Five steps, from adding us on LINE to support in Brazil.",
    steps: [
      { title: "Add LINE and open the guide", body: "Start by adding the official LINE. The guide PDF is ready to read." },
      { title: "Hearing sheet (about 2 minutes)", body: "Age, position, and timing — a few taps on the sheet." },
      { title: "Free online meeting and an individual quote", body: "We align with the player and parents, then suggest a host club and a personal plan." },
      { title: "Application and travel prep", body: "We help with the application, flights, insurance, and what to pack." },
      { title: "Travel and support in Brazil", body: "Airport pickup, housing, club training, and regular updates for parents." },
    ],
    hearingCta: "Fill in the hearing sheet (about 2 min)",
    hearingBadge: "About 2 min",
    quoteNote: "Fees are quoted individually, depending on the timing, length of stay, and host club.",
  },
  staff: {
    eyebrow: "STAFF",
    title: "People beside the player",
    lead: "The representative, the study-abroad coordinator, and a local advisor.",
    moreTitle: "Staff",
    moreBody: "Fuller careers are on the staff page.",
    members: [
      {
        id: "kevin",
        name: "Kevin Matsunaga",
        role: "Representative",
        body: "Daily life and paperwork in Brazil, in Japanese and Portuguese.",
        imageAlt: "Kevin Matsunaga, representative",
      },
      {
        id: "wellington",
        name: "Wellington Monteiro",
        role: "Special advisor",
        body: "Former professional and coach. Advice on play, next steps, and club choice.",
        imageAlt: "Wellington Monteiro, special advisor",
      },
      {
        id: "hiroki",
        name: "Hiroki Shimizu",
        role: "Study-abroad coordinator / football support",
        body: "Playing experience at clubs in Brazil, shaped into each player's plan.",
        imageAlt: "Hiroki Shimizu, study-abroad coordinator",
      },
    ],
  },
  finalCta: {
    title: "Start the challenge in Brazil from here.",
    lead: "A consultation alone is welcome. Use LINE, or the short form below.",
    imageAlt: "A natural-grass pitch in Curitiba under a clear sky",
  },
};

export default landing;
