import { backpropEvent } from "../../data/agenda";
import { renderAgendaCalendar } from "../../utils/agenda-ics";

export function GET() {
  return renderAgendaCalendar([backpropEvent], "en", backpropEvent.title.en);
}
