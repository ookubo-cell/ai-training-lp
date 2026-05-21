import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI研修プログラム | ビジネスパーソンのためのAI活用講座",
  description: "実践的なAI活用スキルを身につける企業向け研修プログラム。ChatGPT・生成AI・業務自動化まで、現場で使えるスキルを習得。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
