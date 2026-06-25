import type { Metadata } from "next";
import { Oswald, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "石垣島 台風情報 | Ishigaki Typhoon Watch",
  description:
    "石垣島・八重山地方の台風・気象情報をリアルタイムで確認。渡航予定者向け警報通知も提供。",
  keywords: ["石垣島", "台風", "天気", "八重山", "気象情報"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${oswald.variable} ${notoSansJP.variable}`}>
      <body>{children}</body>
    </html>
  );
}
