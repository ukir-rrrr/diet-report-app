import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ダイエット月次レポート｜デモ",
  description: "あすけん・InBody のデータから自動作成するダイエット月次レポート",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
