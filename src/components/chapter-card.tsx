import Link from "next/link";
import { ChevronRight, MapPin } from "lucide-react";
import type { Chapter } from "@/types/guide";

const chapterColors: Record<string, string> = {
  "chapter-1": "border-l-blue-400",
  "chapter-2": "border-l-green-400",
  "chapter-3": "border-l-yellow-400",
  "chapter-4": "border-l-purple-400",
  "chapter-5": "border-l-orange-400",
  "chapter-6": "border-l-red-400",
  epilogue: "border-l-gold",
};

export function ChapterCard({ chapter, index }: { chapter: Chapter; index: number }) {
  const borderColor = chapterColors[chapter.slug] ?? "border-l-dust";

  return (
    <Link
      href={`/guides/rdr2/${chapter.slug}`}
      className={`group block rounded-lg border border-leather bg-ink-light/50 hover:bg-leather/30 transition-all duration-200 border-l-4 ${borderColor}`}
    >
      <div className="p-5">
        {/* Chapter number */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-mono text-dust/50 uppercase tracking-widest">
            {chapter.slug === "epilogue" ? "Epilogue" : `Chapter ${index + 1}`}
          </span>
          <ChevronRight className="h-4 w-4 text-dust/30 group-hover:text-gold transition-colors" />
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-parchment group-hover:text-gold transition-colors mb-1">
          {chapter.title}
        </h3>
        <p className="text-sm text-gold/70 mb-3">{chapter.subtitle}</p>

        {/* Description */}
        <p className="text-sm text-dust/60 leading-relaxed line-clamp-2 mb-4">
          {chapter.description}
        </p>

        {/* Footer info */}
        <div className="flex items-center justify-between text-xs text-dust/40">
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {chapter.location}
          </span>
          <span>{chapter.missions.length} 个任务</span>
        </div>
      </div>
    </Link>
  );
}
