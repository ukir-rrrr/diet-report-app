"use client";

import { useRef, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { ReportView } from "@/components/ReportView";
import { UploadSection } from "@/components/UploadSection";

export function UploadPageClient() {
  const [showReport, setShowReport] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  function handleMakeReport() {
    setShowReport(true);
    requestAnimationFrame(() => {
      reportRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  return (
    <div className="mx-auto max-w-[880px] px-5 pt-8 pb-20">
      <PageHeader active="upload" />

      <UploadSection onMakeReport={handleMakeReport} />

      {showReport && (
        <div ref={reportRef} className="mt-[18px]">
          <ReportView />
        </div>
      )}

      <footer className="mt-[34px] text-center text-xs leading-[1.9] text-muted">
        ※これはデモ用のサンプルデータです。実際のExcel／あすけん／InBodyの記録に合わせて作成します。
      </footer>
    </div>
  );
}
