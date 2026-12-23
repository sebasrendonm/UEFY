import type { Filter, LockEvent } from "@/lib/types";

export const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "unlock", label: "Aperturas" },
  { id: "lock", label: "Cierres" },
  { id: "failed", label: "Fallidos" },
  { id: "alert", label: "Alertas" },
  { id: "system", label: "Sistema" },
];

export const isFilter = (v: unknown): v is Filter => FILTERS.some((f) => f.id === v);

export function FilterChips({ value, onChange, events }:
  { value: Filter; onChange: (f: Filter) => void; events: readonly LockEvent[] }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por tipo de evento">
      {FILTERS.map(({ id, label }) => (
        <button key={id} onClick={() => onChange(id)} aria-pressed={value === id}
          className={`rounded-full px-3 py-1.5 text-xs font-medium ${value === id ? "bg-sky-400 text-black" : "bg-white/5 text-slate-300 hover:bg-white/10"}`}>
          {label} <span className="opacity-60">{id === "all" ? events.length : events.filter((e) => e.type === id).length}</span>
        </button>
      ))}
    </div>
  );
}
