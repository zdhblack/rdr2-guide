import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { rdr2Guide, getChapter } from "@/lib/rdr2-data";
import { MissionList } from "@/components/mission-list";
import { Breadcrumb } from "@/components/breadcrumb";
import { MapPin, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

interface PageProps {
  params: Promise<{ chapter: string }>;
}

export async function generateStaticParams() {
  return rdr2Guide.chapters.map((c) => ({ chapter: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { chapter: chapterSlug } = await params;
  const chapter = getChapter(chapterSlug);
  if (!chapter) return {};

  return {
    title: `${chapter.title} — 荒野大镖客2攻略`,
    description: chapter.description,
  };
}

export default async function ChapterPage({ params }: PageProps) {
  const { chapter: chapterSlug } = await params;
  const chapter = getChapter(chapterSlug);

  if (!chapter) {
    notFound();
  }

  const chapterIndex = rdr2Guide.chapters.findIndex(
    (c) => c.slug === chapterSlug
  );
  const prevChapter = chapterIndex > 0 ? rdr2Guide.chapters[chapterIndex - 1] : null;
  const nextChapter =
    chapterIndex < rdr2Guide.chapters.length - 1
      ? rdr2Guide.chapters[chapterIndex + 1]
      : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[
          { label: "攻略", href: "/" },
          { label: "荒野大镖客2", href: "/guides/rdr2" },
          { label: chapter.title },
        ]}
      />

      {/* Chapter header */}
      <div className="mb-10">
        <span className="text-xs font-mono text-dust/40 uppercase tracking-widest">
          {chapter.slug === "epilogue"
            ? "Epilogue"
            : `Chapter ${chapterIndex + 1}`}
        </span>
        <h1 className="text-3xl font-bold text-parchment sm:text-4xl mt-2 mb-2">
          {chapter.title}
        </h1>
        <p className="text-lg text-gold/70 mb-4">{chapter.subtitle}</p>
        <p className="text-dust/60 leading-relaxed">{chapter.description}</p>

        <div className="flex flex-wrap gap-4 mt-6 text-sm text-dust/50">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4" />
            {chapter.location}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            {chapter.missions.length} 个主线任务
          </span>
        </div>
      </div>

      {/* Mission list */}
      <section>
        <h2 className="text-lg font-bold text-parchment mb-4 flex items-center gap-2">
          <span className="h-1 w-5 rounded-full bg-gold" />
          任务列表
        </h2>

        <MissionList missions={chapter.missions} chapterSlug={chapterSlug} />
      </section>

      {/* Chapter navigation */}
      <nav className="mt-12 grid grid-cols-2 gap-4">
        {prevChapter ? (
          <Link
            href={`/guides/rdr2/${prevChapter.slug}`}
            className="group flex items-center gap-2 rounded-lg border border-leather p-4 hover:border-gold/30 transition-colors"
          >
            <ChevronLeft className="h-5 w-5 text-dust/40 group-hover:text-gold transition-colors" />
            <div className="min-w-0">
              <div className="text-xs text-dust/40">上一章</div>
              <div className="text-sm font-semibold text-parchment group-hover:text-gold transition-colors truncate">
                {prevChapter.title}
              </div>
            </div>
          </Link>
        ) : (
          <div />
        )}
        {nextChapter ? (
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
            <ChevronRight className="h-5 w-5 text-dust/40 group-hover:text-gold transition-colors" />
          </Link>
        ) : (
          <div />
        )}
      </nav>
    </div>
  );
}
