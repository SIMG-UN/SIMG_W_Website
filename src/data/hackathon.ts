export type HackathonLanguage = "en" | "es";

export const hackathon = {
  slug: "sovereign-ai-hackathon-2026",
  startDate: "2026-12-19T10:00:00-05:00",
  endDate: "2026-12-19T18:00:00-05:00",
  timezone: "America/Bogota",
  venue: "Centro de Innovación Bogotá",
  address: "Cra. 37 #24-24, Bogotá, Colombia",
  registrationStatus: "open",
  speakerStatus: "proposed",
  lumaUrl: "https://luma.com/lzhekof4",
  lumaEmbedUrl: "https://luma.com/embed/event/evt-vzyHh3KGlUR0wrT/simple",
  competitorFormUrl: "",
  submissionFormUrl: "",
  competitionRepositoryUrl: "",
  introRepositoryUrl: "https://github.com/robert-gomez-ai/intro2deeplearning",
  whatsappCommunityUrl: "https://chat.whatsapp.com/CvJSJVapa6N9ifRIPX273v",
  supportWhatsApp: ["573116921808", "573212297169"],
  contacts: ["asanchezpo@unal.edu.co", "jrgomezp@unal.edu.co"],
};

export const eventCopy = {
  es: {
    title: "Hackathon de IA Soberana 2026",
    subtitle: "Construye, adapta y evalúa modelos para Latinoamérica.",
    description: "Una jornada de conferencias técnicas, experimentación y competencia de modelos organizada por SIMG, Universidad Nacional de Colombia.",
  },
  en: {
    title: "Sovereign AI Hackathon 2026",
    subtitle: "Build, adapt and evaluate models for Latin America.",
    description: "A day of technical talks, experimentation and model competition organized by SIMG at Universidad Nacional de Colombia.",
  },
};

export const calendarPath = `/events/${hackathon.slug}.ics`;
export const calendarLocation = `${hackathon.venue}, ${hackathon.address}`;

export function formatCalendarDate(date: string) {
  return new Date(date).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

export function getCalendarUrl(lang: HackathonLanguage) {
  const query = new URLSearchParams({
    action: "TEMPLATE",
    text: eventCopy[lang].title,
    dates: [hackathon.startDate, hackathon.endDate].map(formatCalendarDate).join("/"),
    details: eventCopy[lang].subtitle,
    location: calendarLocation,
    ctz: hackathon.timezone,
  });
  return `https://calendar.google.com/calendar/render?${query}`;
}

export function getEventDate(lang: HackathonLanguage) {
  const locale = lang === "es" ? "es-CO" : "en-US";
  const start = new Date(hackathon.startDate);
  const end = new Date(hackathon.endDate);
  const date = new Intl.DateTimeFormat(locale, {
    dateStyle: "full",
    timeZone: hackathon.timezone,
  }).format(start);
  const hours = new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: hackathon.timezone,
  }).formatRange(start, end);
  return { date: date[0].toLocaleUpperCase(locale) + date.slice(1), hours };
}

export const schedule = [
  { en: "Registration", es: "Registro" },
  { en: "Opening: Why Sovereign AI?", es: "Apertura: ¿Por qué IA soberana?" },
  { en: "Foundation models and sovereign AI", es: "Modelos fundacionales e IA soberana" },
  { en: "Benchmarking, linguistic diversity and cultural alignment", es: "Benchmarks, diversidad lingüística y alineación cultural" },
  { en: "Artificial intelligence, music and copyright", es: "Inteligencia artificial, música y derechos de autor" },
  { en: "Building AI around sensitive health data", es: "Construir IA con datos sensibles de salud" },
  { en: "Technical briefing and challenge presentation", es: "Briefing técnico y presentación de retos" },
  { en: "Lunch and team formation", es: "Almuerzo y formación de equipos" },
  { en: "Model development and experimentation", es: "Desarrollo y experimentación de modelos" },
  { en: "Evaluation and benchmarking", es: "Evaluación y benchmarking" },
  { en: "Technical presentations", es: "Presentaciones técnicas" },
  { en: "Results and closing", es: "Resultados y cierre" },
] as const;

export const verticals = [
  {
    title: "Health AI",
    en: "Domain-specific models, privacy, safety and evaluation for health contexts.",
    es: "Modelos especializados, privacidad, seguridad y evaluación en contextos de salud.",
  },
  {
    title: "Music & Creative AI",
    en: "Audio and language models, creative datasets, copyright and authorship.",
    es: "Modelos de audio y lenguaje, datos creativos, derechos de autor y atribución.",
  },
  {
    title: "LATAM Model Alignment",
    en: "Spanish-language benchmarks, cultural context and responsible evaluation.",
    es: "Benchmarks en español, contexto cultural y evaluación responsable.",
  },
] as const;

export const communityGroups = [
  {
    title: { es: "Organiza", en: "Organizer" },
    members: [{
      name: "SIMG",
      logo: "/images/website/SIMG_LOGO.jpg",
      role: { es: "Universidad Nacional de Colombia", en: "Universidad Nacional de Colombia" },
    }],
  },
  {
    title: { es: "Comunidad invitada", en: "Guest community" },
    members: [{
      name: "Claude Code Community",
      logo: "claude-code-community.png",
      role: { es: "Participación de la comunidad", en: "Community participation" },
    }],
  },
  {
    title: { es: "Colaboración temática", en: "Track support" },
    members: [
      {
        name: "AIMedic",
        logo: "aimedic.png",
        role: { es: "Apoyo en charlas de IA en salud", en: "Support for talks on AI in health" },
      },
      {
        name: "Jikanle",
        logo: "jikanle.png",
        role: { es: "Apoyo en música e IA creativa", en: "Support for music and creative AI" },
      },
    ],
  },
] as const;
