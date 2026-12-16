import settings from "./agenda-settings.json";
import { agendaEventSchema, agendaSettingsSchema, type AgendaEvent } from "./agenda-schema";

export const agendaSettings = agendaSettingsSchema.parse(settings);
const entries = import.meta.glob("./agenda/events/*.json", { eager: true, import: "default" });
export const agendaEvents = Object.entries(entries).map(([path, value]) => {
  const validated = agendaEventSchema.safeParse(value);
  if (!validated.success) throw new Error(`Invalid agenda entry ${path}: ${validated.error.message}`);
  return validated.data;
});

const ids = new Set<string>();
const slugs = new Set<string>();
const occurrenceDates = new Set<string>();
for (const event of agendaEvents) {
  if (ids.has(event.id) || slugs.has(event.slug)) throw new Error(`Duplicate agenda event: ${event.slug}`);
  ids.add(event.id);
  slugs.add(event.slug);
  if (event.recurringSchedule) {
    const { id, originalDate } = event.recurringSchedule;
    if (id !== agendaSettings.fridayResearch.id || new Date(`${originalDate}T12:00:00Z`).getUTCDay() !== 5) {
      throw new Error(`Invalid Friday occurrence on ${event.slug}`);
    }
    if (occurrenceDates.has(originalDate)) throw new Error(`Duplicate Friday occurrence on ${originalDate}`);
    occurrenceDates.add(originalDate);
  }
}

export const publicAgendaEvents = agendaEvents.filter((event) => event.visibility === "public");
export const fridayOverrides = publicAgendaEvents.flatMap(({ recurringSchedule }) =>
  recurringSchedule ? [recurringSchedule.originalDate] : [],
);

const backprop = agendaEvents.find(({ id }) => id === "sovereign-ai-hackathon-2026");
if (!backprop) throw new Error("BACKPROP requires an agenda record.");
export const backpropEvent: AgendaEvent = backprop;
