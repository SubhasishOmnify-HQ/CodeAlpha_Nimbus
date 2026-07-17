"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MessageSquare, BookOpen, BarChart3, ShieldCheck, Sun, Moon, Cloud } from "lucide-react";
import { NimbusMark } from "./nimbus-mark";
import { useTheme } from "./theme-provider";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/chat", label: "Ask Nimbus", icon: MessageSquare },
  { href: "/faqs", label: "FAQ Library", icon: BookOpen },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin", label: "Admin", icon: ShieldCheck },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();

  return (
    <div className="flex min-h-screen w-full">
      <aside className="hidden md:flex w-60 shrink-0 flex-col border-r border-(--color-border) bg-(--color-surface) px-4 py-5">
        <Link href="/" className="flex items-center gap-2 px-2 mb-8">
          <NimbusMark size={26} />
          <span className="font-display font-semibold text-[17px] tracking-tight text-(--color-ink)">
            Nimbus
          </span>
        </Link>

        <nav className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-center gap-3 rounded-lg px-3 py-2 text-[14px] font-medium transition-colors ${
                  active
                    ? "bg-(--color-signal-soft) text-(--color-signal)"
                    : "text-(--color-ink-muted) hover:bg-(--color-border-soft) hover:text-(--color-ink)"
                }`}
              >
                <Icon size={17} strokeWidth={2} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto flex flex-col gap-3 pt-6">
          <div className="flex items-center gap-2 rounded-lg border border-(--color-border) bg-(--color-bg) px-3 py-2">
            <Cloud size={14} className="text-(--color-sync)" />
            <span className="font-mono text-[11px] text-(--color-ink-muted)">All systems synced</span>
          </div>
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-[14px] font-medium text-(--color-ink-muted) hover:bg-(--color-border-soft) hover:text-(--color-ink) transition-colors"
          >
            {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
            {theme === "light" ? "Dark mode" : "Light mode"}
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="md:hidden flex items-center justify-between border-b border-(--color-border) bg-(--color-surface) px-4 py-3">
          <Link href="/" className="flex items-center gap-2">
            <NimbusMark size={22} />
            <span className="font-display font-semibold text-[15px]">Nimbus</span>
          </Link>
          <button onClick={toggle} aria-label="Toggle theme" className="p-2">
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </header>

        <nav className="md:hidden flex items-center gap-1 overflow-x-auto border-b border-(--color-border) bg-(--color-surface) px-2 py-2">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium ${
                  active ? "bg-(--color-signal-soft) text-(--color-signal)" : "text-(--color-ink-muted)"
                }`}
              >
                <Icon size={14} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
