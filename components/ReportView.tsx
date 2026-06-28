import { CopyNoteButton } from "@/components/CopyNoteButton";
import { CalorieChart, PfcChart, WeightChart } from "@/components/ReportCharts";
import { SectionHeading } from "@/components/SectionHeading";
import { demoReport } from "@/lib/demo-data";

export function ReportView() {
  const { month, stats, note } = demoReport;

  return (
    <div>
      <div className="rounded-[22px] bg-linear-to-br from-sage to-[#4a7560] px-[34px] pt-[34px] pb-[30px] text-white">
        <div className="text-[13px] font-semibold tracking-[0.1em] opacity-85">
          DIET MONTHLY REPORT
        </div>
        <h1 className="mt-1.5 mb-0.5 text-[30px] font-extrabold tracking-[0.02em] max-[680px]:text-2xl">
          {month} ダイエット記録
        </h1>
        <div className="text-sm opacity-90">あすけん・InBody のデータから自動作成</div>

        <div className="mt-[22px] grid grid-cols-3 gap-3.5 max-[680px]:grid-cols-2">
          <div className="rounded-[14px] bg-white/14 px-4 py-3.5 backdrop-blur-[4px]">
            <div className="text-xs opacity-85">体重</div>
            <div className="mt-0.5 text-[26px] leading-[1.2] font-extrabold">
              {stats.weight.value}
              <small className="text-sm font-semibold opacity-90">{stats.weight.unit}</small>
            </div>
            <div className="mt-0.5 text-xs font-bold text-[#bdf0c9]">
              ▼ {stats.weight.delta}kg
            </div>
          </div>
          <div className="rounded-[14px] bg-white/14 px-4 py-3.5 backdrop-blur-[4px]">
            <div className="text-xs opacity-85">体脂肪率</div>
            <div className="mt-0.5 text-[26px] leading-[1.2] font-extrabold">
              {stats.bodyFat.value}
              <small className="text-sm font-semibold opacity-90">{stats.bodyFat.unit}</small>
            </div>
            <div className="mt-0.5 text-xs font-bold text-[#bdf0c9]">
              ▼ {stats.bodyFat.delta}%
            </div>
          </div>
          <div className="rounded-[14px] bg-white/14 px-4 py-3.5 backdrop-blur-[4px] max-[680px]:col-span-2">
            <div className="text-xs opacity-85">筋肉量</div>
            <div className="mt-0.5 text-[26px] leading-[1.2] font-extrabold">
              {stats.muscle.value}
              <small className="text-sm font-semibold opacity-90">{stats.muscle.unit}</small>
            </div>
            <div className="mt-0.5 text-xs font-bold text-[#ffd9c2]">
              ▲ {stats.muscle.delta}kg
            </div>
          </div>
        </div>
      </div>

      <section className="mt-[18px] rounded-[18px] border border-line bg-card p-6">
        <SectionHeading>体重・体脂肪率の推移</SectionHeading>
        <p className="mb-4 text-[13px] text-muted">
          InBodyの記録を取り込むと、毎月この折れ線グラフが自動で描かれます。
        </p>
        <WeightChart />
      </section>

      <div className="mt-[18px] grid grid-cols-2 gap-[18px] max-[680px]:grid-cols-1">
        <section className="rounded-[18px] border border-line bg-card p-6">
          <SectionHeading>摂取 : 消費カロリー</SectionHeading>
          <p className="mb-4 text-[13px] text-muted">あすけんの記録から週ごとに集計。</p>
          <CalorieChart />
        </section>
        <section className="rounded-[18px] border border-line bg-card p-6">
          <SectionHeading>栄養バランス（PFC）</SectionHeading>
          <p className="mb-4 text-[13px] text-muted">タンパク質・脂質・炭水化物の平均比率。</p>
          <PfcChart />
        </section>
      </div>

      <article className="mt-[18px] overflow-hidden rounded-[18px] border border-line bg-card">
        <div className="flex items-center gap-2.5 border-b border-line bg-sage-soft px-6 py-3.5">
          <span className="text-[15px] font-extrabold text-sage">note 記事（自動生成）</span>
          <span className="ml-auto rounded-full bg-clay px-2.5 py-1 text-[11px] font-bold text-white">
            AIが下書きを作成
          </span>
        </div>
        <div className="px-[30px] py-[26px]">
          <h3 className="mb-3.5 text-[22px] leading-normal font-extrabold">{note.title}</h3>
          {note.paragraphs.map((p, i) => (
            <p
              key={i}
              className={`mb-3.5 text-[15px] ${p.lead ? "font-bold text-sage" : ""}`}
            >
              {p.text}
            </p>
          ))}
          <CopyNoteButton
            title={note.title}
            paragraphs={note.paragraphs.map((p) => p.text)}
          />
        </div>
      </article>
    </div>
  );
}
