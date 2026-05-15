import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { alerts as initialAlerts, type Alert } from "@/lib/mock-data";

export const Route = createFileRoute("/alerts")({
  head: () => ({
    meta: [
      { title: "Emergency Alerts — Ummah Mesh" },
      { name: "description", content: "Real-time emergency alerts propagated through the mesh network." },
    ],
  }),
  component: Alerts,
});

function Alerts() {
  const { tr, lang } = useI18n();
  const ar = lang === "ar";
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const [showForm, setShowForm] = useState(false);
  const [helped, setHelped] = useState<Set<string>>(new Set());

  const incrementResponders = (id: string) => {
    if (helped.has(id)) return;
    setHelped((s) => new Set(s).add(id));
    setAlerts((a) => a.map((x) => (x.id === id ? { ...x, responders: x.responders + 1 } : x)));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <p className="text-sm text-gold">🚨 {tr("emergency")}</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">
          {ar ? "تنبيهات الطوارئ" : "Alertes d'urgence"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {ar ? "ينتشر التنبيه عبر الشبكة في أقل من ١٠ ثوانٍ" : "L'alerte se propage dans le réseau en moins de 10 secondes"}
        </p>
      </div>

      {/* Big emergency button */}
      <div className="mx-auto mb-12 max-w-md">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => setShowForm((v) => !v)}
          className="group relative w-full overflow-hidden rounded-3xl bg-gradient-to-br from-destructive to-rose-700 p-8 text-cream shadow-2xl"
          style={{ boxShadow: "0 0 60px oklch(0.62 0.22 25 / 0.4)" }}
        >
          <div className="absolute inset-0 opacity-30">
            <div className="pulse-ring absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full text-destructive-foreground" />
          </div>
          <div className="relative">
            <div className="text-5xl">🚨</div>
            <div className="mt-3 font-display text-2xl font-bold uppercase tracking-wide">
              {tr("declareEmergency")}
            </div>
            <div className="mt-1 text-xs opacity-80">
              {ar ? "اضغط للإبلاغ — يصل لجميع المسلمين القريبين" : "Touchez pour signaler — atteint tous les musulmans à proximité"}
            </div>
          </div>
        </motion.button>

        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="glass mt-4 rounded-2xl p-5">
                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                  {ar ? "نوع الطوارئ" : "Type d'urgence"}
                </label>
                <select className="w-full rounded-lg bg-input/40 px-3 py-2 text-sm">
                  <option>{ar ? "طفل مفقود" : "Enfant perdu"}</option>
                  <option>{ar ? "حالة طبية" : "Urgence médicale"}</option>
                  <option>{ar ? "شخص تائه" : "Personne perdue"}</option>
                </select>

                <label className="mt-4 mb-1 block text-xs font-medium text-muted-foreground">
                  {ar ? "الوصف" : "Description"}
                </label>
                <textarea
                  rows={3}
                  className={`w-full resize-none rounded-lg bg-input/40 px-3 py-2 text-sm ${ar ? "arabic" : ""}`}
                  placeholder={ar ? "اكتب وصفاً مختصراً..." : "Décrivez en quelques mots..."}
                />

                <div className="mt-4 flex gap-2">
                  <button className="flex-1 rounded-full bg-gradient-emerald py-2.5 text-sm font-semibold text-cream">
                    {ar ? "📷 إضافة صورة" : "📷 Ajouter une photo"}
                  </button>
                  <button
                    onClick={() => setShowForm(false)}
                    className="flex-1 rounded-full bg-destructive py-2.5 text-sm font-semibold text-destructive-foreground"
                  >
                    {ar ? "بث التنبيه" : "Diffuser l'alerte"}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Alert list */}
      <div className="mb-4 flex items-end justify-between">
        <h2 className="text-lg font-semibold">{tr("activeAlerts")}</h2>
        <span className="text-xs text-muted-foreground">
          {alerts.filter((a) => a.status === "active").length} {ar ? "نشط" : "actifs"}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {alerts.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`glass relative overflow-hidden rounded-2xl p-5 ${a.status === "resolved" ? "opacity-60" : ""}`}
          >
            <div
              className={`absolute left-0 top-0 h-full w-1 ${
                a.severity === "critical" ? "bg-destructive" :
                a.severity === "high" ? "bg-gold" : "bg-emerald-glow"
              }`}
            />
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-deep/40 text-2xl">
                {a.emoji}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className={`font-semibold leading-tight ${ar ? "arabic text-lg" : ""}`}>
                    {ar ? a.titleAr : a.titleFr}
                  </h3>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      a.status === "active"
                        ? "bg-destructive/20 text-destructive"
                        : "bg-emerald-glow/20 text-emerald-glow"
                    }`}
                  >
                    {a.status === "active" ? tr("active") : tr("resolved")}
                  </span>
                </div>
                <p className={`mt-1 text-sm text-muted-foreground ${ar ? "arabic" : ""}`}>
                  {ar ? a.descAr : a.descFr}
                </p>
                <div className="mt-3 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <span>📍 {a.distance}m</span>
                    <span>🕒 {a.timeAgo}</span>
                    <span>👥 {a.responders} {tr("responders")}</span>
                  </div>
                  {a.status === "active" && (
                    <button
                      onClick={() => incrementResponders(a.id)}
                      disabled={helped.has(a.id)}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                        helped.has(a.id)
                          ? "bg-emerald-glow/20 text-emerald-glow"
                          : "bg-gradient-gold text-emerald-deep hover:scale-105"
                      }`}
                    >
                      {helped.has(a.id) ? "✓" : "🤝"} {tr("iCanHelp")}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
