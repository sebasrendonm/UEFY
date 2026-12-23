import type { LockState } from "@/lib/types";

const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8,
  strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export function LockIcon({ state, className = "size-5" }: { state: LockState; className?: string }) {
  return (
    <svg {...base} className={className}>
      <rect x="5" y="11" width="14" height="10" rx="2.5" />
      <path d={state === "open" || state === "ajar" ? "M8 11V7a4 4 0 0 1 7.7-1.5" : "M8 11V7a4 4 0 0 1 8 0v4"} />
      {state === "jammed" ? <path d="M12 14v2.5M12 18.5h.01" /> : state === "unknown"
        ? <path d="M10.7 14.8a1.4 1.4 0 1 1 1.3 1.7v.4M12 18.8h.01" /> : <path d="M12 15v2" />}
    </svg>
  );
}

const PATHS = {
  left: "M15 18l-6-6 6-6",
  right: "M9 18l6-6-6-6",
  calendar: "M7 3v4M17 3v4M4 9h16M6 5h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
  history: "M4 12a8 8 0 1 0 2.5-5.8L4 8.5M4 4v4.5h4.500M12 8v4l3 2",
  lock: "M7 11V8a5 5 0 0 1 10 0v3M6 11h12v10H6z",
  chart: "M5 20v-6M12 20V4M19 20v-9",
  settings: "M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M6 14v6",
};

export function Icon({ name, className = "size-5" }: { name: keyof typeof PATHS; className?: string }) {
  return <svg {...base} className={className}><path d={PATHS[name]} /></svg>;
}
