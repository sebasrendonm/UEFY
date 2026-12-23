// @ts-ignore: Node.js built-ins are available at runtime; @types/node may not be configured.
import assert from "node:assert/strict";
// @ts-ignore: Node.js built-ins are available at runtime; @types/node may not be configured.
import { test } from "node:test";
import { hasNoRecords } from "../lib/date.ts";
import { EVENTS, LAST_EVENT_AT, RANGE_START } from "../lib/data.ts";

test("el historial respeta el rango pedido", () => {
  assert.equal(EVENTS[0].at, LAST_EVENT_AT);
  for (const e of EVENTS) assert.ok(e.at >= RANGE_START && e.at <= LAST_EVENT_AT, e.at);
});

test("hay eventos todos los días del 5 al 16", () => {
  assert.equal(new Set(EVENTS.map((e) => e.at.slice(0, 10))).size, 12);
});

test("aparecen todos los tipos y estados", () => {
  assert.equal(new Set(EVENTS.map((e) => e.type)).size, 5);
  assert.equal(new Set(EVENTS.map((e) => e.state)).size, 5);
});

test("horas válidas e identificadores únicos", () => {
  for (const e of EVENTS) assert.match(e.at, /^\d{4}-\d{2}-\d{2}T([01]\d|2[0-3]):[0-5]\d$/);
  assert.equal(new Set(EVENTS.map((e) => e.id)).size, EVENTS.length);
});

test("el escenario de prueba tiene sus tres horarios y no se contradice", () => {
  const window = EVENTS.filter((e) => e.door === "demo-main" && e.at >= "2026-12-12T12:46" && e.at <= "2026-12-13T17:00");
  assert.deepEqual(window.map((e) => e.at).reverse(), ["2026-12-12T12:46", "2026-12-13T00:10", "2026-12-13T17:00"]);
});

test("antes del 5 de diciembre no hay registros", () => {
  assert.equal(hasNoRecords("2026-12-04"), true);
  assert.equal(hasNoRecords("2026-11-30"), true);
  assert.equal(hasNoRecords(RANGE_START), false);
  assert.equal(EVENTS.filter((e) => hasNoRecords(e.at.slice(0, 10))).length, 0);
});
