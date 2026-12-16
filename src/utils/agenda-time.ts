import type { AgendaEvent, AgendaLanguage } from "../data/agenda-schema";

export const bogotaZone = "America/Bogota";
const dayFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: bogotaZone, year: "numeric", month: "2-digit", day: "2-digit",
});

export function bogotaDay(date: string | Date) {
  const parts = dayFormatter.formatToParts(new Date(date));
  return ["year", "month", "day"].map((part) => parts.find(({ type }) => type === part)?.value).join("-");
}

export function agendaDateTime(event: Pick<AgendaEvent, "startDate" | "endDate" | "timezone">, lang: AgendaLanguage) {
  const options = { timeZone: event.timezone };
  const date = new Intl.DateTimeFormat(lang, { ...options, dateStyle: "full" });
  const time = new Intl.DateTimeFormat(lang, { ...options, hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const start = new Date(event.startDate);
  const end = new Date(event.endDate);
  const label = bogotaDay(start) === bogotaDay(end)
    ? date.format(start)
    : date.formatRange(start, end);
  return {
    date: label[0].toLocaleUpperCase(lang) + label.slice(1),
    hours: `${time.format(start)}–${time.format(end)} COT`,
  };
}

export function agendaLocation(event: AgendaEvent, lang: AgendaLanguage) {
  const { venue, address, city, room } = event.location;
  if (event.modality === "virtual") return lang === "es" ? "En línea" : "Online";
  if (event.venueStatus === "pending") {
    return [city, lang === "es" ? "Sede por confirmar" : "Venue to be announced"].filter(Boolean).join(" · ");
  }
  return [venue, room, address, city].filter(Boolean).join(", ");
}

export function canExportEvent(event: AgendaEvent) {
  return event.visibility === "public" && event.status !== "cancelled" && event.status !== "recess";
}

export function calendarTimestamp(value: string) {
  return new Date(value).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

export function agendaGoogleCalendar(event: AgendaEvent, lang: AgendaLanguage) {
  const url = new URL("https://calendar.google.com/calendar/render");
  url.search = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title[lang],
    details: event.description[lang],
    dates: [event.startDate, event.endDate].map(calendarTimestamp).join("/"),
    location: event.location.onlineUrl ?? agendaLocation(event, lang),
    ctz: event.timezone,
  }).toString();
  return url.href;
}
