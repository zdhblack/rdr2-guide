import Link from "next/link";
import { Menu } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-leather bg-ink/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-9 w-9 items-center justify-center rounded border border-gold/40 bg-crimson text-gold font-bold text-lg transition-colors group-hover:border-gold group-hover:bg-crimson-light">
            R
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-bold text-gold tracking-wide">
              荒野攻略站
            </div>
            <div className="text-[10px] text-dust/60 tracking-widest uppercase">
              Game Guide Hub
            </div>
          </div>
        </Link>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-1">
          <NavLink href="/guides/rdr2">主线攻略</NavLink>
          <NavLink href="/guides/rdr2#chapters">章节目录</NavLink>
          <NavLink href="#">收集地图</NavLink>
          <NavLink href="#">武器图鉴</NavLink>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden flex items-center justify-center h-10 w-10 rounded text-dust hover:text-gold hover:bg-leather/50 transition-colors"
          aria-label="打开菜单"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="px-3 py-2 text-sm text-dust/80 hover:text-gold transition-colors rounded hover:bg-leather/30"
    >
      {children}
    </Link>
  );
}
