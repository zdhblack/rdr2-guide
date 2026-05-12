import Link from "next/link";
import { ChevronRight, BookOpen, Map, Target, Trophy } from "lucide-react";
import { rdr2Guide } from "@/lib/rdr2-data";

export default function HomePage() {
  const totalMissions = rdr2Guide.chapters.reduce(
    (sum, c) => sum + c.missions.length,
    0
  );

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-leather">
        <div className="absolute inset-0 bg-gradient-to-b from-crimson/10 via-ink to-ink" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="inline-flex items-center rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-medium text-gold">
                攻略持续更新中
              </span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-parchment sm:text-5xl lg:text-6xl">
              <span className="text-gold">荒野大镖客</span>
              <br />
              救赎 2 攻略
            </h1>
            <p className="mt-4 text-lg text-dust/70 leading-relaxed max-w-lg">
              {rdr2Guide.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/guides/rdr2"
                className="inline-flex items-center gap-2 rounded-lg bg-crimson px-5 py-2.5 text-sm font-semibold text-parchment hover:bg-crimson-light transition-colors"
              >
                开始阅读攻略
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link
                href="/guides/rdr2#chapters"
                className="inline-flex items-center gap-2 rounded-lg border border-leather px-5 py-2.5 text-sm font-semibold text-dust hover:text-gold hover:border-gold/40 transition-colors"
              >
                浏览章节目录
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-leather bg-ink-light/30">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <StatCard
              icon={<BookOpen className="h-5 w-5" />}
              value={`${rdr2Guide.chapters.length}`}
              label="主线章节"
            />
            <StatCard
              icon={<Target className="h-5 w-5" />}
              value={`${totalMissions}`}
              label="主线任务"
            />
            <StatCard
              icon={<Trophy className="h-5 w-5" />}
              value="100%"
              label="金牌攻略覆盖"
            />
            <StatCard
              icon={<Map className="h-5 w-5" />}
              value="即将上线"
              label="互动地图"
            />
          </div>
        </div>
      </section>

      {/* Quick Start */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-parchment mb-2">快速开始</h2>
        <p className="text-sm text-dust/60 mb-8">
          选择一个章节开始你的西部之旅
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rdr2Guide.chapters.map((chapter, index) => (
            <Link
              key={chapter.slug}
              href={`/guides/rdr2/${chapter.slug}`}
              className="group rounded-lg border border-leather bg-ink-light/30 p-5 hover:bg-leather/20 hover:border-gold/20 transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-dust/40 uppercase">
                  {chapter.slug === "epilogue"
                    ? "Epilogue"
                    : `Chapter ${index + 1}`}
                </span>
                <span className="text-xs text-dust/40">
                  {chapter.missions.length} 任务
                </span>
              </div>
              <h3 className="font-bold text-parchment group-hover:text-gold transition-colors">
                {chapter.title}
              </h3>
              <p className="text-xs text-gold/60 mt-0.5">{chapter.subtitle}</p>
              <p className="text-xs text-dust/50 mt-2 line-clamp-2">
                {chapter.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Features preview */}
      <section className="border-t border-leather bg-ink-light/20">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-parchment mb-8 text-center">
            不只是攻略
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            <FeatureCard
              icon="🗺️"
              title="互动地图"
              description="标记收集品、传说动物、藏宝图位置。自定义标记，追踪探索进度。"
              status="即将上线"
            />
            <FeatureCard
              icon="✅"
              title="进度追踪"
              description="Checklist 式追踪你的游戏完成度。支持云同步，跨设备查看。"
              status="即将上线"
            />
            <FeatureCard
              icon="🏆"
              title="金牌挑战"
              description="每个任务的金牌达成条件和详细攻略，助你 100% 完美通关。"
              status="已上线"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-leather/50 bg-ink p-4">
      <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-crimson/20 text-gold">
        {icon}
      </div>
      <div>
        <div className="text-lg font-bold text-parchment">{value}</div>
        <div className="text-xs text-dust/50">{label}</div>
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  status,
}: {
  icon: string;
  title: string;
  description: string;
  status: string;
}) {
  return (
    <div className="rounded-lg border border-leather bg-ink p-6 text-center">
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="font-bold text-parchment mb-1">{title}</h3>
      <p className="text-xs text-dust/50 leading-relaxed mb-3">{description}</p>
      <span
        className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${
          status === "已上线"
            ? "bg-sage/20 text-sage"
            : "bg-gold/10 text-gold/70"
        }`}
      >
        {status}
      </span>
    </div>
  );
}
