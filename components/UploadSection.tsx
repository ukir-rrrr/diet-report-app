"use client";

import { useState } from "react";

type UploadKey = "asuken" | "inbody" | "excel";

type UploadItem = {
  key: UploadKey;
  icon: string;
  name: string;
  description: string;
};

const uploadItems: UploadItem[] = [
  {
    key: "asuken",
    icon: "🍽️",
    name: "あすけん",
    description: "食事・カロリーの記録\n(CSV / Excel)",
  },
  {
    key: "inbody",
    icon: "⚖️",
    name: "InBody",
    description: "体重・体脂肪・筋肉量\n(CSV / PDF)",
  },
  {
    key: "excel",
    icon: "📊",
    name: "Excel",
    description: "ご自身の記録\n(Excel)",
  },
];

type UploadSectionProps = {
  onMakeReport: () => void;
};

function StepBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex size-[22px] items-center justify-center rounded-full bg-sage text-[13px] text-white">
      {children}
    </span>
  );
}

export function UploadSection({ onMakeReport }: UploadSectionProps) {
  const [files, setFiles] = useState<Partial<Record<UploadKey, string>>>({});

  function handlePick(key: UploadKey, fileList: FileList | null) {
    if (!fileList?.length) return;
    setFiles((prev) => ({ ...prev, [key]: fileList[0].name }));
  }

  return (
    <section className="rounded-[18px] border border-line bg-card p-6">
      <div className="mb-3.5 inline-flex items-center gap-2 text-[13px] font-extrabold text-sage">
        <StepBadge>1</StepBadge>
        データを取り込む
      </div>
      <p className="mb-4 text-[13px] text-muted">
        あすけん・InBody・Excelから書き出した記録をアップロードしてください。
      </p>

      <div className="grid grid-cols-3 gap-3.5 max-[680px]:grid-cols-1">
        {uploadItems.map(({ key, icon, name, description }) => {
          const filled = Boolean(files[key]);

          return (
            <label
              key={key}
              className={`cursor-pointer rounded-[14px] border-2 border-dashed px-4 py-5 text-center transition-[border-color,background] duration-150 ease-in-out ${
                filled
                  ? "border-solid border-sage bg-sage-soft"
                  : "border-line bg-[#fcfcfa] hover:border-sage hover:bg-sage-soft"
              }`}
            >
              <input
                type="file"
                className="hidden"
                onChange={(e) => handlePick(key, e.target.files)}
              />
              <div className="text-[26px] leading-none">{icon}</div>
              <div className="mt-2 mb-0.5 text-sm font-extrabold">{name}</div>
              {!filled && (
                <div className="text-[11.5px] leading-normal whitespace-pre-line text-muted">
                  {description}
                </div>
              )}
              {filled && (
                <div className="mt-1.5 text-[11.5px] font-bold text-sage">✓ {files[key]}</div>
              )}
            </label>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onMakeReport}
        className="mt-4 flex w-full cursor-pointer items-center justify-center rounded-xl bg-sage px-4 py-[15px] text-[15px] font-extrabold text-white transition-[transform,background,opacity] duration-[120ms] ease-in-out hover:-translate-y-px hover:bg-[#4a7560] active:opacity-85"
      >
        <span className="mr-2 inline-flex size-[22px] items-center justify-center rounded-full bg-white/25 text-[13px]">
          2
        </span>
        レポートを作成する
      </button>
    </section>
  );
}
