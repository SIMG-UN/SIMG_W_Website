import { z } from "astro/zod";

const localized = z.object({ en: z.string().min(1), es: z.string().min(1) });
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const dateTime = z.string().datetime({ offset: true });
const day = z.string().date();
const clockTime = z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/);
const webUrl = z.string().url().refine((value) => /^https?:\/\//i.test(value), "Use an HTTP or HTTPS URL.");
const assetUrl = z.union([webUrl, z.string().regex(/^\/(?!\/)[\w./-]+$/)]);

export const categoryLabels = {
  "research-session": { es: "Sesión de investigación", en: "Research session" },
  "research-seminar": { es: "Seminario de investigación", en: "Research seminar" },
  workshop: { es: "Taller", en: "Workshop" },
  hackathon: { es: "Hackathon", en: "Hackathon" },
  "academic-visit": { es: "Visita académica", en: "Academic visit" },
  conference: { es: "Conferencia", en: "Conference" },
  "deep-tech": { es: "Ecosistema Deep Tech", en: "Deep Tech ecosystem" },
  networking: { es: "Encuentro y networking", en: "Networking" },
  institutional: { es: "Actividad institucional", en: "Institutional activity" },
  "internal-meeting": { es: "Reunión interna", en: "Internal meeting" },
} as const;

export const areaLabels = {
  nlp: { es: "NLP", en: "NLP" },
  "hpc-cuda": { es: "HPC y CUDA", en: "HPC and CUDA" },
  "neural-networks": { es: "Redes neuronales", en: "Neural networks" },
  "general-research": { es: "Investigación transversal", en: "General research" },
} as const;

export const eventStatusLabels = {
  confirmed: { es: "Confirmado", en: "Confirmed" },
  rescheduled: { es: "Reprogramado", en: "Rescheduled" },
  cancelled: { es: "Cancelado", en: "Cancelled" },
  recess: { es: "Receso o festivo", en: "Recess or holiday" },
  completed: { es: "Finalizado", en: "Completed" },
} as const;

export const registrationLabels = {
  open: { es: "Inscripción abierta", en: "Registration open" },
  pending: { es: "Inscripción por anunciar", en: "Registration to be announced" },
  closed: { es: "Inscripción cerrada", en: "Registration closed" },
  "not-required": { es: "Sin inscripción", en: "No registration required" },
} as const;

export const agendaEventSchema = z.object({
  id: slug,
  slug,
  title: localized,
  description: localized,
  topic: localized.optional(),
  category: z.nativeEnum(Object.fromEntries(Object.keys(categoryLabels).map((key) => [key, key])) as { [K in keyof typeof categoryLabels]: K }),
  researchArea: z.array(z.nativeEnum(Object.fromEntries(Object.keys(areaLabels).map((key) => [key, key])) as { [K in keyof typeof areaLabels]: K })),
  startDate: dateTime,
  endDate: dateTime,
  timezone: z.literal("America/Bogota"),
  location: z.object({
    venue: z.string().optional(),
    address: z.string().optional(),
    city: z.string().optional(),
    room: z.string().optional(),
    onlineUrl: webUrl.optional(),
  }).default({}),
  venueStatus: z.enum(["confirmed", "pending", "not-applicable"]),
  modality: z.enum(["in-person", "virtual", "hybrid"]),
  speakers: z.array(z.string()).default([]),
  organizer: z.string().min(1),
  collaborators: z.array(z.string()).default([]),
  coverImage: assetUrl.optional(),
  featured: z.boolean().default(false),
  registrationUrl: webUrl.optional(),
  registrationStatus: z.enum(["open", "pending", "closed", "not-required"]).default("not-required"),
  resources: z.array(z.object({ label: localized, url: webUrl })).default([]),
  recurringSchedule: z.object({ id: slug, originalDate: day }).optional(),
  status: z.enum(["confirmed", "rescheduled", "cancelled", "recess", "completed"]),
  visibility: z.enum(["public", "private", "unpublished"]).default("unpublished"),
  lastUpdated: dateTime.optional(),
}).superRefine((event, ctx) => {
  if (Date.parse(event.endDate) <= Date.parse(event.startDate)) {
    ctx.addIssue({ code: "custom", path: ["endDate"], message: "End must be after start." });
  }
  if (event.registrationStatus === "open" && !event.registrationUrl) {
    ctx.addIssue({ code: "custom", path: ["registrationUrl"], message: "Open registration needs a URL." });
  }
});

export const agendaSettingsSchema = z.object({
  fridayResearch: z.object({
    id: slug,
    weekday: z.literal(5),
    startTime: clockTime,
    endTime: clockTime,
    timezone: z.literal("America/Bogota"),
    title: localized,
  }).refine((schedule) => schedule.startTime < schedule.endTime, "The recurring schedule must end after it starts."),
  researchInterestFormUrl: z.union([z.literal(""), webUrl]),
});

export type AgendaEvent = z.infer<typeof agendaEventSchema>;
export type AgendaLanguage = keyof z.infer<typeof localized>;
