import type { Metadata } from "next";
import { Playfair_Display, Inter, Noto_Sans_SC, Noto_Serif_SC } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  variable: "--font-noto-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const notoSerifSC = Noto_Serif_SC({
  subsets: ["latin"],
  variable: "--font-noto-serif",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "GUZZI — 永不落幕的线上漫展",
  description:
    "布置你的展位，看GUZZI慢慢变成TA的颜色。一场为二次元收藏者打造的永不落幕的线上漫展。",
  keywords: ["GUZZI", "线上漫展", "二次元", "谷子", "角色", "漫展", "展位"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`h-full antialiased ${playfairDisplay.variable} ${inter.variable} ${notoSansSC.variable} ${notoSerifSC.variable}`}
    >
      <body className="min-h-full">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
