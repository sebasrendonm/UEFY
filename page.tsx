"use client";
import { BottomNav, isTab, TABS } from "@/components/BottomNav";
import { isFilter } from "@/components/FilterChips";
import { HistoryView } from "@/components/HistoryView";
import { LocksView } from "@/components/LocksView";
import { SettingsView } from "@/components/SettingsView";
import { SummaryView } from "@/components/SummaryView";
import { RANGE_END } from "@/lib/data";
import type { Filter, Tab } from "@/lib/types";
import { usePersistentState } from "@/lib/usePersistentState";

const isDate = (v: unknown): v is string =>
  typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && v <= RANGE_END;

export default function Page() {
  const [tab, setTab] = usePersistentState<Tab>("tab", "history", isTab);
  const [date, setDate] = usePersistentState<string>("date", RANGE_END, isDate);
  const [filter, setFilter] = usePersistentState<Filter>("filter", "all", isFilter);

  const reset = () => { setTab("history"); setDate(RANGE_END); setFilter("all"); };

  return (
    <div className="mx-auto min-h-dvh max-w-md sm:border-x sm:border-white/5">
      <header className="sticky top-0 z-10 bg-[#07090d]/95 backdrop-blur">
        <h1 className="px-4 py-3 text-xl font-bold">{TABS.find((t) => t.id === tab)!.label}</h1>
      </header>
      <main className="px-4 pb-28">
        {tab === "history" && <HistoryView date={date} filter={filter} onDate={setDate} onFilter={setFilter} />}
        {tab === "locks" && <LocksView />}
        {tab === "summary" && <SummaryView />}
        {tab === "settings" && <SettingsView onReset={reset} />}
      </main>
      <BottomNav tab={tab} onChange={setTab} />
    </div>
  );
}
