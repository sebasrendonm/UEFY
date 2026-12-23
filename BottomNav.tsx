import { Icon } from "./icons";
import type { Tab } from "@/lib/types";

export const TABS = [
  { id: "history", label: "Historial", icon: "history" },
  { id: "locks", label: "Cerraduras", icon: "lock" },
  { id: "summary", label: "Resumen", icon: "chart" },
  { id: "settings", label: "Ajustes", icon: "settings" },
] as const;

export const isTab = (v: unknown): v is Tab => TABS.some((t) => t.id === v);

export function BottomNav({ tab, onChange }: { tab: Tab; onChange: (t: Tab) => void }) {
  return (
    <nav aria-label="Principal" className="fixed inset-x-0 bottom-0 z-20 mx-auto max-w-md border-t border-white/10 bg-[#0b0e14]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
      <ul className="grid grid-cols-4">
        {TABS.map(({ id, label, icon }) => (
          <li key={id}>
            <button onClick={() => onChange(id)} aria-current={tab === id ? "page" : undefined}
              className={`flex w-full flex-col items-center gap-1 py-3 text-[11px] ${tab === id ? "text-sky-300" : "text-slate-500"}`}>
              <Icon name={icon} />{label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
