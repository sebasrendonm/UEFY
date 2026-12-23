"use client";
import { useEffect, useState } from "react";
import { Calendar } from "./Calendar";
import { Icon } from "./icons";
import { RANGE_END } from "@/lib/data";
import { addDays, formatDay } from "@/lib/date";

const arrow = "grid size-11 shrink-0 place-items-center rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-25";

export function DateSelector({ date, onChange }: { date: string; onChange: (d: string) => void }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <div>
      <div className="flex items-center gap-2">
        <button className={arrow} aria-label="Día anterior" onClick={() => onChange(addDays(date, -1))}><Icon name="left" /></button>
        <button onClick={() => setOpen((v) => !v)} aria-expanded={open}
          className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-white/5 text-sm font-medium hover:bg-white/10">
          <Icon name="calendar" className="size-4 text-sky-300" /><span className="inline-block normal-case first-letter:uppercase">{formatDay(date)}</span>
        </button>
        <button className={arrow} aria-label="Día siguiente" disabled={date >= RANGE_END}
          onClick={() => onChange(addDays(date, 1))}><Icon name="right" /></button>
      </div>
      {open && <Calendar selected={date} onSelect={(d) => { onChange(d); setOpen(false); }} />}
    </div>
  );
}
