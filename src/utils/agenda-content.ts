import { getCollection, type CollectionEntry } from "astro:content";
import { publicAgendaEvents, agendaEvents } from "../data/agenda";
import type { AgendaEvent } from "../data/agenda-schema";
import { bogotaDay } from "./agenda-time";

type LegacyData = CollectionEntry<"events">["data"];

function legacyDates(data: LegacyData) {
  const raw = data.googleCalendarLink && new URL(data.googleCalendarLink).searchParams.get("dates");
  const match = raw?.match(/^(\d{8}T\d{6}Z)\/(\d{8}T\d{6}Z)$/);
  if (match) {
    return match.slice(1).map((date) => date.replace(
      /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/,
      "$1-$2-$3T$4:$5:$6Z",
    ));
  }

  const parts = data.time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)\s*[-–]\s*(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!parts) return [];
  const localTime = (hours: string, minutes: string, period: string) =>
    `${String(Number(hours) % 12 + (period.toUpperCase() === "PM" ? 12 : 0)).padStart(2, "0")}:${minutes}:00-05:00`;
  const start = `${bogotaDay(data.date)}T${localTime(parts[1], parts[2], parts[3])}`;
  const end = `${bogotaDay(data.endDate ?? data.date)}T${localTime(parts[4], parts[5], parts[6])}`;
  return [start, end];
}

export async function getPublicAgenda() {
  const legacy = await getCollection("events");
  const groups = new Map<string, LegacyData[]>();
  const managed = new Set(agendaEvents.flatMap(({ id, slug }) => [id, slug]));
  for (const { data } of legacy) {
    if (managed.has(data.translationKey)) continue;
    const group = groups.get(data.translationKey) ?? [];
    group.push(data);
    groups.set(data.translationKey, group);
  }

  const archive: AgendaEvent[] = [];
  for (const [slug, data] of groups) {
    const en = data.find((event) => event.lang === "en") ?? data[0];
    const es = data.find((event) => event.lang === "es") ?? en;
    const [startDate, endDate] = legacyDates(en);
    if (!startDate || !endDate || !(Date.parse(endDate) > Date.parse(startDate))) continue;
    const isHpc = en.tags.some((tag) => /cuda|hpc|gpu/i.test(tag));
    archive.push({
      id: slug,
      slug,
      title: { en: en.title, es: es.title },
      description: { en: en.description, es: es.description },
      category: "research-seminar",
      researchArea: [isHpc ? "hpc-cuda" : "general-research"],
      startDate,
      endDate,
      timezone: "America/Bogota",
      location: { venue: en.building, room: en.room, city: en.location },
      venueStatus: en.eventType === "virtual" ? "not-applicable" : en.location || en.building ? "confirmed" : "pending",
      modality: en.eventType,
      speakers: [en.speaker],
      organizer: "SIMG",
      collaborators: [],
      coverImage: en.banner ?? en.thumbnail,
      featured: false,
      registrationStatus: "not-required",
      resources: (en.resources ?? []).map(({ name, url }) => ({
        label: { en: name, es: es.resources?.find((resource) => resource.url === url)?.name ?? name },
        url,
      })),
      status: en.status === "cancelled" ? "cancelled" : en.status === "completed" ? "completed" : "confirmed",
      visibility: "public",
    });
  }
  return [...publicAgendaEvents, ...archive].sort((a, b) => Date.parse(a.startDate) - Date.parse(b.startDate));
}
