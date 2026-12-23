export function SettingsView({ onReset }: { onReset: () => void }) {
  return (
    <div className="space-y-4 rounded-2xl bg-[#11151d] p-4 text-sm">
      <p className="font-semibold text-slate-300">Datos simulados</p>
      <p className="text-slate-300">Esta aplicación es una demostración. No se conecta a cerraduras, no usa datos biométricos y no llama a servicios externos.</p>
      <p className="text-slate-400">En este navegador solo se guardan la pestaña, la fecha y el filtro elegidos.</p>
      <button onClick={onReset} className="w-full rounded-xl bg-rose-500/15 py-3 font-semibold text-rose-300 hover:bg-rose-500/25">
        Restablecer preferencias
      </button>
    </div>
  );
}
