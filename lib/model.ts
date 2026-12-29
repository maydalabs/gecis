export type CaseKey = "lost" | "normal" | "other" | "offline";
export type Act =
  | "scan"
  | "lookup"
  | "connect"
  | "pass"
  | "unresolved"
  | "rescan";
export type View =
  | "ready"
  | "uncertain"
  | "offline"
  | "other"
  | "manual"
  | "granted"
  | "used"
  | "denied";
export type Ticket = Readonly<{
  path: CaseKey;
  view: View;
  owner: "A" | "B" | null;
  reads: number;
  writes: number;
  entries: number;
}>;
// The fixture models a server record and what an operator can actually see.
// writes and entries count only new actions at A, never an earlier visit at B.
export const begin = (path: CaseKey): Ticket => ({
  path,
  view: "ready",
  owner: path === "other" ? "B" : null,
  reads: 0,
  writes: 0,
  entries: 0,
});
export function next(t: Ticket): Act | null {
  switch (t.view) {
    case "ready":
      return "scan";
    case "uncertain":
      return "lookup";
    case "offline":
      return "connect";
    case "granted":
      return "pass";
    case "used":
      return "rescan";
    default:
      return null;
  }
}
export function update(t: Ticket, a: Act): Ticket {
  if (a === "unresolved" && t.view === "uncertain")
    return { ...t, view: "manual", reads: t.reads + 1 };
  if (a !== next(t)) return t;
  if (a === "rescan") return { ...t, view: "denied", reads: t.reads + 1 };
  if (a === "pass") return { ...t, view: "used", entries: t.entries + 1 };
  if (a === "connect") return { ...t, view: "uncertain" };
  if (a === "lookup")
    return {
      ...t,
      view: t.owner === "A" ? "granted" : "other",
      reads: t.reads + 1,
    };
  if (t.owner === "B") return { ...t, view: "other", reads: t.reads + 1 };
  return {
    ...t,
    writes: 1,
    owner: "A",
    view:
      t.path === "lost"
        ? "uncertain"
        : t.path === "offline"
          ? "offline"
          : "granted",
  };
}

export type Trace = readonly Ticket[];
export function start(path: CaseKey): Trace {
  return [begin(path)];
}
export function advance(trace: Trace, act: Act): Trace {
  const t = trace[trace.length - 1],
    n = update(t, act);
  return n === t ? trace : [...trace, n];
}
export const counts = (t: Ticket) => ({
  records: t.owner ? 1 : 0,
  atA: t.entries,
  atB: t.owner === "B" ? 1 : 0,
  admitted: t.entries + (t.owner === "B" ? 1 : 0),
});
export function event(t: Ticket) {
  switch (t.view) {
    case "ready":
      return t.owner === "B" ? "B kapısında önceki geçiş" : "Okuyucu hazır";
    case "uncertain":
      return t.path === "offline"
        ? "Bağlantı geri geldi"
        : "A kaydı oluştu, yanıt kayıp";
    case "offline":
      return "A kaydı oluştu, bağlantı koptu";
    case "other":
      return "A kapısında tekrar reddedildi";
    case "manual":
      return "Sorgu yanıtsız, görevliye yönlendirildi";
    case "granted":
      return t.reads ? "İlk kayıt doğrulandı" : "A kaydı doğrulandı";
    case "used":
      return "A kapısından bir kişi geçti";
    case "denied":
      return "B kapısında tekrar reddedildi";
  }
}
