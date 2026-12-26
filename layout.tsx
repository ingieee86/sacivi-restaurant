import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "САЦИВИ — грузинская кухня",
  description: "Грузинская кухня. Большая любовь. Хинкали, хачапури и настоящее гостеприимство.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
