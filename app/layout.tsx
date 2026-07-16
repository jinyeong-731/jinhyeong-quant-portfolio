import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "진형 | 퀀트 투자 전략가 & 시스템 빌더",
  description: "말보다 결과로 증명하는 원칙 기반 미국 성장주 퀀트 스크리닝 포트폴리오",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}