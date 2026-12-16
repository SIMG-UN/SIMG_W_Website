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
    subtitle: "La hackatón que reúne a quienes realmente crean AI. Aquí se entrena.",
    description: backpropEvent.description.es,
  },
  en: {
    subtitle: "The hackathon for people who actually build AI. Here, we train.",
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
  { start: "09:00", end: "09:15", es: "Registro y llegada", en: "Check-in and arrival" },
  { start: "09:15", end: "09:25", es: "Apertura y visión del ecosistema Deep Tech", en: "Opening and vision for the Deep Tech ecosystem", lead: { es: "Alejandro / Robert", en: "Alejandro / Robert" } },
  { start: "09:25", end: "09:50", es: "Modelos fundacionales y soberanía tecnológica", en: "Foundation models and technological sovereignty", lead: { es: "Robert", en: "Robert" } },
  { start: "09:50", end: "10:15", es: "Alineación y evaluación de modelos", en: "Model alignment and evaluation", lead: { es: "Ponente especializado", en: "Specialist speaker" } },
  { start: "10:15", end: "10:35", es: "IA, música y propiedad intelectual", en: "AI, music and intellectual property", lead: { es: "Alejandro", en: "Alejandro" } },
  { start: "10:35", end: "10:55", es: "IA aplicada a salud", en: "AI for healthcare", lead: { es: "Ponente / AIMedic", en: "Speaker / AIMedic" } },
  { start: "10:55", end: "11:10", es: "Presentación de los retos y modelos", en: "Challenge and model briefing", lead: { es: "SIMG", en: "SIMG" } },
  { start: "11:10", end: "12:00", es: "Almuerzo y formación de equipos", en: "Lunch and team formation" },
  { start: "12:00", end: "15:00", es: "Desarrollo y experimentación", en: "Development and experimentation" },
  { start: "15:00", end: "16:00", es: "Evaluación y preparación de demos", en: "Evaluation and demo preparation" },
  { start: "16:00", end: "16:50", es: "Demos y presentaciones técnicas", en: "Demos and technical presentations" },
  { start: "16:50", end: "17:00", es: "Cierre, resultados y oportunidades de continuidad", en: "Closing, results and follow-up opportunities", lead: { es: "Alejandro / Robert", en: "Alejandro / Robert" } },
];

type Localized = { es: string; en: string };
type Challenge = {
  id: "good" | "bad" | "science";
  title: string;
  nickname: Localized;
  tagline: Localized;
  ideas: { title: Localized; description: Localized }[];
};

export const challenges: Challenge[] = [
  {
    id: "good",
    title: "AI for Good",
    nickname: { es: "El bueno", en: "The good" },
    tagline: { es: "IA que le sirva a alguien.", en: "AI that actually helps someone." },
    ideas: [
      {
        title: { es: "Enfermedades en cultivos", en: "Crop disease detection" },
        description: {
          es: "Fine-tuning de una CNN pequeña (MobileNet o ResNet) con PlantVillage para reconocer enfermedades en hojas desde el celular.",
          en: "Fine-tune a small CNN (MobileNet or ResNet) on PlantVillage to recognize leaf diseases from a phone.",
        },
      },
      {
        title: { es: "Lengua de señas", en: "Sign language" },
        description: {
          es: "Graben su propio dataset de señas durante el evento, saquen los keypoints y entrenen un clasificador.",
          en: "Record your own sign dataset during the event, extract keypoints and train a classifier.",
        },
      },
      {
        title: { es: "Reportes de emergencia", en: "Emergency reports" },
        description: {
          es: "Un clasificador de texto en español que ordene reportes de emergencia según qué tan urgentes son.",
          en: "A Spanish text classifier that ranks emergency reports by urgency.",
        },
      },
    ],
  },
  {
    id: "bad",
    title: "AI for Bad",
    nickname: { es: "El malo", en: "The bad" },
    tagline: { es: "Romper modelos para ver cómo fallan.", en: "Break models to see how they fail." },
    ideas: [
      {
        title: { es: "Ataques adversariales", en: "Adversarial attacks" },
        description: {
          es: "Entrenen un clasificador de imágenes y después engáñenlo con FGSM o PGD. Midan cuánto baja la precisión.",
          en: "Train an image classifier, then fool it with FGSM or PGD. Measure how much accuracy drops.",
        },
      },
      {
        title: { es: "Backdoors", en: "Backdoors" },
        description: {
          es: "Metan un trigger escondido en los datos de entrenamiento y muestren que el modelo le obedece a quien lo conoce.",
          en: "Hide a trigger in the training data and show that the model obeys whoever knows it.",
        },
      },
      {
        title: { es: "Inferencia de membresía", en: "Membership inference" },
        description: {
          es: "Muestren que se puede saber si un dato estuvo o no en el entrenamiento de un modelo.",
          en: "Show that you can tell whether a sample was part of a model's training set.",
        },
      },
    ],
  },
  {
    id: "science",
    title: "AI for Science",
    nickname: { es: "El científico", en: "The scientist" },
    tagline: { es: "Si su carrera tiene datos, aquí cabe.", en: "If your field has data, it fits here." },
    ideas: [
      {
        title: { es: "Redes informadas por física", en: "Physics-informed networks" },
        description: {
          es: "Una PINN que resuelva un péndulo, la ecuación de calor o alguna EDO que hayan visto en clase.",
          en: "A PINN that solves a pendulum, the heat equation or an ODE you have seen in class.",
        },
      },
      {
        title: { es: "Propiedades de moléculas", en: "Molecular properties" },
        description: {
          es: "Una GNN entrenada con QM9 que prediga propiedades de una molécula a partir de su estructura.",
          en: "A GNN trained on QM9 that predicts a molecule's properties from its structure.",
        },
      },
      {
        title: { es: "Galaxias, aves o EEG", en: "Galaxies, birds or EEG" },
        description: {
          es: "Un clasificador entrenado con datos abiertos: Galaxy Zoo, grabaciones de cantos de aves o señales EEG.",
          en: "A classifier trained on open data: Galaxy Zoo, bird song recordings or EEG signals.",
        },
      },
    ],
  },
];

export const trainingRule = {
  counts: {
    es: "Entrenar desde cero o hacer fine-tuning (completo, LoRA o adapters), con su propio loop de entrenamiento, loss y validación.",
    en: "Training from scratch or fine-tuning (full, LoRA or adapters), with your own training loop, loss and validation.",
  },
  doesNotCount: {
    es: "Usar un modelo solo con prompts, llamar una API o armar un wrapper sin entrenar ningún peso.",
    en: "Only prompting a model, calling an API or building a wrapper without training any weights.",
  },
};

export const deliverables: Localized[] = [
  { es: "El repositorio, con instrucciones para reproducir el entrenamiento.", en: "The repository, with instructions to reproduce the training." },
  { es: "Curvas de loss y validación, y la métrica final.", en: "Loss and validation curves, plus the final metric." },
  { es: "Los pesos del modelo y una demo de 3 minutos.", en: "The model weights and a 3-minute demo." },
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
