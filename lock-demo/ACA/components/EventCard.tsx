import { LockIcon } from "./icons";
import { SimulatedTag } from "./SimulatedTag";
import { DOORS } from "@/lib/data";
import type { EventType, LockEvent, LockState } from "@/lib/types";

const TONE: Record<EventType, string> = {
  unlock: "bg-emerald-400/15 text-emerald-300",
  lock: "bg-sky-400/15 text-sky-300",
  failed: "bg-rose-400/15 text-rose-300",
  alert: "bg-amber-400/15 text-amber-300",
  system: "bg-violet-400/15 text-violet-300",
};

export const STATE_LABEL: Record<LockState, string> = {
  open: "Abierta", closed: "Cerrada", ajar: "Entreabierta", jammed: "Atascada", unknown: "Desconocido",
};

export function EventCard({ event }: { event: LockEvent }) {
  return (
    <li className="flex gap-3 rounded-2xl border border-white/5 bg-[#11151d] p-4">
      <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${TONE[event.type]}`}>
        <LockIcon state={event.state} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold">{event.title}</h3>
          <time dateTime={event.at} className="text-sm tabular-nums text-slate-300">{event.at.slice(11)}</time>
        </div>
        <p className="mt-0.5 text-xs leading-relaxed text-slate-400">{event.description}</p>
        <p className="mt-2 flex flex-wrap items-center gap-x-2 text-[11px] text-slate-500">
          <span>{DOORS[event.door]}</span><span>·</span><span>{STATE_LABEL[event.state]}</span>
          <SimulatedTag className="ml-auto" />
        </p>
      </div>
    </li>
  );
}
