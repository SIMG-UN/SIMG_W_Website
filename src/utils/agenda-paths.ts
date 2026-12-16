import { siteOrigin } from "./backprop-links";
import type { AgendaEvent, AgendaLanguage } from "../data/agenda-schema";

export { siteOrigin };
export const agendaFeedPath = "/agenda.ics";

export function agendaEventPath(event: Pick<AgendaEvent, "id" | "slug">, lang: AgendaLanguage) {
  const section = event.id === "sovereign-ai-hackathon-2026" ? "events" : "agenda";
  return `/${lang}/${section}/${event.slug}`;
}

export function agendaIcsPath(event: Pick<AgendaEvent, "slug">) {
  return `/events/${event.slug}.ics`;
}
