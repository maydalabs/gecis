"use client";
import { useState, useRef } from "react";

export function Film() {
  const node = useRef<HTMLVideoElement>(null);
  const [active, toggle] = useState(false);
  const [ended, finish] = useState(false);
  const [error, fail] = useState(false);
  async function play() {
    if (!node.current) return;
    toggle(true);
    try {
      await node.current.play();
    } catch {
      if (node.current?.error) fail(true);
    }
  }
  return (
    <figure className="film min-w-0">
      <div className="screen">
        <video
          ref={node}
          controls={active}
          preload="none"
          playsInline
          poster="/gecis/kapak.jpg"
          src="/gecis/film.mp4"
          width="1920"
          height="1080"
          aria-label="Bir Bilet. İki Kapı. Tek Geçiş."
          aria-describedby="script"
          onEnded={() => {
            toggle(false);
            finish(true);
          }}
          onError={() => fail(true)}
        />
        {!active && !error && (
          <button
            className={ended ? "watch replay" : "watch"}
            onClick={play}
            aria-label={ended ? "Filmi yeniden oynat" : "Filmi oynat"}
          >
            <span>
              <svg viewBox="0 0 28 28" width="24" aria-hidden="true">
                {ended ? (
                  <path
                    d="M5 12a10 10 0 1 1 2 9M5 5v8h8"
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="3"
                  />
                ) : (
                  <path
                    d="M8 5q0-2 2-1l15 9q2 1 0 2l-15 9q-2 1-2-1Z"
                    fill="currentColor"
                  />
                )}
              </svg>
            </span>
          </button>
        )}
        {error && (
          <p className="absolute inset-x-0 bottom-0 p-3 bg-white">
            Film açılamadı.{" "}
            <a className="underline" href="#deney">
              Demoya geç
            </a>
          </p>
        )}
      </div>
      <figcaption className="flex items-center justify-between gap-2">
        <span>Bir Bilet. İki Kapı. Tek Geçiş.</span>
        <span className="micro">00:20 · SESSİZ</span>
      </figcaption>
      <p id="script" className="sr-only">
        A kapısında ilk okuma kaydediliyor ama cihaza yanıt gelmiyor. Görevli
        kaydı sorgulayıp bir kişiyi içeri alıyor. B kapısı aynı bileti
        reddediyor. Toplam bir kayıt ve bir geçiş var.
      </p>
    </figure>
  );
}
