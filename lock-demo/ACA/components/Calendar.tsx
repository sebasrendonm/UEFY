"use client";
import { useState } from "react";
import { Icon } from "./icons";
import { RANGE_END } from "@/lib/data";
import { formatDay, formatMonth, monthCells } from "@/lib/date";

export function Calendar({ selected, onSelect }: { selected: string; onSelect: (d: string) => void }) {
  const [month, setMonth] = useState(selected.slice(0, 7));
  const shift = (n: number) => {
    const d = new Date(`${month}-01T00:00:00Z`);
    d.setUTCMonth(d.getUTCMonth() + n);
    setMonth(d.toISOString().slice(0, 7));
  };
  const nav = "grid size-9 place-items-center rounded-lg hover:bg-white/10 disabled:opacity-25";

  return (
    <div className="mt-2 rounded-2xl border border-white/10 bg-[#11151d] p-3">
      <div className="mb-2 flex items-center justify-between">
        <button className={nav} aria-label="Mes anterior" onClick={() => shift(-1)}><Icon name="left" /></button>
        <span className="inline-block text-sm font-semibold first-letter:uppercase">{formatMonth(month)}</span>
        <button className={nav} aria-label="Mes siguiente" disabled={month >= RANGE_END.slice(0, 7)}
          onClick={() => shift(1)}><Icon name="right" /></button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs">
        {["L", "M", "X", "J", "V", "S", "D"].map((d) => <span key={d} className="py-1 text-slate-500">{d}</span>)}
        {monthCells(month).map((day, i) => day === null ? <span key={`empty-${i}`} /> : (
          <button key={day} onClick={() => onSelect(day)} aria-label={formatDay(day)}
            aria-pressed={day === selected} disabled={day > RANGE_END}
            className={`h-9 rounded-lg ${day === selected ? "bg-sky-400 font-bold text-black" : "hover:bg-white/10"} disabled:text-slate-700 disabled:hover:bg-transparent`}>
            {Number(day.slice(8))}
          </button>
        ))}
      </div>
    </div>
  );
}
