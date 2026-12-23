import { RANGE_START } from "./data.ts";

export const hasNoRecords = (iso: string) => iso < RANGE_START;

const toUTC = (iso: string) => new Date(`${iso}T00:00:00Z`);

export const addDays = (iso: string, n: number) => {
  const d = toUTC(iso);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

export const formatDay = (iso: string) =>
  new Intl.DateTimeFormat("es-ES", { weekday: "short", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .format(toUTC(iso));

export const formatMonth = (month: string) =>
  new Intl.DateTimeFormat("es-ES", { month: "long", year: "numeric", timeZone: "UTC" }).format(toUTC(`${month}-01`));

/** Celdas de un mes con semana que empieza en lunes. */
export function monthCells(month: string): (string | null)[] {
  const first = toUTC(`${month}-01`);
  const lead = (first.getUTCDay() + 6) % 7;
  const total = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  return [
    ...Array<null>(lead).fill(null),
    ...Array.from({ length: total }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`),
  ];
}
