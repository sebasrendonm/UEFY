import { STATE_LABEL } from "./EventCard";
import { LockIcon } from "./icons";
import { DOORS, EVENTS } from "@/lib/data";
import type { DoorId } from "@/lib/types";

export function LocksView() {
  return (
    <ul className="space-y-3">
      {(Object.keys(DOORS) as DoorId[]).map((door) => {
        const last = EVENTS.find((e) => e.door === door)!; // EVENTS va del más reciente al más antiguo
        return (
          <li key={door} className="flex items-center gap-4 rounded-2xl bg-[#11151d] p-4">
            <span className="grid size-12 place-items-center rounded-full bg-white/5 text-sky-300">
              <LockIcon state={last.state} className="size-6" />
            </span>
            <div>
              <h3 className="text-sm font-semibold">{DOORS[door]}</h3>
              <p className="text-xs text-slate-400">{STATE_LABEL[last.state]} · último evento {last.at.slice(8, 10)}/12 {last.at.slice(11)}</p>
              <p className="text-[11px] text-slate-600">Estado sintético. Sin hardware conectado.</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
