export function SimulatedTag({ className = "" }: { className?: string }) {
  return (
    <span className={`rounded border border-white/15 px-1.5 text-[11px] text-slate-400 ${className}`}>
      Datos simulados
    </span>
  );
}
