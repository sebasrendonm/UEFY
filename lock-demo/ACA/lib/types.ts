export type EventType = "unlock" | "lock" | "failed" | "alert" | "system";
export type LockState = "open" | "closed" | "ajar" | "jammed" | "unknown";
export type DoorId = "demo-main" | "demo-garage" | "demo-office";

export interface LockEvent {
  id: string;
  /** Hora local ficticia, sin zona horaria: YYYY-MM-DDTHH:mm */
  at: string;
  door: DoorId;
  type: EventType;
  state: LockState;
  title: string;
  description: string;
}

export type Filter = "all" | EventType;
export type Tab = "history" | "locks" | "summary" | "settings";
