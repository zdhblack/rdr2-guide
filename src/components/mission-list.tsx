import Link from "next/link";
import { ChevronRight, Medal, Lightbulb } from "lucide-react";
import type { Mission } from "@/types/guide";

export function MissionList({
  missions,
  chapterSlug,
}: {
  missions: Mission[];
  chapterSlug: string;
}) {
  return (
    <div className="space-y-3">
      {missions.map((mission, index) => (
        <MissionItem
          key={mission.slug}
          mission={mission}
          chapterSlug={chapterSlug}
          index={index}
        />
      ))}
    </div>
  );
}

function MissionItem({
  mission,
  chapterSlug,
  index,
}: {
  mission: Mission;
  chapterSlug: string;
  index: number;
}) {
  return (
    <Link
      href={`/guides/rdr2/${chapterSlug}/${mission.slug}`}
      className="group block rounded-lg border border-leather/60 bg-ink-light/30 hover:bg-leather/20 hover:border-leather transition-all duration-200"
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            {/* Mission number + title */}
            <div className="flex items-center gap-2 mb-1.5">
              <span className="flex-shrink-0 flex items-center justify-center h-6 w-6 rounded-full bg-leather/50 text-xs font-mono text-dust/60">
                {index + 1}
              </span>
              <h4 className="text-sm font-semibold text-parchment group-hover:text-gold transition-colors truncate">
                {mission.title}
              </h4>
            </div>

            {/* Description */}
            <p className="text-xs text-dust/50 leading-relaxed line-clamp-2 ml-8">
              {mission.description}
            </p>

            {/* Tags */}
            <div className="flex items-center gap-3 mt-2 ml-8">
              {mission.goldMedalRequirements &&
                mission.goldMedalRequirements.length > 0 && (
                  <span className="flex items-center gap-1 text-[10px] text-gold/60">
                    <Medal className="h-3 w-3" />
                    {mission.goldMedalRequirements.length} 项金牌要求
                  </span>
                )}
              {mission.tips && mission.tips.length > 0 && (
                <span className="flex items-center gap-1 text-[10px] text-sage/60">
                  <Lightbulb className="h-3 w-3" />
                  {mission.tips.length} 条提示
                </span>
              )}
            </div>
          </div>

          <ChevronRight className="h-4 w-4 text-dust/20 group-hover:text-gold/60 transition-colors flex-shrink-0 mt-1" />
        </div>
      </div>
    </Link>
  );
}
