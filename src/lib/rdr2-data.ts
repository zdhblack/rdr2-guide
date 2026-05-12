import type { GameGuide } from "@/types/guide";
import { chapter1 } from "./chapters/chapter-1";
import { chapter2 } from "./chapters/chapter-2";
import { chapter3 } from "./chapters/chapter-3";
import { chapter4 } from "./chapters/chapter-4";
import { chapter5 } from "./chapters/chapter-5";
import { chapter6 } from "./chapters/chapter-6";
import { epilogue } from "./chapters/epilogue";

export const rdr2Guide: GameGuide = {
  slug: "rdr2",
  title: "荒野大镖客：救赎2",
  titleEn: "Red Dead Redemption 2",
  description:
    "由 Rockstar Games 开发的开放世界西部动作冒险游戏。扮演亡命之徒亚瑟·摩根，在美国西部的末日黄昏中，为生存与自由而战。",
  coverImage: "/images/rdr2/cover.jpg",
  chapters: [chapter1, chapter2, chapter3, chapter4, chapter5, chapter6, epilogue],
};

export function getChapter(chapterSlug: string) {
  return rdr2Guide.chapters.find((c) => c.slug === chapterSlug);
}

export function getMission(chapterSlug: string, missionSlug: string) {
  const chapter = getChapter(chapterSlug);
  if (!chapter) return null;
  return chapter.missions.find((m) => m.slug === missionSlug) ?? null;
}

export function getAllChapterSlugs() {
  return rdr2Guide.chapters.map((c) => c.slug);
}

export function getAllMissionSlugs() {
  return rdr2Guide.chapters.flatMap((c) =>
    c.missions.map((m) => ({ chapter: c.slug, mission: m.slug }))
  );
}
