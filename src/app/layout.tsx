import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "荒野攻略站 — 最全面的单机游戏攻略平台",
    template: "%s | 荒野攻略站",
  },
  description:
    "高质量单机游戏攻略、互动地图、进度追踪。涵盖荒野大镖客2等热门游戏的完整主线攻略、收集品指南和金牌挑战。",
  keywords: [
    "荒野大镖客2攻略",
    "RDR2攻略",
    "单机游戏攻略",
    "游戏攻略网站",
    "荒野大镖客2主线攻略",
    "RDR2金牌",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
