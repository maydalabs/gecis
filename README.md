# Geçiş

**Bilet okundu. Kapı açılmalı mı?** Bir etkinliğin girişinde kayıt oluşuyor ama görevlinin ekranına onay gelmiyor. Sırada bekleyenler var. Karar sizin.

[Demoyu aç](https://maydalabs.github.io/gecis/) · [20 saniyelik sessiz filmi izle](https://maydalabs.github.io/gecis/film.mp4)

## Bir bilet, iki kapı

**Yanıt kayıp** senaryosunda bileti okutun. A kapısında bir kayıt oluştuğu halde geçiş sayısı hâlâ sıfır. İlk kaydı sorgulayın, geçişi tamamlayın ve aynı bileti B kapısında tekrar okutun. Olay geçmişinde iki kapının kararlarını izleyin. Tek kayıt ve tek geçiş görmelisiniz.

İlk sorgu da yanıtsız kalırsa elle kontrol yolunu deneyin. Bağlantının koptuğu, biletin diğer kapıda daha önce kullanıldığı ve ilk okumada onay geldiği durumları da ayrı ayrı oynatabilirsiniz.

## Arayüzün sınırı

- [Durum modeli](lib/model.ts) kaydı, ekrandaki izni ve fiziksel geçişi ayrı tutar. Geçersiz bir eylem mevcut durumu değiştirmez.
- [Görevli ekranı](app/kiosk.tsx) yalnızca o anda yapılabilecek işlemleri sunar. Sorgu yeni bir kayıt oluşturmaz. Geçiş düğmesi turnikedeki sensörün bildirimini temsil eder.
- [Testler](test/model.test.mjs) dört başlangıç durumunda tekrarları, gecikmeleri ve hatalı işlem sıralarını denetler.

Bu bağımsız arayüz çalışmasında tüm veriler kurgusaldır. Kamera, gerçek bilet, sunucu veya turnike kullanılmaz. Eşzamanlı okumalar için gerçek sistemde sunucu aynı etkinlik ve bilete ait hakkı tek işlemde ayırmalı, sorguyu ilk işlemle eşleştirmeli ve geçişi cihazdan doğrulamalıdır.

## Yerel kullanım

Node.js 22.18 veya üstü, npm, Next.js 16, React 19, TypeScript ve Tailwind CSS 4.

```sh
npm ci
npm run typecheck
npm test
npm run build
npm run dev
```

Geliştirme sunucusunda [Geçiş](http://localhost:3000/gecis/) adresini açın. Statik çıktı GitHub Pages için `/gecis` kök yoluyla üretilir. `docs/` yayın klasörüdür. Düzenlemeleri kaynak dosyalarda yapın.

Mehmet Emin Mayda · [MaydaLabs](https://maydalabs.com) · Codex desteğiyle hazırlandı. [Manrope lisansı](public/Manrope-license.txt)
