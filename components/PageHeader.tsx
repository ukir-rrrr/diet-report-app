import Link from "next/link";

type PageHeaderProps = {
  active: "demo" | "upload";
};

const tagClass =
  "inline-block rounded-full px-3 py-[5px] text-xs font-bold tracking-[0.08em]";

export function PageHeader({ active }: PageHeaderProps) {
  return (
    <div className="mb-[18px] flex flex-wrap items-center gap-2.5">
      {active === "demo" ? (
        <span className={`${tagClass} bg-clay-soft text-clay`}>HOME</span>
      ) : (
        <Link
          href="/"
          className={`${tagClass} bg-clay-soft text-clay transition-opacity hover:opacity-80`}
        >
          HOME
        </Link>
      )}

      {active === "upload" ? (
        <span className={`${tagClass} bg-sage-soft text-sage`}>データを取り込む</span>
      ) : (
        <Link
          href="/upload"
          className={`${tagClass} border border-line bg-card text-sage transition-colors hover:border-sage hover:bg-sage-soft`}
        >
          データを取り込む
        </Link>
      )}
    </div>
  );
}
