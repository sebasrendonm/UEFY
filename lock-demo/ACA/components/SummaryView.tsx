import { FILTERS } from "./FilterChips";
import { EVENTS } from "@/lib/data";

export function SummaryView() {
  return (
    <div className="rounded-2xl bg-[#11151d] p-4">
      <p className="text-3xl font-bold">{EVENTS.length}</p>
      <p className="mb-4 text-xs text-slate-400">eventos sintéticos del 5 al 16 de diciembre de 2026</p>
      <ul className="space-y-3">
        {FILTERS.filter((f) => f.id !== "all").map(({ id, label }) => {
          const n = EVENTS.filter((e) => e.type === id).length;
          return (
            <li key={id} className="text-xs">
              <div className="mb-1 flex justify-between"><span>{label}</span><span className="tabular-nums">{n}</span></div>
              <div className="h-2 rounded-full bg-white/5"><div className="h-2 rounded-full bg-sky-400" style={{ width: `${(n / EVENTS.length) * 100}%` }} /></div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
