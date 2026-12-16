import type { APIRoute, GetStaticPaths } from "astro";
import type { AgendaEvent } from "../../data/agenda-schema";
import { getPublicAgenda } from "../../utils/agenda-content";
import { renderAgendaCalendar } from "../../utils/agenda-ics";
import { canExportEvent } from "../../utils/agenda-time";

export const getStaticPaths = (async () =>
  (await getPublicAgenda()).filter(canExportEvent)
    .map((event) => ({ params: { event: event.slug }, props: { event } }))) satisfies GetStaticPaths;

export const GET: APIRoute<{ event: AgendaEvent }> = ({ props }) => {
  const { event } = props;
  const lang = event.id === "sovereign-ai-hackathon-2026" ? "en" : "es";
  return renderAgendaCalendar([event], lang, event.title[lang]);
};
