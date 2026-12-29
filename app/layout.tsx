import type { Metadata } from "next";
import "./style.css";
export const metadata: Metadata = {
  title: "Geçiş · Bilet okundu. Kapı açılmalı mı?",
  description:
    "Aynı bilet iki kapıya geldiğinde ne olur? Dört senaryolu, etkileşimli bir etkinlik girişi denemesi.",
  robots: { index: false, follow: false },
  icons: { icon: "/gecis/mark.svg" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
