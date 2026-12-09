import {
  calendarLocation,
  eventCopy,
  formatCalendarDate,
  hackathon,
} from "../../data/hackathon";

function escapeText(value: string) {
  return value.replace(/([\\;,])/g, "\\$1").replace(/\r?\n/g, "\\n");
}

function foldLine(line: string) {
  let folded = "";
  let width = 0;
  for (const character of line) {
    const bytes = Buffer.byteLength(character);
    if (width + bytes > 75) {
      folded += "\r\n ";
      width = 1;
    }
    folded += character;
    width += bytes;
  }
  return folded;
}

export function GET() {
  const body = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//SIMG//Sovereign AI Hackathon 2026//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:simg-${hackathon.slug}@unal.edu.co`,
    `DTSTAMP:${formatCalendarDate(new Date().toISOString())}`,
    `DTSTART:${formatCalendarDate(hackathon.startDate)}`,
    `DTEND:${formatCalendarDate(hackathon.endDate)}`,
    `SUMMARY:${escapeText(eventCopy.en.title)}`,
    `DESCRIPTION:${escapeText(eventCopy.en.subtitle)}`,
    `LOCATION:${escapeText(calendarLocation)}`,
    `URL:${hackathon.lumaUrl}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].map(foldLine).join("\r\n");

  return new Response(body, { headers: { "Content-Type": "text/calendar; charset=utf-8" } });
}
