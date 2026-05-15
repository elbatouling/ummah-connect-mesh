import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { meshNodes, prayerTimes } from "@/lib/mock-data";

export const Route = createFileRoute("/prayer")({
  head: () => ({
    meta: [
      { title: "Prayer & Qibla — Ummah Mesh" },
      { name: "description", content: "Prayer times, Qibla compass, and synchronized adhan via the mesh network." },
    ],
  }),
  component: Prayer,
});

function getNextPrayer() {
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();
  for (const p of prayerTimes) {
    const [h, m] = p.time.split(":").map(Number);
    const t = h * 60 + m;
    if (t > minutes) return { p, diff: t - minutes };
  }
  const [h, m] = prayerTimes[0].time.split(":").map(Number);
  return { p: prayerTimes[0], diff: 24 * 60 - minutes + h * 60 + m };
}

function Prayer() {
  const { tr, lang } = useI18n();
  const ar = lang === "ar";
  const [next, setNext] = useState(getNextPrayer);
  const [qibla, setQibla] = useState(247); // angle to Mecca placeholder
  const [shared, setShared] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setNext(getNextPrayer()), 30000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    const id = setInterval(() => setQibla((q) => q + 0.5), 80);
    return () => clearInterval(id);
  }, []);

  const hours = Math.floor(next.diff / 60);
  const mins = next.diff % 60;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Next prayer countdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong relative overflow-hidden rounded-3xl p-8"
        >
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-gold opacity-20 blur-3xl" />
          <p className="text-sm text-gold">{tr("nextPrayer")}</p>
          <h2 className="arabic mt-2 text-5xl font-bold text-gradient-gold">{next.p.nameAr}</h2>
          <p className="text-2xl font-display font-semibold">{next.p.nameFr} • {next.p.time}</p>

          <div className="mt-8 flex items-baseline gap-2">
            <span className="font-display text-7xl font-bold text-gradient-emerald">
              {hours.toString().padStart(2, "0")}:{mins.toString().padStart(2, "0")}
            </span>
            <span className="text-sm text-muted-foreground">{ar ? "متبقّي" : "restant"}</span>
          </div>

          <button
            onClick={() => setShared(true)}
            disabled={shared}
            className="mt-8 w-full rounded-full bg-gradient-emerald py-3.5 text-sm font-semibold text-cream glow-emerald transition hover:scale-[1.02] disabled:opacity-70"
          >
            {shared ? (ar ? "✓ تم البث عبر ٤٧ جهازاً" : "✓ Diffusé à 47 appareils") : `📡 ${tr("shareAdhan")}`}
          </button>

          {shared && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px] text-muted-foreground"
            >
              {["1 hop → 12", "2 hops → 28", "3 hops → 47"].map((s, i) => (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.4 }}
                  className="glass rounded-full py-1.5"
                >
                  {s}
                </motion.div>
              ))}
            </motion.div>
          )}

          <ul className="mt-8 grid grid-cols-5 gap-2 border-t border-border/40 pt-5 text-center">
            {prayerTimes.map((p) => (
              <li key={p.name} className={p.name === next.p.name ? "text-gold" : "text-muted-foreground"}>
                <div className={`text-xs ${ar ? "arabic" : ""}`}>{ar ? p.nameAr : p.nameFr}</div>
                <div className="text-sm font-semibold">{p.time}</div>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Qibla compass */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass relative overflow-hidden rounded-3xl p-8"
        >
          <p className="text-sm text-gold">{tr("qibla")}</p>
          <h2 className="mt-2 text-3xl font-bold">{ar ? "اتجاه القبلة" : "Direction de la Qibla"}</h2>

          <div className="relative mx-auto mt-8 aspect-square max-w-sm">
            <svg viewBox="0 0 200 200" className="h-full w-full">
              <circle cx="100" cy="100" r="90" fill="none" stroke="oklch(0.96 0.02 90 / 0.1)" strokeWidth="1" />
              <circle cx="100" cy="100" r="70" fill="none" stroke="oklch(0.78 0.13 85 / 0.3)" strokeWidth="0.6" strokeDasharray="2 2" />
              {Array.from({ length: 24 }).map((_, i) => {
                const a = (i * 15 * Math.PI) / 180;
                const r1 = i % 6 === 0 ? 80 : 86;
                const x1 = 100 + Math.sin(a) * r1;
                const y1 = 100 - Math.cos(a) * r1;
                const x2 = 100 + Math.sin(a) * 90;
                const y2 = 100 - Math.cos(a) * 90;
                return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="oklch(0.86 0.1 90 / 0.5)" strokeWidth="0.5" />;
              })}
              {["N", "E", "S", "W"].map((d, i) => {
                const a = (i * 90 * Math.PI) / 180;
                return (
                  <text
                    key={d}
                    x={100 + Math.sin(a) * 70}
                    y={100 - Math.cos(a) * 70 + 4}
                    textAnchor="middle"
                    fill="oklch(0.72 0.03 100)"
                    fontSize="10"
                    fontFamily="Outfit"
                  >
                    {d}
                  </text>
                );
              })}

              <motion.g
                animate={{ rotate: qibla }}
                transition={{ duration: 0.3, ease: "linear" }}
                style={{ transformOrigin: "100px 100px" }}
              >
                <path d="M 100 30 L 108 100 L 100 95 L 92 100 Z" fill="oklch(0.78 0.13 85)" />
                <path d="M 100 170 L 108 100 L 100 105 L 92 100 Z" fill="oklch(0.96 0.02 90 / 0.4)" />
                <circle cx="100" cy="100" r="6" fill="oklch(0.18 0.02 165)" stroke="oklch(0.78 0.13 85)" strokeWidth="1" />
                <text x="100" y="22" textAnchor="middle" fontSize="14" fontFamily="Amiri" fill="oklch(0.86 0.1 90)">🕋</text>
              </motion.g>
            </svg>
          </div>

          <div className="mt-4 text-center">
            <div className="font-display text-2xl font-bold text-gradient-gold">{Math.round(qibla % 360)}°</div>
            <div className="text-xs text-muted-foreground">
              {ar ? "اتجاه مكة المكرمة من موقعك" : "Direction de La Mecque depuis votre position"}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Praying nearby */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass mt-6 rounded-3xl p-6"
      >
        <h3 className="mb-4 font-display text-lg font-semibold">🤲 {tr("prayingNearby")}</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {meshNodes.slice(0, 12).map((n) => (
            <div key={n.id} className="glass flex items-center gap-2 rounded-xl p-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-emerald text-xs font-bold text-cream">
                {(ar ? n.nameAr : n.nameFr)[0]}
              </div>
              <div className="min-w-0">
                <div className={`truncate text-xs font-medium ${ar ? "arabic text-sm" : ""}`}>
                  {ar ? n.nameAr : n.nameFr}
                </div>
                <div className="text-[10px] text-muted-foreground">{n.distance}m</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
