import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  rdr2Guide,
  getChapter,
  getMission,
  getAllMissionSlugs,
} from "@/lib/rdr2-data";
import { Breadcrumb } from "@/components/breadcrumb";
import { Walkthrough } from "@/components/walkthrough";
import {
  Medal,
  Lightbulb,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
} from "lucide-react";

interface PageProps {
  params: Promise<{ chapter: string; mission: string }>;
}

export async function generateStaticParams() {
  return getAllMissionSlugs();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { chapter: chapterSlug, mission: missionSlug } = await params;
  const chapter = getChapter(chapterSlug);
  const mission = getMission(chapterSlug, missionSlug);
  if (!chapter || !mission) return {};

  return {
    title: `${mission.title} — ${chapter.title} | 荒野大镖客2攻略`,
    description: mission.description,
  };
}

export default async function MissionPage({ params }: PageProps) {
  const { chapter: chapterSlug, mission: missionSlug } = await params;
  const chapter = getChapter(chapterSlug);
  const mission = getMission(chapterSlug, missionSlug);

  if (!chapter || !mission) {
    notFound();
  }

  const missionIndex = chapter.missions.findIndex(
    (m) => m.slug === missionSlug
  );
  const prevMission =
    missionIndex > 0 ? chapter.missions[missionIndex - 1] : null;
  const nextMission =
    missionIndex < chapter.missions.length - 1
      ? chapter.missions[missionIndex + 1]
      : null;

  // Find next chapter's first mission if this is the last mission
  const chapterIndex = rdr2Guide.chapters.findIndex(
    (c) => c.slug === chapterSlug
  );
  const nextChapter =
    !nextMission && chapterIndex < rdr2Guide.chapters.length - 1
      ? rdr2Guide.chapters[chapterIndex + 1]
      : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[
          { label: "攻略", href: "/" },
          { label: "荒野大镖客2", href: "/guides/rdr2" },
          { label: chapter.title, href: `/guides/rdr2/${chapterSlug}` },
          { label: mission.title },
        ]}
      />

      {/* Mission header */}
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-mono text-dust/40 uppercase tracking-widest">
            {chapter.slug === "epilogue"
              ? "Epilogue"
              : `Chapter ${chapterIndex + 1}`}{" "}
            · Mission {missionIndex + 1}/{chapter.missions.length}
          </span>
        </div>
        <h1 className="text-3xl font-bold text-parchment sm:text-4xl mb-3">
          {mission.title}
        </h1>
        <p className="text-dust/60 leading-relaxed text-lg">
          {mission.description}
        </p>
      </div>

      {/* Gold medal requirements */}
      {mission.goldMedalRequirements &&
        mission.goldMedalRequirements.length > 0 && (
          <section className="mb-8 rounded-lg border border-gold/20 bg-gold/5 p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold text-gold mb-4">
              <Medal className="h-5 w-5" />
              金牌达成条件
            </h2>
            <ul className="space-y-2">
              {mission.goldMedalRequirements.map((req, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <span className="flex-shrink-0 flex items-center justify-center h-5 w-5 rounded-full border border-gold/30 text-[10px] text-gold/70 font-mono mt-0.5">
                    {i + 1}
                  </span>
                  <span className="text-parchment/80">{req}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-start gap-2 text-xs text-dust/50">
              <AlertCircle className="h-3.5 w-3.5 flex-shrink-0 mt-0.5" />
              <span>
                金牌挑战可以在通关后通过任务重放来单独完成，不需要一次性达成所有条件。
              </span>
            </div>
          </section>
        )}

      {/* Tips */}
      {mission.tips && mission.tips.length > 0 && (
        <section className="mb-8 rounded-lg border border-sage/20 bg-sage/5 p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold text-sage mb-4">
            <Lightbulb className="h-5 w-5" />
            实用提示
          </h2>
          <ul className="space-y-2">
            {mission.tips.map((tip, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-parchment/70"
              >
                <span className="text-sage mt-0.5">💡</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Mission walkthrough */}
      {mission.walkthrough && mission.walkthrough.length > 0 ? (
        <Walkthrough steps={mission.walkthrough} />
      ) : (
        <section className="mb-10 rounded-lg border border-leather bg-ink-light/20 p-6">
          <h2 className="text-lg font-bold text-parchment mb-3">详细流程</h2>
          <p className="text-sm text-dust/50">
            详细图文攻略正在编写中，敬请期待...
          </p>
        </section>
      )}

      {/* Navigation */}
      <nav className="mt-12 grid grid-cols-2 gap-4">
        {prevMission ? (
          <Link
            href={`/guides/rdr2/${chapterSlug}/${prevMission.slug}`}
            className="group flex items-center gap-2 rounded-lg border border-leather p-4 hover:border-gold/30 transition-colors"
          >
            <ChevronLeft className="h-5 w-5 text-dust/40 group-hover:text-gold transition-colors flex-shrink-0" />
            <div className="min-w-0">
              <div className="text-xs text-dust/40">上一个任务</div>
              <div className="text-sm font-semibold text-parchment group-hover:text-gold transition-colors truncate">
                {prevMission.title}
              </div>
            </div>
          </Link>
        ) : (
          <Link
            href={`/guides/rdr2/${chapterSlug}`}
            className="group flex items-center gap-2 rounded-lg border border-leather p-4 hover:border-gold/30 transition-colors"
          >
            <ChevronLeft className="h-5 w-5 text-dust/40 group-hover:text-gold transition-colors flex-shrink-0" />
            <div className="min-w-0">
              <div className="text-xs text-dust/40">返回章节</div>
              <div className="text-sm font-semibold text-parchment group-hover:text-gold transition-colors truncate">
                {chapter.title}
              </div>
            </div>
          </Link>
        )}
        {nextMission ? (
          <Link
            href={`/guides/rdr2/${chapterSlug}/${nextMission.slug}`}
            className="group flex items-center justify-end gap-2 rounded-lg border border-leather p-4 hover:border-gold/30 transition-colors text-right"
          >
            <div className="min-w-0">
              <div className="text-xs text-dust/40">下一个任务</div>
              <div className="text-sm font-semibold text-parchment group-hover:text-gold transition-colors truncate">
                {nextMission.title}
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-dust/40 group-hover:text-gold transition-colors flex-shrink-0" />
          </Link>
        ) : nextChapter ? (
          <Link
            href={`/guides/rdr2/${nextChapter.slug}`}
            className="group flex items-center justify-end gap-2 rounded-lg border border-leather p-4 hover:border-gold/30 transition-colors text-right"
          >
            <div className="min-w-0">
              <div className="text-xs text-dust/40">下一章</div>
              <div className="text-sm font-semibold text-parchment group-hover:text-gold transition-colors truncate">
                {nextChapter.title}
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-dust/40 group-hover:text-gold transition-colors flex-shrink-0" />
          </Link>
        ) : (
          <div className="flex items-center justify-end rounded-lg border border-gold/20 bg-gold/5 p-4 text-right">
            <div>
              <div className="text-xs text-gold/60">🎉 恭喜通关！</div>
              <div className="text-sm font-semibold text-gold">
                故事到此结束
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}
