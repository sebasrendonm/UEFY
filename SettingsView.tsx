export function SettingsView({ onReset }: { onReset: () => void }) {
  return (
    <div className="space-y-4 rounded-2xl bg-[#11151d] p-4 text-sm">
      <button onClick={onReset} className="w-full rounded-xl bg-rose-500/15 py-3 font-semibold text-rose-300 hover:bg-rose-500/25">
        Restablecer preferencias
      </button>
    </div>
  );
}
