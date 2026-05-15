import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { lang } = useI18n();
  return (
    <footer className="mt-24 border-t border-border/40 py-10">
      <div className="mx-auto max-w-7xl px-4 text-center text-sm text-muted-foreground sm:px-6 lg:px-8">
        <div className="arabic mb-2 text-base text-gold">بسم الله الرحمن الرحيم</div>
        <p>
          {lang === "ar"
            ? "صُنع بحب لخدمة الأمة • مفتوح المصدر • بدون إعلانات"
            : "Conçu avec amour au service de la Oumma • Open source • Sans publicité"}
        </p>
        <p className="mt-2 text-xs text-muted-foreground/70">© {new Date().getFullYear()} Ummah Mesh</p>
      </div>
    </footer>
  );
}
