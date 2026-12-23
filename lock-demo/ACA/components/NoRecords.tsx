"use client";
import { useEffect, useState } from "react";
import { SimulatedTag } from "./SimulatedTag";

export const LOADING_MS = 2000;

/** Fechas sin registros: rueda de carga y después aviso. No genera eventos. */
export function NoRecords() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), LOADING_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div role="status" className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm text-slate-400">
      {loading ? (
        <>
          <span aria-hidden="true" className="size-8 animate-spin rounded-full border-2 border-white/15 border-t-sky-300" />
          <p>Cargando…</p>
        </>
      ) : (
        <p>No hay registros disponibles para esta fecha</p>
      )}
      <SimulatedTag />
    </div>
  );
}
