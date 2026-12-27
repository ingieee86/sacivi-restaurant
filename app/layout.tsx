import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "САЦИВИ — грузинская кухня",
  description: "Грузинская кухня, традиционные блюда и истории достопримечательностей Грузии.",
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
