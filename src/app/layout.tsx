import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "A4uBiz SEO Toolkit | 1인 기업가를 위한 SEO 글쓰기 도구",
  description: "블로그 제목 생성, SEO 분석, Anti-AI 라이팅을 통해 검색 상위 노출을 도와주는 솔로프레너 필수 툴킷",
  keywords: ["SEO", "블로그", "1인기업", "AI글쓰기", "마케팅", "검색엔진최적화"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning lang="ko">
      <body suppressHydrationWarning className={`${outfit.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
