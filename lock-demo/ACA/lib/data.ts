import type { DoorId, EventType, LockEvent, LockState } from "./types";

export const RANGE_START = "2026-12-05";
export const RANGE_END = "2026-12-16";
export const LAST_EVENT_AT = "2026-12-16T03:56";

export const DOORS: Record<DoorId, string> = {
  "demo-main": "Puerta principal (ficticia)",
  "demo-garage": "Garaje (ficticio)",
  "demo-office": "Despacho (ficticio)",
};

type Template = [EventType, LockState, string, string];

const UNLOCKS: Template[] = [
  ["unlock", "open", "Apertura con PIN", "Código de prueba aceptado para Usuario Demo A."],
  ["unlock", "open", "Apertura con tarjeta", "Tarjeta virtual DEMO-02 de Usuario Demo B."],
  ["unlock", "open", "Apertura desde la app", "Orden simulada desde un teléfono ficticio."],
  ["unlock", "open", "Apertura con llave", "Giro manual simulado desde el exterior."],
  ["unlock", "open", "Apertura con huella simulada", "Identificador inventado. No hay datos biométricos."],
];

const LOCKS: Template[] = [
  ["lock", "closed", "Cierre automático", "La puerta se bloqueó tras el temporizador simulado."],
  ["lock", "closed", "Cierre manual", "Pomo interior girado (simulado)."],
  ["lock", "closed", "Cierre desde la app", "Orden de cierre de un usuario ficticio."],
];

// Casos límite colocados a mano para probar todos los estados.
const SPECIAL: Record<string, [string, DoorId, Template][]> = {
  "2026-12-06": [["02:14", "demo-main", ["failed", "closed", "PIN incorrecto", "Tres intentos de prueba rechazados."]]],
  "2026-12-07": [["23:05", "demo-garage", ["alert", "ajar", "Puerta entreabierta", "Abierta más de 5 minutos (simulado)."]],
                 ["23:19", "demo-garage", ["lock", "closed", "Cierre manual", "Puerta cerrada tras el aviso."]]],
  "2026-12-08": [["04:00", "demo-office", ["system", "unknown", "Conexión perdida", "Sensor virtual sin respuesta."]],
                 ["04:22", "demo-office", ["system", "closed", "Conexión recuperada", "Estado sincronizado: cerrada."]]],
  "2026-12-09": [["22:40", "demo-main", ["alert", "jammed", "Cerradura atascada", "El pestillo simulado no completó el giro."]],
                 ["22:43", "demo-main", ["lock", "closed", "Cierre tras reintento", "Segundo intento completado."]]],
  "2026-12-11": [["05:12", "demo-main", ["failed", "closed", "Tarjeta no reconocida", "Tarjeta ficticia sin permiso."]]],
  "2026-12-12": [["05:30", "demo-garage", ["system", "closed", "Batería baja", "Nivel simulado: 15 %."]]],
  "2026-12-13": [["23:30", "demo-office", ["failed", "closed", "Acceso fuera de horario", "Usuario Demo C rechazado por regla de prueba."]]],
  "2026-12-14": [["04:45", "demo-main", ["alert", "closed", "Alerta de manipulación", "Sensor virtual activado para la prueba."]]],
};

const pad = (n: number) => String(n).padStart(2, "0");

/** PRNG determinista: los datos son idénticos en cada carga y en cada dispositivo. */
function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Escenario ficticio de prueba en la puerta principal. Sin biometría.
export const SCENARIO: [string, Template][] = [
  ["2026-12-12T12:46", ["unlock", "open", "Escenario de prueba: apertura", "Evento simulado. No registra ninguna persona ni autenticación real."]],
  ["2026-12-13T00:10", ["lock", "closed", "Escenario de prueba: cierre", "Evento simulado. No registra ninguna persona ni autenticación real."]],
  ["2026-12-13T17:00", ["unlock", "open", "Escenario de prueba: apertura", "Evento simulado. No registra ninguna persona ni autenticación real."]],
];

function build(): LockEvent[] {
  const rnd = mulberry32(2040);
  const pick = <T,>(list: T[]) => list[Math.floor(rnd() * list.length)];
  const events: LockEvent[] = [];
  const add = (at: string, door: DoorId, [type, state, title, description]: Template) =>
    events.push({ id: `${at}-${door}-${type}`, at, door, type, state, title, description });
  const doors = Object.keys(DOORS) as DoorId[];

  for (let day = 5; day <= 15; day++) {
    const date = `2026-12-${pad(day)}`;
    // Visitas entre las 07:00 y las 22:00; cada apertura tiene su cierre.
    for (const slot of [7, 10, 13, 17, 20]) {
      if (rnd() < 0.3) continue;
      const hour = slot + Math.floor(rnd() * 2);
      const minute = Math.floor(rnd() * 45);
      const door = pick(doors);
      add(`${date}T${pad(hour)}:${pad(minute)}`, door, pick(UNLOCKS));
      add(`${date}T${pad(hour)}:${pad(minute + 2 + Math.floor(rnd() * 12))}`, door, pick(LOCKS));
    }
    for (const [time, door, template] of SPECIAL[date] ?? []) add(`${date}T${time}`, door, template);
  }

  // Último día: termina exactamente a las 03:56.
  add("2026-12-16T00:12", "demo-garage", UNLOCKS[2]);
  add("2026-12-16T00:20", "demo-garage", LOCKS[2]);
  add("2026-12-16T01:47", "demo-office", ["failed", "closed", "PIN incorrecto", "Intento de prueba rechazado."]);
  add("2026-12-16T03:51", "demo-main", UNLOCKS[0]);
  add(LAST_EVENT_AT, "demo-main", LOCKS[0]);

  // Sin eventos aleatorios en la puerta principal dentro del escenario, para que no lo contradigan.
  const from = SCENARIO[0][0];
  const to = SCENARIO[SCENARIO.length - 1][0];
  const kept = events.filter((e) => e.door !== "demo-main" || e.at < from || e.at > to);
  events.length = 0;
  events.push(...kept);
  for (const [at, template] of SCENARIO) add(at, "demo-main", template);

  return events.sort((a, b) => b.at.localeCompare(a.at));
}

export const EVENTS: readonly LockEvent[] = build();
