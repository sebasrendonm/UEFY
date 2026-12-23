import { DateSelector } from "./DateSelector";
import { EventCard } from "./EventCard";
import { FilterChips } from "./FilterChips";
import { NoRecords } from "./NoRecords";
import { SimulatedTag } from "./SimulatedTag";
import { EVENTS } from "@/lib/data";
import { hasNoRecords } from "@/lib/date";
import type { Filter } from "@/lib/types";

export function HistoryView({ date, filter, onDate, onFilter }:
  { date: string; filter: Filter; onDate: (d: string) => void; onFilter: (f: Filter) => void }) {
  const day = EVENTS.filter((e) => e.at.startsWith(date));
  const shown = filter === "all" ? day : day.filter((e) => e.type === filter);

  return (
    <div className="space-y-4">
      <DateSelector date={date} onChange={onDate} />
      <FilterChips value={filter} onChange={onFilter} events={day} />
      {hasNoRecords(date) ? <NoRecords key={date} />
        : shown.length === 0
        ? <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm text-slate-500"><p>No hay eventos de este tipo en este día.</p><SimulatedTag /></div>
        : <ul className="space-y-3">{shown.map((e) => <EventCard key={e.id} event={e} />)}</ul>}
    </div>
  );
}
