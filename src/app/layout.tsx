import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "📘 지수의 오답노트",
  description: "문제 사진을 올리면 AI가 비슷한 문제를 만들어줘요!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white min-h-screen">{children}</body>
    </html>
  );
}
