export const hackathon = {
  slug: "sovereign-ai-hackathon-2026",
  startDate: "2026-12-19T08:30:00-05:00",
  endDate: "2026-12-19T19:30:00-05:00",
  timezone: "America/Bogota",
  venue: "To be confirmed",
  registrationStatus: "pending",
  speakerStatus: "proposed",
  lumaUrl: "",
  competitorFormUrl: "",
  submissionFormUrl: "",
  competitionRepositoryUrl: "",
  introRepositoryUrl: "https://github.com/robert-gomez-ai/intro2deeplearning",
  whatsappCommunityUrl: "https://chat.whatsapp.com/CvJSJVapa6N9ifRIPX273v",
  supportWhatsApp: ["573116921808", "573212297169"],
  contacts: ["asanchezpo@unal.edu.co", "jrgomezp@unal.edu.co"],
} as const;

export const calendarUrl =
  "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Sovereign%20AI%20Hackathon%202026&dates=20261219T133000Z%2F20261220T003000Z&details=Build%2C%20adapt%20and%20evaluate%20AI%20models%20for%20Latin%20America.%20Preliminary%20venue%20to%20be%20confirmed.&location=Bogot%C3%A1%2C%20Colombia&ctz=America%2FBogota&sf=true&output=xml";

export const schedule = [
  ["08:30", "Registration", "Registro"],
  ["09:00", "Opening: Why Sovereign AI?", "Apertura: ¿Por qué IA soberana?"],
  ["09:20", "Foundation models and sovereign AI", "Modelos fundacionales e IA soberana"],
  ["09:50", "Benchmarking, linguistic diversity and cultural alignment", "Benchmarks, diversidad lingüística y alineación cultural"],
  ["10:20", "Artificial intelligence, music and copyright", "Inteligencia artificial, música y derechos de autor"],
  ["10:50", "Building AI around sensitive health data", "Construir IA con datos sensibles de salud"],
  ["11:20", "Technical briefing and challenge presentation", "Briefing técnico y presentación de retos"],
  ["12:00", "Lunch and team formation", "Almuerzo y formación de equipos"],
  ["13:00", "Model development and experimentation", "Desarrollo y experimentación de modelos"],
  ["17:00", "Evaluation and benchmarking", "Evaluación y benchmarking"],
  ["17:45", "Technical presentations", "Presentaciones técnicas"],
  ["19:00", "Results and closing", "Resultados y cierre"],
] as const;

export const verticals = [
  { key: "health", title: "Health AI", collaborator: "AIMedic", description: "Domain-specific models, privacy, safety and evaluation for health contexts." },
  { key: "music", title: "Music & Creative AI", collaborator: "Jikanle", description: "Audio and language models, creative datasets, copyright and authorship." },
  { key: "alignment", title: "LATAM Model Alignment", collaborator: "SIMG", description: "Spanish-language benchmarks, cultural context and responsible evaluation." },
] as const;

export const hasLink = (value: string) => value.length > 0;
