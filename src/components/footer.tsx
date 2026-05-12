import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-leather bg-ink mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="text-gold font-bold text-lg mb-2">荒野攻略站</div>
            <p className="text-sm text-dust/60 leading-relaxed">
              最全面的单机游戏攻略平台。
              <br />
              高质量攻略、互动工具、进度追踪。
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-dust mb-3">攻略导航</h3>
            <ul className="space-y-2 text-sm">
              <FooterLink href="/guides/rdr2">荒野大镖客2 主线攻略</FooterLink>
              <FooterLink href="#">收集品地图</FooterLink>
              <FooterLink href="#">武器数据库</FooterLink>
              <FooterLink href="#">成就指南</FooterLink>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-sm font-semibold text-dust mb-3">关于</h3>
            <ul className="space-y-2 text-sm">
              <FooterLink href="#">关于我们</FooterLink>
              <FooterLink href="#">联系方式</FooterLink>
              <FooterLink href="#">隐私政策</FooterLink>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-leather text-center text-xs text-dust/40">
          © {new Date().getFullYear()} 荒野攻略站. 本站与 Rockstar Games 无关。
          游戏素材版权归原作者所有。
        </div>
      </div>
    </footer>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className="text-dust/60 hover:text-gold transition-colors"
      >
        {children}
      </Link>
    </li>
  );
}
