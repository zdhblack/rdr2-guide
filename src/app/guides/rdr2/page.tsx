import type { Metadata } from "next";
import { rdr2Guide } from "@/lib/rdr2-data";
import { ChapterCard } from "@/components/chapter-card";
import { Breadcrumb } from "@/components/breadcrumb";

export const metadata: Metadata = {
  title: "荒野大镖客2 主线攻略 — 全章节任务流程",
  description:
    "荒野大镖客2（RDR2）完整主线攻略，包含6个章节和尾声的全部任务流程、金牌挑战条件和实用技巧。",
};

export default function RDR2GuidePage() {
  const totalMissions = rdr2Guide.chapters.reduce(
    (sum, c) => sum + c.missions.length,
    0
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[
          { label: "攻略", href: "/" },
          { label: "荒野大镖客2" },
        ]}
      />

      {/* Game header */}
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-mono text-dust/40 uppercase tracking-widest">
            Red Dead Redemption 2
          </span>
        </div>
        <h1 className="text-3xl font-bold text-parchment sm:text-4xl mb-3">
          {rdr2Guide.title}
          <span className="text-gold"> 主线攻略</span>
        </h1>
        <p className="text-dust/60 leading-relaxed max-w-2xl">
          {rdr2Guide.description}
        </p>

        {/* Quick stats */}
        <div className="flex flex-wrap gap-4 mt-6 text-sm">
          <div className="rounded-lg border border-leather bg-ink-light/30 px-4 py-2">
            <span className="text-dust/50">章节</span>{" "}
            <span className="font-bold text-parchment">
              {rdr2Guide.chapters.length}
            </span>
          </div>
          <div className="rounded-lg border border-leather bg-ink-light/30 px-4 py-2">
            <span className="text-dust/50">任务</span>{" "}
            <span className="font-bold text-parchment">{totalMissions}</span>
          </div>
          <div className="rounded-lg border border-leather bg-ink-light/30 px-4 py-2">
            <span className="text-dust/50">预计时长</span>{" "}
            <span className="font-bold text-parchment">50-80 小时</span>
          </div>
        </div>
      </div>

      {/* Chapter list */}
      <section id="chapters">
        <h2 className="text-xl font-bold text-parchment mb-6 flex items-center gap-2">
          <span className="h-1 w-6 rounded-full bg-gold" />
          章节目录
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rdr2Guide.chapters.map((chapter, index) => (
            <ChapterCard key={chapter.slug} chapter={chapter} index={index} />
          ))}
        </div>
      </section>

      {/* Tips section */}
      <section className="mt-16 rounded-lg border border-leather bg-ink-light/20 p-6 sm:p-8">
        <h2 className="text-lg font-bold text-gold mb-4">
          📌 开始前的建议
        </h2>
        <ul className="space-y-3 text-sm text-dust/70 leading-relaxed">
          <li className="flex items-start gap-2">
            <span className="text-gold mt-0.5">•</span>
            <span>
              <strong className="text-parchment">慢慢享受</strong> —
              这是一个注重氛围和叙事的游戏。不要急着赶主线，花时间探索世界。
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-gold mt-0.5">•</span>
            <span>
              <strong className="text-parchment">第二章是黄金时期</strong> —
              很多玩家认为第二章是自由度最高的时候，适合做支线和收集。
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-gold mt-0.5">•</span>
            <span>
              <strong className="text-parchment">荣誉值很重要</strong> —
              你的选择会影响剧情走向和结局。善恶有报，字面意义上的。
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-gold mt-0.5">•</span>
            <span>
              <strong className="text-parchment">手动存档</strong> —
              金牌挑战可以之后单独重做，但关键剧情选择前建议手动存档。
            </span>
          </li>
        </ul>
      </section>
    </div>
  );
}
