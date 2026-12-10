import type { Metadata } from "next";
import { Montserrat, Manrope } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "600", "800"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "VOID DETAILING — Премиальный детейлинг автомобилей",
  description:
    "Премиальная студия детейлинга автомобилей. Детейлинг-мойка, полировка кузова, керамическое покрытие, оклейка защитной плёнкой, химчистка салона, уход за кожей и интерьером.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={`${manrope.variable} ${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
