import { PageHeader } from "@/components/PageHeader";
import { ReportView } from "@/components/ReportView";

export default function Home() {
  return (
    <div className="mx-auto max-w-[880px] px-5 pt-8 pb-20">
      <PageHeader active="demo" />

      <ReportView />

      <footer className="mt-[34px] text-center text-xs leading-[1.9] text-muted">
        ※これはデモ用のサンプルデータです。実際のExcel／あすけん／InBodyの記録に合わせて作成します。
      </footer>
    </div>
  );
}
