import { backpropEvent } from "./agenda";
import { agendaDateTime, agendaGoogleCalendar, agendaLocation } from "../utils/agenda-time";
import { siteOrigin } from "../utils/backprop-links";

export type HackathonLanguage = "en" | "es";

export const hackathon = {
  slug: backpropEvent.slug,
  startDate: backpropEvent.startDate,
  endDate: backpropEvent.endDate,
  timezone: backpropEvent.timezone,
  city: backpropEvent.location.city ?? "",
  lumaUrl: backpropEvent.registrationUrl ?? "",
  lumaEmbedUrl: "https://luma.com/embed/event/evt-vzyHh3KGlUR0wrT/simple",
  showRegistrationEmbed: false,
  lumaArtworkOutOfSync: true,
  competitorFormUrl: "",
  submissionFormUrl: "",
  competitionRepositoryUrl: "",
  introRepositoryUrl: backpropEvent.resources[0].url,
  whatsappCommunityUrl: "https://chat.whatsapp.com/CvJSJVapa6N9ifRIPX273v",
  supportWhatsApp: ["573116921808", "573212297169"],
  contacts: ["asanchezpo@unal.edu.co", "jrgomezp@unal.edu.co"],
};

export const eventTitle = backpropEvent.title.en;
export const eventCopy = {
  es: {
    subtitle: "Construye, adapta y evalúa modelos para Latinoamérica.",
    description: backpropEvent.description.es,
  },
  en: {
    subtitle: "Build, adapt and evaluate models for Latin America.",
    description: backpropEvent.description.en,
  },
};

export const calendarPath = `/events/${hackathon.slug}.ics`;

export function getEventPath(lang: HackathonLanguage) {
  return `/${lang}/events/${hackathon.slug}`;
}

export function getPublicEventUrl(lang: HackathonLanguage) {
  return new URL(getEventPath(lang), siteOrigin).href;
}

export function getCalendarUrl(lang: HackathonLanguage) {
  return agendaGoogleCalendar(backpropEvent, lang);
}

export function getEventDate(lang: HackathonLanguage) {
  return agendaDateTime(backpropEvent, lang);
}

export function getEventLocation(lang: HackathonLanguage) {
  return agendaLocation(backpropEvent, lang);
}

type ProgramSlot = {
  start: string;
  end: string;
  en: string;
  es: string;
  lead?: { en: string; es: string };
};

export const schedule: ProgramSlot[] = [
  { start: "10:00", end: "10:15", es: "Registro y llegada", en: "Check-in and arrival" },
  { start: "10:15", end: "10:25", es: "Apertura y visión del ecosistema Deep Tech", en: "Opening and vision for the Deep Tech ecosystem", lead: { es: "Alejandro / Robert", en: "Alejandro / Robert" } },
  { start: "10:25", end: "10:50", es: "Modelos fundacionales y soberanía tecnológica", en: "Foundation models and technological sovereignty", lead: { es: "Robert", en: "Robert" } },
  { start: "10:50", end: "11:15", es: "Alineación y evaluación de modelos", en: "Model alignment and evaluation", lead: { es: "Ponente especializado", en: "Specialist speaker" } },
  { start: "11:15", end: "11:35", es: "IA, música y propiedad intelectual", en: "AI, music and intellectual property", lead: { es: "Alejandro", en: "Alejandro" } },
  { start: "11:35", end: "11:55", es: "IA aplicada a salud", en: "AI for healthcare", lead: { es: "Ponente / AIMedic", en: "Speaker / AIMedic" } },
  { start: "11:55", end: "12:10", es: "Presentación de los retos y modelos", en: "Challenge and model briefing", lead: { es: "SIMG", en: "SIMG" } },
  { start: "12:10", end: "13:00", es: "Almuerzo y formación de equipos", en: "Lunch and team formation" },
  { start: "13:00", end: "16:00", es: "Desarrollo y experimentación", en: "Development and experimentation" },
  { start: "16:00", end: "17:00", es: "Evaluación y preparación de demos", en: "Evaluation and demo preparation" },
  { start: "17:00", end: "17:50", es: "Demos y presentaciones técnicas", en: "Demos and technical presentations" },
  { start: "17:50", end: "18:00", es: "Cierre, resultados y oportunidades de continuidad", en: "Closing, results and follow-up opportunities", lead: { es: "Alejandro / Robert", en: "Alejandro / Robert" } },
];

export const verticals = [
  {
    title: "Health AI",
    doc: "health-ai",
    en: "Domain-specific models, privacy, safety and evaluation for health contexts.",
    es: "Modelos especializados, privacidad, seguridad y evaluación en contextos de salud.",
  },
  {
    title: "Music & Creative AI",
    doc: "audio-models",
    en: "Audio and language models, creative datasets, copyright and authorship.",
    es: "Modelos de audio y lenguaje, datos creativos, derechos de autor y atribución.",
  },
  {
    title: "LATAM Model Alignment",
    doc: "cultural-alignment",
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
