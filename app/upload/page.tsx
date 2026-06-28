import type { Metadata } from "next";
import { UploadPageClient } from "@/components/UploadPageClient";

export const metadata: Metadata = {
  title: "データ取り込み｜ダイエット月次レポート",
  description: "あすけん・InBody・Excelの記録からダイエット月次レポートを作成",
};

export default function UploadPage() {
  return <UploadPageClient />;
}
