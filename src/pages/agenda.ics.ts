import { getPublicAgenda } from "../utils/agenda-content";
import { renderAgendaCalendar } from "../utils/agenda-ics";

export async function GET() {
  return renderAgendaCalendar(await getPublicAgenda(), "es");
}
