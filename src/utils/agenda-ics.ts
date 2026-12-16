import type { AgendaEvent, AgendaLanguage } from "../data/agenda-schema";
import { agendaEventPath, siteOrigin } from "./agenda-paths";
import { agendaLocation, calendarTimestamp, canExportEvent } from "./agenda-time";

function escapeText(value: string) {
  return value.replace(/([\\;,])/g, "\\$1").replace(/\r?\n/g, "\\n");
}

function foldLine(line: string) {
  let result = "";
  let width = 0;
  for (const character of line) {
    const size = Buffer.byteLength(character);
    if (width + size > 75) {
      result += "\r\n ";
      width = 1;
    }
    result += character;
    width += size;
  }
  return result;
}

export function renderAgendaCalendar(events: AgendaEvent[], lang: AgendaLanguage, name = "SIMG Agenda") {
  const stamp = calendarTimestamp(new Date().toISOString());
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//SIMG//Research Agenda//EN",
    "CALSCALE:GREGORIAN", `X-WR-CALNAME:${escapeText(name)}`, "X-WR-TIMEZONE:America/Bogota",
  ];
  for (const event of events.filter(canExportEvent)) {
    lines.push(
      "BEGIN:VEVENT",
      `UID:simg-${event.id}@unal.edu.co`,
      `DTSTAMP:${event.lastUpdated ? calendarTimestamp(event.lastUpdated) : stamp}`,
      `DTSTART:${calendarTimestamp(event.startDate)}`,
      `DTEND:${calendarTimestamp(event.endDate)}`,
      `SUMMARY:${escapeText(event.title[lang])}`,
      `DESCRIPTION:${escapeText(event.description[lang])}`,
      `LOCATION:${escapeText(event.location.onlineUrl ?? agendaLocation(event, lang))}`,
      `URL:${new URL(agendaEventPath(event, lang), siteOrigin).href}`,
      "STATUS:CONFIRMED",
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR", "");
  return new Response(lines.map(foldLine).join("\r\n"), {
    headers: { "Content-Type": "text/calendar; charset=utf-8" },
  });
}
