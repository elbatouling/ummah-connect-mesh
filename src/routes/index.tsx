import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { MeshBackground } from "@/components/MeshBackground";
import { CountUp } from "@/components/CountUp";
import { testimonials } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ummah Mesh — Connect the Ummah, even without internet" },
      { name: "description", content: "BLE mesh network for Hajj, Umrah, mosques, and crisis zones. 500m range, end-to-end encrypted, fully offline." },
    ],
  }),
  component: Index,
});

function Index() {
  const { tr, lang } = useI18n();
  const ar = lang === "ar";

  const useCases = [
    { icon: "🕋", titleKey: "hajjUmrah" as const, desc: { ar: "اعثر على مجموعتك بدون شريحة سعودية", fr: "Retrouvez votre groupe sans carte SIM saoudienne" } },
    { icon: "🕌", titleKey: "crowdedMosques" as const, desc: { ar: "تواصل مع المصلين عند تشبع الشبكة", fr: "Communiquez quand le réseau cellulaire sature" } },
    { icon: "🕊️", titleKey: "crisisZones" as const, desc: { ar: "غزة، السودان، اليمن — حين تُقطع شبكات الاتصال", fr: "Gaza, Soudan, Yémen — quand les réseaux sont coupés" } },
    { icon: "👶", titleKey: "lostChildren" as const, desc: { ar: "تنبيه فوري عبر مئات الأجهزة في ثوانٍ", fr: "Alerte instantanée à des centaines d'appareils en secondes" } },
  ];

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <MeshBackground density={28} className="opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-28 sm:px-6 lg:px-8 lg:pt-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-4xl text-center"
          >
            <div className="glass mx-auto mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
              </span>
              <span className="text-gold-soft">
                {ar ? "تقنية لا مركزية بدون إنترنت" : "Technologie décentralisée sans Internet"}
              </span>
            </div>

            <h1 className="arabic text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
              <span className="text-gradient-gold">اتصل بالأمة</span>
              <span className="text-foreground">، حتى بدون إنترنت</span>
            </h1>
            <p className="mt-6 font-display text-2xl font-medium text-foreground/90 sm:text-3xl">
              Connect the Ummah, <span className="text-gradient-emerald">even without internet</span>
            </p>

            <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {tr("heroSub")}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/dashboard"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-semibold text-emerald-deep glow-gold transition-transform hover:scale-105"
              >
                <span>{tr("launchDemo")}</span>
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                to="/about"
                className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-foreground transition hover:bg-white/5"
              >
                {ar ? "كيف تعمل التقنية؟" : "Comment ça marche ?"}
              </Link>
            </div>

            {/* Tech badges */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-muted-foreground">
              <Badge>BLE Mesh • 500m</Badge>
              <Badge>E2E • Signal Protocol</Badge>
              <Badge>{ar ? "بدون خادم" : "Serverless"}</Badge>
              <Badge>{ar ? "مفتوح المصدر" : "Open source"}</Badge>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="mx-auto mt-20 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard value={5000} suffix="+" label={tr("stat1")} accent="gold" />
            <StatCard value={2.5} suffix="B" label={tr("stat2")} accent="emerald" decimal />
            <StatCard value={0} label={tr("stat3")} accent="gold" />
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-gold">{tr("useCases")}</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            {ar ? "حين يفشل الإنترنت، نحن نتصل" : "Quand Internet échoue, nous connectons"}
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {useCases.map((u, i) => (
            <motion.div
              key={u.titleKey}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className="glass group relative overflow-hidden rounded-2xl p-6 transition-shadow hover:glow-emerald"
            >
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-emerald opacity-10 blur-2xl transition group-hover:opacity-30" />
              <div className="text-4xl">{u.icon}</div>
              <h3 className="mt-4 font-display text-lg font-semibold">{tr(u.titleKey)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{u.desc[lang]}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-gold">{tr("howItWorks")}</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            {ar ? "ثلاث خطوات. صفر إنترنت." : "Trois étapes. Zéro Internet."}
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[1, 2, 3].map((n, i) => (
            <motion.div
              key={n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.12 }}
              className="glass relative rounded-2xl p-7"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-emerald font-display text-lg font-bold text-cream glow-emerald">
                {n}
              </div>
              <h3 className="font-display text-xl font-semibold">{tr(`step${n}Title` as const)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tr(`step${n}Desc` as const)}</p>
              <StepIllustration step={n as 1 | 2 | 3} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-gold">{tr("testimonials")}</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            {ar ? "كلمات من الميدان" : "Voix du terrain"}
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.nameFr}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6"
            >
              <div className="mb-4 text-3xl text-gold">"</div>
              <p className={`text-sm leading-relaxed text-foreground/90 ${ar ? "arabic text-base" : ""}`}>
                {ar ? t.quoteAr : t.quoteFr}
              </p>
              <div className="mt-5 border-t border-border/40 pt-4">
                <div className={`font-semibold ${ar ? "arabic" : ""}`}>{ar ? t.nameAr : t.nameFr}</div>
                <div className="text-xs text-muted-foreground">{t.role[lang]}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="glass-strong relative overflow-hidden rounded-3xl px-8 py-16 text-center">
          <MeshBackground density={18} className="opacity-40" />
          <div className="relative">
            <h2 className="arabic text-3xl font-bold text-gradient-gold sm:text-4xl">
              {ar ? "ابدأ التجربة الآن" : "جرّب الآن"}
            </h2>
            <p className="mt-3 text-lg text-muted-foreground">
              {ar ? "شاهد الشبكة تعمل أمامك — بدون تسجيل، بدون إنترنت" : "Regardez le réseau en action — sans inscription, sans Internet"}
            </p>
            <Link
              to="/dashboard"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-gold px-8 py-4 text-sm font-semibold text-emerald-deep glow-gold transition-transform hover:scale-105"
            >
              {tr("launchDemo")} →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="h-1 w-1 rounded-full bg-gold" />
      {children}
    </span>
  );
}

function StatCard({
  value, suffix, label, accent, decimal,
}: { value: number; suffix?: string; label: string; accent: "gold" | "emerald"; decimal?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-2xl p-6 text-center"
    >
      <div className={`font-display text-4xl font-bold sm:text-5xl ${accent === "gold" ? "text-gradient-gold" : "text-gradient-emerald"}`}>
        {decimal ? value.toFixed(1) + (suffix ?? "") : <CountUp value={value} suffix={suffix ?? ""} />}
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{label}</p>
    </motion.div>
  );
}

function StepIllustration({ step }: { step: 1 | 2 | 3 }) {
  return (
    <svg viewBox="0 0 200 80" className="mt-6 h-20 w-full opacity-90">
      {step === 1 && (
        <g>
          <circle cx="100" cy="40" r="6" fill="oklch(0.78 0.13 85)" />
          {[12, 24, 36].map((r, i) => (
            <circle key={i} cx="100" cy="40" r={r} fill="none" stroke="oklch(0.6 0.16 160)" strokeOpacity={0.4 - i * 0.1}>
              <animate attributeName="r" from={r} to={r + 12} dur="2s" repeatCount="indefinite" begin={`${i * 0.4}s`} />
              <animate attributeName="opacity" from="0.6" to="0" dur="2s" repeatCount="indefinite" begin={`${i * 0.4}s`} />
            </circle>
          ))}
        </g>
      )}
      {step === 2 && (
        <g stroke="oklch(0.6 0.16 160)" strokeWidth="1.2">
          <line x1="30" y1="40" x2="100" y2="20" strokeDasharray="3 3" className="mesh-line" />
          <line x1="100" y1="20" x2="170" y2="40" strokeDasharray="3 3" className="mesh-line" />
          <line x1="30" y1="40" x2="100" y2="60" strokeDasharray="3 3" className="mesh-line" />
          <line x1="100" y1="60" x2="170" y2="40" strokeDasharray="3 3" className="mesh-line" />
          {[[30,40],[100,20],[170,40],[100,60]].map(([x,y],i)=>(
            <circle key={i} cx={x} cy={y} r="5" fill="oklch(0.78 0.13 85)" />
          ))}
        </g>
      )}
      {step === 3 && (
        <g>
          <rect x="60" y="22" rx="8" width="80" height="36" fill="oklch(0.36 0.09 165)" stroke="oklch(0.78 0.13 85)" strokeOpacity="0.6" />
          <text x="100" y="44" textAnchor="middle" fill="oklch(0.86 0.1 90)" fontSize="11" fontFamily="Outfit">السلام عليكم</text>
        </g>
      )}
    </svg>
  );
}
