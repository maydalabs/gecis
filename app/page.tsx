import { Kiosk } from "./kiosk";
import { Film } from "./film";
const code = "https://github.com/maydalabs/gecis";
export default function Home() {
  return (
    <main className="wrap mx-auto">
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <img src="/gecis/mark.svg" width="32" height="32" alt="" />
          <strong>Geçiş</strong>
          <span className="by">MaydaLabs</span>
        </div>
        <a href={code} className="inline-flex gap-2 items-center">
          Kaynak kodu <span aria-hidden="true">↗</span>
        </a>
      </header>
      <section className="hero grid items-center">
        <div>
          <p className="micro tag flex items-center gap-2">
            <i />
            ETKİNLİK GİRİŞİ
          </p>
          <h1>
            Bilet okundu.
            <br />
            <em>Kapı açılmalı mı?</em>
          </h1>
          <p className="intro">
            Giriş kaydı oluştu ama onay ekrana gelmedi. Sırada bekleyenler var.
            Görevli olsan ne yapardın?
          </p>
          <a className="jump inline-flex items-center gap-5" href="#deney">
            Demoyu dene <span aria-hidden="true">↓</span>
          </a>
        </div>
        <Film />
      </section>
      <Kiosk />
      <details className="notes">
        <summary className="flex items-center justify-between gap-4">
          Kayıt, onay ve geçiş neden ayrı?
        </summary>
        <div className="grid gap-5 md:grid-cols-3">
          <p>
            <b>01 · Kayıt</b>İlk okutma sunucuya ulaşabilir. Yanıt kaybolursa
            aynı işlem sorgulanır. İkinci bir kayıt açılmaz.
          </p>
          <p>
            <b>02 · Onay</b>Görevli geçiş iznini ekranda görmeli. İzin
            doğrulanamazsa turnike kapalı kalır ve bilet elle kontrol edilir.
          </p>
          <p>
            <b>03 · Geçiş</b>İzin almak içeri girmekten farklıdır. Bu denemede
            düğme, turnikenin bir kişinin geçtiğini bildirmesini canlandırır.
          </p>
        </div>
        <p>
          Gerçek sistemde iki kapı eşzamanlı okuyabilir. Sunucunun aynı etkinlik
          ve bilet için tek geçiş hakkı ayırması, sorguyu ilk işlemle
          eşleştirmesi ve fiziksel geçişi cihazdan doğrulaması gerekir. Bu
          çalışma o sistemin arayüzünü kurgusal verilerle simüle eder.
        </p>
      </details>
      <footer className="flex flex-wrap items-center justify-between gap-3">
        <p>
          Muyki için bağımsız bir arayüz çalışması. Gerçek bir giriş sistemine
          bağlı değildir.
        </p>
        <a href="https://maydalabs.com">Mehmet Emin Mayda · MaydaLabs ↗</a>
      </footer>
    </main>
  );
}
