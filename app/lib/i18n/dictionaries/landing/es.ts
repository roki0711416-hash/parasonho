import type { LandingCopy } from "./ja";

const landing: LandingCopy = {
  hero: {
    eyebrow: "BRAZIL FOOTBALL",
    titleLines: ["En Brasil,", "un desafío de verdad."],
    subtitle: "De una estancia que hace crecer como persona, al desafío de apuntar a profesional.",
    lead: "La experiencia que solo da Brasil cambia la vida y el fútbol.",
    secondaryCta: "Formulario breve",
    imageAlt: "Jugadores y gente de los clubes colaboradores juntos en un campo de Brasil",
  },
  worries: {
    eyebrow: "FOR PARENTS",
    title: "¿Estas dudas son las suyas?",
    lead: "Un menor en el extranjero, el idioma, el primer viaje. Consultar solo también está bien.",
    items: [
      {
        q: "¿Puede ir un menor?",
        a: "Sí. Explicamos antes a los padres y acompañamos desde la preparación hasta la vida allí.",
      },
      {
        q: "No hablamos portugués",
        a: "No es un problema. El equipo local atiende en japonés y en portugués.",
      },
      {
        q: "Primera vez fuera, o poca experiencia",
        a: "Proponemos el club y el apoyo según el nivel y el objetivo de ahora.",
      },
      {
        q: "¿Puedo solo consultar?",
        a: "Claro. Escuchamos el objetivo y las dudas, y orientamos un plan que encaje.",
      },
    ],
  },
  about: {
    eyebrow: "ABOUT",
    title: "Qué es Para Sonho",
    lead: "Clubes colaboradores en Brasil y un equipo que habla japonés y portugués sostienen el desafío de cada jugador.",
    imageAlt: "Miembros de Para Sonho con gente de APAFUT, con recuerdos en la mano",
    points: [
      {
        title: "Red con clubes locales",
        body: "Usamos la relación con los clubes para ajustar entrenamiento y partidos a la edad y al objetivo.",
      },
      {
        title: "Equipo en japonés y portugués",
        body: "Del entrenamiento y la vida diaria a los trámites y la conversación con el club, bajamos la barrera del idioma.",
      },
    ],
  },
  strengths: {
    eyebrow: "STRENGTHS",
    title: "Cuatro apoyos para concentrarse en el desafío",
    lead: "Acompañamos a jugadores y familias desde Brasil y desde Japón.",
    items: [
      {
        id: "support",
        title: "Apoyo local las 24 horas",
        body: "El equipo local acompaña la vida, el entrenamiento y los imprevistos durante la estancia.",
        imageAlt: "Equipo y jugador hablando en el vestuario de APAFUT",
      },
      {
        id: "interpreting",
        title: "Interpretación en el entrenamiento y en el día a día",
        body: "Ayudamos en la conversación con el club y en lo cotidiano, en japonés y portugués.",
        imageAlt: "Kevin Matsunaga, quien da el apoyo local",
      },
      {
        id: "matches",
        title: "Oportunidad de partido real",
        body: "El entrenamiento no es el final. Coordinamos con los clubes para sumar experiencia de partido.",
        imageAlt: "Jugadores entrenando en el césped natural de APAFUT",
      },
      {
        id: "reports",
        title: "Avisos a la familia",
        body: "Compartimos cómo va la estancia, para que la familia pueda seguirla desde lejos.",
        imageAlt: "Una comida juntos durante la visita en Brasil",
      },
    ],
  },
  clubs: {
    eyebrow: "CLUBS",
    title: "Clubes colaboradores",
    lead: "El entrenamiento y los partidos se preparan con clubes colaboradores en Brasil.",
    detail: "Ver detalles",
    all: "Lista de clubes",
    scrollHint: "Deslice para ver el otro club",
    agesLabel: "Edades",
    facilitiesLabel: "Instalaciones",
    matchesLabel: "Partidos e intercambios",
    rainLabel: "Días de lluvia",
    items: [
      {
        slug: "apafut",
        name: "APAFUT",
        region: "Caxias do Sul",
        ages: "13 años o más",
        facilities: "Césped natural, sintético cubierto y cancha cubierta",
        matches: "Grêmio, Internacional, Juventude y otros",
        rain: "Si llueve, el entrenamiento sigue en la cancha cubierta",
        imageAlt: "Jugadores entrenando en la cancha cubierta de APAFUT",
      },
      {
        slug: "academia-paulo-miranda",
        name: "Academia Paulo Miranda",
        region: "Curitiba",
        ages: "De 10 a 17 años",
        facilities: "Césped natural, sintético y cancha cubierta",
        matches: "Clubes de Curitiba, Athletico Paranaense, Paraná y otros",
        rain: "Si llueve, el entrenamiento sigue en la cancha cubierta",
        imageAlt: "El campo de césped natural de Academia Paulo Miranda",
      },
    ],
  },
  programs: {
    eyebrow: "PROGRAMS",
    title: "Programas",
    lead: "De una estancia corta a una prueba profesional. El plan sigue el tiempo y el objetivo.",
    cta: "Consultar este",
    scrollHint: "Deslice hacia el lado para ver los otros programas",
    items: [
      {
        id: "short",
        period: "Unos 1 mes",
        title: "Corta",
        description: "Para quien quiere probar el entrenamiento en Brasil en unas vacaciones largas.",
        points: ["Entrenamiento en el club", "Apoyo diario", "Traslado del aeropuerto"],
        imageAlt: "Campo de césped artificial de Academia Paulo Miranda",
      },
      {
        id: "mid",
        period: "Unos 3 meses",
        title: "Media",
        description: "Para quien quiere subir de nivel con entrenamiento de partido.",
        points: ["Entrenamiento competitivo", "Apoyo de idioma", "Apoyo local"],
        imageAlt: "Cancha sintética cubierta de APAFUT",
      },
      {
        id: "long",
        period: "De unos 6 meses a 1 año",
        title: "Larga",
        description: "Para quien quiere competir fuera con apoyo local continuo.",
        points: ["Apoyo continuo", "Conversación de camino", "Encuentros regulares"],
        imageAlt: "Gimnasio de entrenamiento de APAFUT",
      },
      {
        id: "pro",
        period: "Desde 2 semanas",
        title: "Prueba profesional",
        description: "Apoyo a una prueba para quien apunta a un contrato profesional o a una categoría superior.",
        points: ["Elección del club", "Acompañar la prueba", "Apoyo en la conversación de contrato"],
        imageAlt: "Un jugador con el balón en un entrenamiento en Brasil",
      },
    ],
  },
  flow: {
    eyebrow: "Después del contacto",
    title: "Del primer mensaje al viaje",
    lead: "Cinco pasos, desde añadir LINE hasta el apoyo en Brasil.",
    steps: [
      { title: "Añadir LINE y recibir la guía", body: "Empieza con un registro sencillo en LINE. El PDF de presentación se puede abrir enseguida." },
      { title: "Cuestionario previo (unos 2 minutos)", body: "Edad, posición y fechas: se completan con unos toques en la ficha." },
      { title: "Reunión online gratuita y presupuesto individual", body: "Alineamos los deseos con el jugador y la familia, y proponemos el club y un plan individual." },
      { title: "Inscripción y preparación del viaje", body: "Acompañamos la inscripción, el vuelo, el seguro y el equipaje." },
      { title: "Viaje y apoyo en destino", body: "Recogida en el aeropuerto, alojamiento, entrenamiento en el club y contacto regular con la familia." },
    ],
    hearingCta: "Rellenar el cuestionario (unos 2 min)",
    hearingBadge: "Unos 2 min",
    quoteNote: "El importe se presupuesta de forma individual, según la época, la duración y el club de acogida.",
  },
  staff: {
    eyebrow: "STAFF",
    title: "Quién acompaña",
    lead: "El responsable, un asesor local y un coordinador de la estancia apoyan desde Japón y desde Brasil.",
    moreTitle: "Equipo",
    moreBody: "Las trayectorias completas están en la página del equipo.",
    members: [
      {
        id: "kevin",
        name: "Kevin Matsunaga",
        role: "Responsable",
        body: "Apoya la vida local, los trámites y la conversación con el club en japonés y portugués.",
        imageAlt: "Kevin Matsunaga, responsable",
      },
      {
        id: "wellington",
        name: "Wellington Monteiro",
        role: "Asesor especial",
        body: "Exjugador profesional y entrenador. Habla del juego, del camino y de la elección del club.",
        imageAlt: "Wellington Monteiro, asesor especial",
      },
      {
        id: "hiroki",
        name: "Hiroki Shimizu",
        role: "Coordinador de la estancia / apoyo en el fútbol",
        body: "Practicante del Santos FC sub-17, Lajeadense y C.E. União. Coordina un plan para cada jugador, a partir de su experiencia de juego en clubes de Brasil.",
        imageAlt: "Hiroki Shimizu, coordinador de la estancia",
      },
    ],
  },
  finalCta: {
    title: "El desafío en Brasil empieza aquí.",
    lead: "Consultar solo también está bien. Use LINE o el formulario breve de abajo.",
    imageAlt: "Un campo de césped natural en Curitiba, bajo un cielo despejado",
  },
};

export default landing;
