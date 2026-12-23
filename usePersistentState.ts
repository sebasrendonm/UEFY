"use client";
import { useEffect, useState } from "react";

export const STORAGE_PREFIX = "lockdemo:v1:";

/** Estado guardado en localStorage. Se lee tras montar para evitar errores de hidratación. */
export function usePersistentState<T>(key: string, initial: T, isValid: (v: unknown) => v is T) {
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_PREFIX + key);
      if (raw !== null) {
        const parsed: unknown = JSON.parse(raw);
        if (isValid(parsed)) setValue(parsed);
      }
    } catch {
      // Almacenamiento bloqueado o dato corrupto: se usa el valor inicial.
    }
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
    } catch {
      // Sin persistencia, la app sigue funcionando.
    }
  }, [key, value, ready]);

  return [value, setValue] as const;
}
