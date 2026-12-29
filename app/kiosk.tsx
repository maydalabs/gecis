"use client";
import { useState, useRef, useEffect } from "react";
import {
  start,
  advance,
  next,
  counts,
  event,
  type Act,
  type CaseKey,
  type View,
} from "../lib/model";
import { Chevron, TicketArt, Gate } from "./art";
const cases: Record<CaseKey, [string, string]> = {
  lost: [
    "Yanıt kayıp",
    "Bileti okut. Onay ekrana gelmezse ilk kaydı sorgula.",
  ],
  other: [
    "İkinci kapı",
    "Bu bilet daha önce B kapısında kullanıldı. A kapısında tekrar dene.",
  ],
  offline: [
    "Bağlantı koptu",
    "İlk okuma sırasında bağlantı kesiliyor. Bağlantı geri gelince kaydı kontrol et.",
  ],
  normal: [
    "Normal giriş",
    "Okuyucu ilk denemede yanıt veriyor. Onaydan sonra geçişi tamamla.",
  ],
};
const copy: Record<View, [string, string, string]> = {
  ready: [
    "Hazır",
    "Bileti kontrol et",
    "Okumayı başlat. Turnike yalnızca geçiş izni gelince açılacak.",
  ],
  uncertain: [
    "Sonuç belirsiz",
    "Henüz geçiş verme",
    "Yeni bir kayıt açmadan ilk işlemi sorgula. Biletin okutulması tek başına geçiş izni vermez.",
  ],
  offline: [
    "Çevrimdışı",
    "Bağlantı kesildi",
    "Bileti tekrar okutma. Bağlantı geri geldiğinde önceki işlemin sonucunu kontrol et.",
  ],
  other: [
    "Kullanılmış bilet",
    "İkinci geçişi durdur",
    "Bu biletle B kapısından geçilmiş. A kapısı kapalı kalıyor. İtiraz varsa görevli masasına yönlendir.",
  ],
  manual: [
    "Elle kontrol",
    "Geçişi beklet",
    "Sorguya da yanıt gelmedi. KS · 0148 numaralı bilet için katılımcıyı görevli masasına yönlendir.",
  ],
  granted: [
    "Giriş onaylandı",
    "Bir kişi geçebilir",
    "A kapısı için izin doğrulandı. Katılımcı turnikeden geçince işlemi tamamla.",
  ],
  used: [
    "Geçiş tamamlandı",
    "Bir kişi içeri girdi",
    "Turnike kapandı. Şimdi aynı bileti B kapısında dene. Yeni bir kayıt açılacak mı?",
  ],
  denied: [
    "İkinci giriş reddedildi",
    "Tek kayıt, tek geçiş",
    "Bilet A kapısında kullanılmış. B kapısı açılmadı ve içerideki kişi sayısı değişmedi.",
  ],
};
const labels: Record<Act, string> = {
  scan: "Bileti okut",
  lookup: "İlk kaydı sorgula",
  connect: "Bağlantıyı geri getir",
  pass: "Geçişi tamamla",
  unresolved: "Sorgu da yanıtsız kalırsa?",
  rescan: "B kapısında tekrar okut",
};
export function Kiosk() {
  const [trace, set] = useState(() => start("lost"));
  const t = trace[trace.length - 1],
    act = next(t);
  const [badge, heading, body] = copy[t.view];
  const [busy, pending] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const primary = useRef<HTMLButtonElement>(null);
  const gate = t.view === "denied" || (busy && act === "rescan") ? "B" : "A";
  const data = counts(t);
  useEffect(
    () => () => {
      if (timer.current !== null) clearTimeout(timer.current);
    },
    [],
  );
  function reset(k: CaseKey) {
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = null;
    pending(false);
    set(start(k));
  }
  function step(a: Act) {
    if (timer.current !== null) return;
    if (a === "scan" || a === "rescan") {
      pending(true);
      timer.current = setTimeout(() => {
        set((history) => advance(history, a));
        pending(false);
        timer.current = null;
      }, 700);
    } else {
      if (a === "unresolved") primary.current?.focus({ preventScroll: true });
      set((history) => advance(history, a));
    }
  }
  return (
    <section id="deney" className="scroll-mt-4" aria-labelledby="demo-title">
      <div className="choose flex justify-between items-center flex-wrap">
        <h2 id="demo-title" className="section-title">
          Turnikeyi dene
        </h2>
        <div
          className="modes grid grid-cols-2 sm:flex"
          role="group"
          aria-label="Senaryo seç"
        >
          {(Object.keys(cases) as CaseKey[]).map((key, i) => (
            <button
              key={key}
              aria-pressed={key === t.path}
              onClick={() => reset(key)}
            >
              <span>0{i + 1}</span>
              {cases[key][0]}
            </button>
          ))}
        </div>
      </div>
      <div className="kiosk">
        <div className="scene flex flex-col justify-between">
          <div className="micro flex items-center justify-between">
            <span className="flex items-center gap-2">
              <i className="signal" />
              KURGUSAL BİLET
            </span>
            <span>KS · 0148</span>
          </div>
          <div className="art">
            <TicketArt scanning={busy} done={t.view === "used" && !busy} />
            <Gate view={busy ? "ready" : t.view} />
          </div>
          <div className="gate-label micro flex justify-between items-center">
            <span>KAPI {gate}</span>
            <span className="inline-flex gap-2 items-center">
              <i className={t.view === "granted" ? "signal live" : "signal"} />
              {t.view === "granted" ? "AÇIK" : "KAPALI"}
            </span>
          </div>
        </div>
        <div className="control flex flex-col">
          <div className="flex items-center justify-between gap-2 rail">
            <p className="flex items-center gap-2 font-extrabold">
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5M3 12h18" />
              </svg>
              {gate} kapısı
            </p>
            <button
              className="reset inline-flex items-center gap-2"
              onClick={() => reset(t.path)}
            >
              <Chevron back />
              Başa dön
            </button>
          </div>
          <div
            className="stage"
            data-view={busy ? "busy" : t.view}
            role="status"
            aria-atomic="true"
          >
            <p className="badge">
              <i className="signal" />
              {busy ? "Okuma sürüyor" : badge}
            </p>
            <h3>{busy ? "Bilet okunuyor…" : heading}</h3>
            <p className="reason">
              {busy
                ? "KS · 0148 numaralı bilet kontrol ediliyor."
                : t.view === "ready"
                  ? cases[t.path][1]
                  : body}
            </p>
          </div>
          <div className="actions">
            <button
              ref={primary}
              className={
                "action flex items-center justify-between w-full gap-2 " +
                (t.view === "granted" ? "grant" : "")
              }
              aria-disabled={busy}
              onClick={() => {
                if (!busy) {
                  if (act) step(act);
                  else reset(t.path);
                }
              }}
            >
              {busy
                ? "Kontrol ediliyor…"
                : act
                  ? labels[act]
                  : "Senaryoyu yeniden dene"}
              {!act ? <Chevron back /> : <Chevron />}
            </button>
            {t.view === "uncertain" ? (
              <button className="fallback" onClick={() => step("unresolved")}>
                {labels.unresolved}
              </button>
            ) : (
              <p className="hint">
                {t.view === "ready"
                  ? "Örnek QR kodu kullanılır. Kamera açılmaz."
                  : t.view === "granted"
                    ? "Kayıt doğrulandı. Henüz kimse geçmedi."
                    : t.view === "offline"
                      ? "Bağlantının geri gelmesi giriş izni vermez."
                      : data.admitted === 1
                        ? "Bilet KS · 0148  /  Geçiş hakkı kullanıldı."
                        : "Belirsiz sonuçta turnike kapalı kalır."}
              </p>
            )}
          </div>
        </div>
      </div>
      <div className="log">
        <div className="countbox">
          <h3 className="micro">SİSTEM KAYDI</h3>
          <dl className="flex items-start">
            {(
              [
                ["Kayıt", data.records],
                ["Geçiş", data.admitted],
              ] as const
            ).map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p>
            A kapısı {data.atA} <span>·</span> B kapısı {data.atB}
          </p>
        </div>
        <div className="events">
          <h3 className="micro">OLAY GEÇMİŞİ</h3>
          <ol>
            {trace.map((row, i) => (
              <li
                key={i + "-" + row.path}
                className="flex gap-3 items-baseline"
              >
                <span className="digits">0{i + 1}</span>
                <span>{event(row)}</span>
                <span className="ml-auto whitespace-nowrap digits">
                  {counts(row).admitted} geçiş
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
