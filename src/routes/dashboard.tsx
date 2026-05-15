import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { activityFeed, meshNodes, type MeshNode } from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Mesh Dashboard — Ummah Mesh" },
      { name: "description", content: "Live BLE mesh network around you. See nearby Muslims, signal quality, and activity in real time." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { tr, lang } = useI18n();
  const ar = lang === "ar";
  const [selected, setSelected] = useState<MeshNode | null>(null);
  const [feedIndex, setFeedIndex] = useState(0);
  const [battery, setBattery] = useState(87);

  useEffect(() => {
    const id = setInterval(() => setFeedIndex((i) => (i + 1) % activityFeed.length), 3500);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    const id = setInterval(() => setBattery((b) => Math.max(75, Math.min(95, b + (Math.random() > 0.5 ? -1 : 1)))), 5000);
    return () => clearInterval(id);
  }, []);

  // Connection lines: from center to nodes within ~250m and a few inter-node lines
  const lines = useMemo(() => {
    const direct = meshNodes
      .filter((n) => n.distance < 280)
      .map((n) => ({ x1: 50, y1: 50, x2: n.x, y2: n.y, hops: n.hops }));
    const inter: typeof direct = [];
    for (let i = 0; i < meshNodes.length; i++) {
      const a = meshNodes[i];
      const b = meshNodes[(i + 7) % meshNodes.length];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      if (Math.sqrt(dx * dx + dy * dy) < 18 && a.distance > 200) {
        inter.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, hops: 2 });
      }
    }
    return [...direct, ...inter];
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm text-gold">{tr("meshLive")}</p>
          <h1 className="mt-1 text-3xl font-bold sm:text-4xl">
            {ar ? "المسجد الحرام • مكة المكرمة" : "Masjid al-Haram • La Mecque"}
          </h1>
        </div>
        <div className="glass flex items-center gap-2 rounded-full px-4 py-2 text-xs">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-glow opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-glow" />
          </span>
          <span className="text-emerald-glow">LIVE • BLE 5.2</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]">
        {/* MAP */}
        <div className="glass relative aspect-square overflow-hidden rounded-3xl sm:aspect-[4/3] lg:aspect-[5/4]">
          {/* Mecca area placeholder background */}
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
            <defs>
              <radialGradient id="mapBg" cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor="oklch(0.36 0.09 165 / 0.5)" />
                <stop offset="100%" stopColor="oklch(0.16 0.02 165 / 0.1)" />
              </radialGradient>
              <pattern id="grid" width="6" height="6" patternUnits="userSpaceOnUse">
                <path d="M 6 0 L 0 0 0 6" fill="none" stroke="oklch(0.78 0.13 85 / 0.06)" strokeWidth="0.2" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#mapBg)" />
            <rect width="100" height="100" fill="url(#grid)" />

            {/* Ka'aba representation */}
            <g transform="translate(50 50)">
              <rect x="-3" y="-3" width="6" height="6" fill="oklch(0.18 0.02 165)" stroke="oklch(0.86 0.1 90)" strokeWidth="0.4" opacity="0.4" />
            </g>

            {/* Range circle 500m */}
            <circle cx="50" cy="50" r="46" fill="none" stroke="oklch(0.78 0.13 85 / 0.25)" strokeWidth="0.2" strokeDasharray="1 1" />
            <circle cx="50" cy="50" r="30" fill="none" stroke="oklch(0.78 0.13 85 / 0.15)" strokeWidth="0.15" strokeDasharray="0.5 1" />

            {/* Mesh connection lines */}
            {lines.map((l, i) => (
              <line
                key={i}
                x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
                stroke={l.hops === 1 ? "oklch(0.78 0.13 85)" : "oklch(0.6 0.16 160)"}
                strokeOpacity={l.hops === 1 ? 0.45 : 0.25}
                strokeWidth="0.18"
                strokeDasharray="0.6 0.6"
                className="mesh-line"
              />
            ))}

            {/* Other nodes */}
            {meshNodes.map((n) => {
              const isSel = selected?.id === n.id;
              return (
                <g key={n.id} className="cursor-pointer" onClick={() => setSelected(n)}>
                  <circle cx={n.x} cy={n.y} r={isSel ? 1.5 : 1.1} fill="oklch(0.6 0.16 160)" opacity="0.85">
                    <animate attributeName="opacity" values="0.5;1;0.5" dur="2.4s" repeatCount="indefinite" begin={`${(parseInt(n.id.slice(1)) % 7) * 0.3}s`} />
                  </circle>
                  {isSel && <circle cx={n.x} cy={n.y} r="3" fill="none" stroke="oklch(0.78 0.13 85)" strokeWidth="0.3" />}
                </g>
              );
            })}

            {/* You — center */}
            <g>
              <circle cx="50" cy="50" r="6" fill="none" stroke="oklch(0.78 0.13 85)" strokeOpacity="0.5" strokeWidth="0.3">
                <animate attributeName="r" from="2" to="8" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.6" to="0" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx="50" cy="50" r="1.8" fill="oklch(0.86 0.1 90)" />
              <circle cx="50" cy="50" r="0.8" fill="oklch(0.18 0.02 165)" />
            </g>
          </svg>

          {/* Range label */}
          <div className="absolute bottom-4 left-4 glass rounded-full px-3 py-1 text-[11px] text-gold">
            {tr("range")}
          </div>
          <div className="absolute top-4 right-4 glass rounded-full px-3 py-1 text-[11px]">
            🕋 {ar ? "الكعبة" : "Ka'aba"}
          </div>

          {/* Selected node card */}
          <AnimatePresence>
            {selected && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="glass-strong absolute bottom-4 right-4 max-w-[240px] rounded-2xl p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className={`font-semibold ${ar ? "arabic text-lg" : ""}`}>
                      {ar ? selected.nameAr : selected.nameFr}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {selected.distance}m • {selected.hops} {ar ? "قفزة" : "saut(s)"}
                    </div>
                  </div>
                  <button onClick={() => setSelected(null)} className="text-muted-foreground hover:text-foreground">×</button>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <SignalBars signal={selected.signal} />
                  <span className="text-xs text-muted-foreground">{tr("signal")}</span>
                </div>
                <button className="mt-3 w-full rounded-full bg-gradient-emerald py-2 text-xs font-semibold text-cream">
                  {ar ? "إرسال رسالة" : "Envoyer un message"}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* SIDEBAR */}
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <StatBlock big={meshNodes.length.toString()} label={tr("connected")} accent="gold" />
            <StatBlock big="3" label={tr("maxHops")} accent="emerald" />
            <StatBlock big={`${battery}%`} label={tr("battery")} accent="emerald" />
            <StatBlock big={tr("on")} label={tr("encryption")} accent="gold" lock />
          </div>

          <div className="glass rounded-2xl p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display font-semibold">{tr("activity")}</h3>
              <span className="text-[10px] text-emerald-glow">● LIVE</span>
            </div>
            <ul className="space-y-2.5">
              <AnimatePresence mode="popLayout">
                {activityFeed.slice(feedIndex).concat(activityFeed.slice(0, feedIndex)).slice(0, 6).map((item, i) => (
                  <motion.li
                    key={`${feedIndex}-${i}`}
                    initial={{ opacity: 0, x: ar ? 10 : -10 }}
                    animate={{ opacity: 1 - i * 0.13, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-start gap-2 text-xs"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    <span className={`flex-1 ${ar ? "arabic text-sm" : ""}`}>{ar ? item.ar : item.fr}</span>
                    <span className="text-[10px] text-muted-foreground">{item.time}</span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>

          <div className="glass rounded-2xl p-5">
            <h3 className="mb-3 font-display font-semibold">
              {ar ? "أقرب المتصلين" : "Nœuds les plus proches"}
            </h3>
            <ul className="space-y-3">
              {[...meshNodes].sort((a, b) => a.distance - b.distance).slice(0, 5).map((n) => (
                <li key={n.id} className="flex items-center gap-3" onClick={() => setSelected(n)}>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-emerald text-xs font-bold text-cream">
                    {(ar ? n.nameAr : n.nameFr)[0]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className={`truncate text-sm font-medium ${ar ? "arabic" : ""}`}>
                      {ar ? n.nameAr : n.nameFr}
                    </div>
                    <div className="text-[10px] text-muted-foreground">{n.distance}m • {n.hops}h</div>
                  </div>
                  <SignalBars signal={n.signal} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatBlock({ big, label, accent, lock }: { big: string; label: string; accent: "gold" | "emerald"; lock?: boolean }) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className={`flex items-center gap-1.5 font-display text-2xl font-bold ${accent === "gold" ? "text-gradient-gold" : "text-gradient-emerald"}`}>
        {lock && <span className="text-base">🔒</span>}
        {big}
      </div>
      <div className="mt-1 text-[11px] text-muted-foreground">{label}</div>
    </div>
  );
}

function SignalBars({ signal }: { signal: 1 | 2 | 3 | 4 }) {
  return (
    <div className="flex items-end gap-0.5">
      {[1, 2, 3, 4].map((b) => (
        <div
          key={b}
          className={`w-1 rounded-sm ${b <= signal ? "bg-gold" : "bg-muted"}`}
          style={{ height: `${b * 3 + 2}px` }}
        />
      ))}
    </div>
  );
}
