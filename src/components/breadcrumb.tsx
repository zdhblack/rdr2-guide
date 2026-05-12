import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav
      aria-label="面包屑导航"
      className="flex items-center gap-1 text-xs text-dust/50 mb-6 overflow-x-auto"
    >
      <Link
        href="/"
        className="flex items-center gap-1 hover:text-gold transition-colors flex-shrink-0"
      >
        <Home className="h-3 w-3" />
        <span>首页</span>
      </Link>

      {items.map((item, index) => (
        <span key={index} className="flex items-center gap-1 flex-shrink-0">
          <ChevronRight className="h-3 w-3 text-dust/30" />
          {item.href ? (
            <Link
              href={item.href}
              className="hover:text-gold transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-dust/70">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
