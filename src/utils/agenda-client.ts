import { bogotaDay } from "./agenda-time";

type View = "upcoming" | "calendar" | "featured";
type Scope = "upcoming" | "past" | "all";

const monthAt = (key: string) => new Date(`${key.slice(0, 7)}-01T12:00:00Z`);
const utcKey = (date: Date) => date.toISOString().slice(0, 10);
const isDayKey = (key: string | null): key is string => {
  if (!key || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return false;
  const date = new Date(`${key}T12:00:00Z`);
  return Number.isFinite(date.valueOf()) && utcKey(date) === key;
};

export function initializeAgenda(root: HTMLElement) {
  const find = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const all = <T extends HTMLElement = HTMLElement>(selector: string) => [...root.querySelectorAll<T>(selector)];
  const copy = JSON.parse(root.dataset.copy ?? "{}") as {
    agenda: string; past: string; all: string; defaultSlot: string; moved: string; eventCount: [string, string];
  };
  const friday = JSON.parse(root.dataset.friday ?? "{}") as { weekday: number; startTime: string; endTime: string };
  const overrides = new Set<string>(JSON.parse(root.dataset.overrides ?? "[]"));
  const lang = root.dataset.lang ?? "en";
  const dateLabel = new Intl.DateTimeFormat(lang, { dateStyle: "full", timeZone: "UTC" });
  const monthLabel = new Intl.DateTimeFormat(lang, { month: "long", year: "numeric", timeZone: "UTC" });
  const list = find("[data-agenda-list]");
  const grid = find("[data-agenda-grid]");
  const dayEvents = find("[data-agenda-day-events]");
  const area = find<HTMLSelectElement>("[data-agenda-area]");
  const category = find<HTMLSelectElement>("[data-agenda-category]");
  const scope = find<HTMLSelectElement>("[data-agenda-scope]");
  const entries = all("[data-agenda-entry]").map((element) => ({
    element,
    id: element.dataset.id,
    start: Date.parse(element.dataset.start!),
    end: Date.parse(element.dataset.end!),
    status: element.dataset.status,
    day: element.dataset.day!,
    through: element.dataset.through!,
    original: element.dataset.original,
    category: element.dataset.category,
    areas: element.dataset.areas?.split(" ") ?? [],
    title: element.dataset.title ?? "",
    detailUrl: element.querySelector("h3 a")?.getAttribute("href") ?? "",
  }));
  const viewButtons = all<HTMLButtonElement>("[data-agenda-view]");
  const params = new URLSearchParams(location.search);
  const initialView = params.get("view");
  let view: View = initialView === "calendar" || initialView === "featured" ? initialView : "upcoming";
  const requestedDay = params.get("date");
  const today = bogotaDay(new Date());
  let selected = isDayKey(requestedDay) ? requestedDay : today;
  let month = monthAt(selected);
  let explicitScope = false;
  scope.value = view === "calendar" ? "all" : "upcoming";

  function filteredEntries() {
    const now = Date.now();
    return entries.filter((entry) => {
      const past = entry.end <= now || entry.status === "completed";
      return (!area.value || entry.areas.includes(area.value))
        && (!category.value || entry.category === category.value)
        && (scope.value === "all" || (scope.value === "past" ? past : !past));
    });
  }

  function isUsualSlot(key: string) {
    return key >= today && scope.value !== "past" && !area.value
      && (!category.value || category.value === "research-session")
      && !overrides.has(key) && new Date(`${key}T12:00:00Z`).getUTCDay() === friday.weekday;
  }

  function renderCalendar(filtered: typeof entries) {
    const inDay = (key: string) => filtered.filter((entry) => entry.day <= key && entry.through >= key);
    const movedFrom = (key: string) => filtered.filter((entry) =>
      entry.status === "rescheduled" && entry.original === key && entry.day !== key);
    const year = month.getUTCFullYear();
    const monthIndex = month.getUTCMonth();
    const days = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
    const padding = (month.getUTCDay() + 6) % 7;
    const fragment = document.createDocumentFragment();
    find("[data-agenda-month]").textContent = monthLabel.format(month);

    for (let index = 0; index < padding; index++) {
      const spacer = document.createElement("span");
      spacer.setAttribute("aria-hidden", "true");
      fragment.append(spacer);
    }
    for (let day = 1; day <= days; day++) {
      const date = new Date(Date.UTC(year, monthIndex, day, 12));
      const key = utcKey(date);
      const count = inDay(key).length + movedFrom(key).length;
      const usual = isUsualSlot(key);
      const button = document.createElement("button");
      const mark = document.createElement("small");
      button.type = "button";
      button.dataset.date = key;
      button.textContent = String(day);
      button.classList.toggle("has-event", count > 0);
      button.classList.toggle("usual-slot", usual);
      button.setAttribute("aria-pressed", String(key === selected));
      if (key === today) button.setAttribute("aria-current", "date");
      const note = count ? `${count} ${copy.eventCount[count === 1 ? 0 : 1]}` : usual ? copy.defaultSlot : "";
      button.setAttribute("aria-label", [dateLabel.format(date), note].filter(Boolean).join(" · "));
      mark.textContent = count ? String(count) : usual ? "·" : "";
      mark.setAttribute("aria-hidden", "true");
      button.append(mark);
      fragment.append(button);
    }
    grid.replaceChildren(fragment);

    const matching = inDay(selected);
    const moved = movedFrom(selected);
    find("[data-agenda-day-heading]").textContent = dateLabel.format(new Date(`${selected}T12:00:00Z`));
    dayEvents.replaceChildren();
    for (const entry of matching) {
      const clone = entry.element.cloneNode(true) as HTMLElement;
      clone.hidden = false;
      dayEvents.append(clone);
    }
    for (const entry of moved) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      item.className = "calendar-notice";
      item.append(`${copy.moved} · `);
      link.href = entry.detailUrl;
      link.textContent = entry.title;
      item.append(link);
      dayEvents.append(item);
    }
    if (isUsualSlot(selected)) {
      const item = document.createElement("li");
      item.className = "calendar-notice";
      item.textContent = `${friday.startTime}–${friday.endTime} COT · ${copy.defaultSlot}`;
      dayEvents.append(item);
    }
    find("[data-agenda-day-empty]").hidden = dayEvents.childElementCount > 0;
  }

  function render() {
    const filtered = filteredEntries();
    const visible = new Set(filtered.map(({ id }) => id));
    for (const button of viewButtons) button.setAttribute("aria-pressed", String(button.dataset.agendaView === view));
    for (const panel of all("[data-agenda-panel]")) panel.hidden = panel.dataset.agendaPanel !== view;
    for (const entry of entries) entry.element.hidden = !visible.has(entry.id);
    const direction = scope.value === "past" ? -1 : 1;
    for (const entry of [...entries].sort((a, b) => direction * (a.start - b.start))) list.append(entry.element);
    const listTitle = scope.value === "all" ? copy.all : scope.value === "past" ? copy.past : copy.agenda;
    find("[data-agenda-list-title]").textContent = listTitle;
    find('[data-agenda-empty="upcoming"]').hidden = filtered.length > 0;
    const featured = all("[data-agenda-featured]");
    for (const element of featured) element.hidden = !visible.has(element.dataset.agendaFeatured);
    find('[data-agenda-empty="featured"]').hidden = featured.some((element) => !element.hidden);
    if (view === "calendar") renderCalendar(filtered);
  }

  function rememberView() {
    const url = new URL(location.href);
    if (view === "upcoming") url.searchParams.delete("view");
    else url.searchParams.set("view", view);
    if (view === "calendar") url.searchParams.set("date", selected);
    else url.searchParams.delete("date");
    history.replaceState(history.state, "", url);
  }

  function selectDay(key: string, focus = false) {
    selected = key;
    month = monthAt(key);
    renderCalendar(filteredEntries());
    rememberView();
    if (focus) grid.querySelector<HTMLButtonElement>(`[data-date="${selected}"]`)?.focus();
  }

  for (const button of viewButtons) {
    button.addEventListener("click", () => {
      view = button.dataset.agendaView as View;
      if (!explicitScope) scope.value = view === "calendar" ? "all" : "upcoming";
      render();
      rememberView();
    });
  }
  for (const control of [area, category]) control.addEventListener("change", render);
  scope.addEventListener("change", () => { explicitScope = true; render(); });
  function shiftMonth(offset: number) {
    selectDay(utcKey(new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + offset, 1, 12))));
  }
  find("[data-agenda-prev]").addEventListener("click", () => shiftMonth(-1));
  find("[data-agenda-next]").addEventListener("click", () => shiftMonth(1));
  find("[data-agenda-today]").addEventListener("click", () => selectDay(bogotaDay(new Date())));
  grid.addEventListener("click", (event) => {
    const key = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-date]")?.dataset.date;
    if (key) selectDay(key, true);
  });
  grid.addEventListener("keydown", (event) => {
    const key = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-date]")?.dataset.date;
    const offset = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[event.key];
    if (!key || !offset) return;
    event.preventDefault();
    const date = new Date(`${key}T12:00:00Z`);
    date.setUTCDate(date.getUTCDate() + offset);
    selectDay(utcKey(date), true);
  });
  for (const element of all("[data-agenda-controls]")) element.hidden = false;
  render();
}
