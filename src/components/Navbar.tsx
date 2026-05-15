import { Link, useRouterState } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { motion } from "framer-motion";

const links = [
  { to: "/", key: "home" as const },
  { to: "/dashboard", key: "dashboard" as const },
  { to: "/alerts", key: "alerts" as const },
  { to: "/prayer", key: "prayer" as const },
  { to: "/dua", key: "dua" as const },
  { to: "/about", key: "about" as const },
];

export function Navbar() {
  const { tr, lang, setLang } = useI18n();
  const path = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="glass-strong border-b border-border/40">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-emerald glow-emerald">
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-cream" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="2" fill="currentColor" />
                <circle cx="5" cy="6" r="1.5" fill="currentColor" />
                <circle cx="19" cy="6" r="1.5" fill="currentColor" />
                <circle cx="5" cy="18" r="1.5" fill="currentColor" />
                <circle cx="19" cy="18" r="1.5" fill="currentColor" />
                <line x1="12" y1="12" x2="5" y2="6" />
                <line x1="12" y1="12" x2="19" y2="6" />
                <line x1="12" y1="12" x2="5" y2="18" />
                <line x1="12" y1="12" x2="19" y2="18" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="font-display text-lg font-semibold tracking-tight">Ummah Mesh</div>
              <div className="arabic text-[11px] text-gold/80">شبكة الأمة</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => {
              const active = path === l.to;
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className="relative px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-md bg-primary/15 ring-1 ring-primary/30"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className={`relative ${active ? "text-foreground" : ""}`}>{tr(l.key)}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="glass flex items-center rounded-full p-0.5 text-xs font-medium">
              <button
                onClick={() => setLang("ar")}
                className={`arabic rounded-full px-3 py-1.5 transition ${lang === "ar" ? "bg-gradient-gold text-emerald-deep" : "text-muted-foreground"}`}
              >
                العربية
              </button>
              <button
                onClick={() => setLang("fr")}
                className={`rounded-full px-3 py-1.5 transition ${lang === "fr" ? "bg-gradient-gold text-emerald-deep" : "text-muted-foreground"}`}
              >
                FR
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
