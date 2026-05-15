import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { duas as initialDuas, type Dua } from "@/lib/mock-data";

export const Route = createFileRoute("/dua")({
  head: () => ({
    meta: [
      { title: "Dua Requests — Ummah Mesh" },
      { name: "description", content: "Anonymous dua requests propagated through the mesh network." },
    ],
  }),
  component: DuaPage,
});

function DuaPage() {
  const { tr, lang } = useI18n();
  const ar = lang === "ar";
  const [duas, setDuas] = useState<Dua[]>(initialDuas);
  const [prayed, setPrayed] = useState<Set<string>>(new Set());
  const [text, setText] = useState("");

  const pray = (id: string) => {
    if (prayed.has(id)) return;
    setPrayed((s) => new Set(s).add(id));
    setDuas((d) => d.map((x) => (x.id === id ? { ...x, count: x.count + 1 } : x)));
  };

  const send = () => {
    if (!text.trim()) return;
    const newDua: Dua = {
      id: `u${Date.now()}`,
      textAr: text,
      textFr: text,
      count: 1,
      hops: 1,
    };
    setDuas((d) => [newDua, ...d]);
    setText("");
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <p className="text-sm text-gold">🤲 {tr("dua")}</p>
        <h1 className="arabic mt-1 text-4xl font-bold text-gradient-gold sm:text-5xl">{tr("duaBoard")}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {ar ? "أدعية مجهولة المصدر، يحملها مؤمن إلى مؤمن عبر الشبكة" : "Dou'as anonymes, transmises de croyant à croyant via le réseau"}
        </p>
      </div>

      {/* Send your own */}
      <div className="glass-strong mb-8 rounded-3xl p-5">
        <label className="mb-2 block text-xs font-medium text-gold">{tr("sendYourDua")}</label>
        <div className="flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder={ar ? "اكتب دعاءك..." : "Écrivez votre dou'a..."}
            className={`flex-1 rounded-full bg-input/40 px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 ${ar ? "arabic text-base" : ""}`}
          />
          <button
            onClick={send}
            className="rounded-full bg-gradient-gold px-6 py-3 text-sm font-semibold text-emerald-deep glow-gold transition hover:scale-105"
          >
            {tr("send")}
          </button>
        </div>
      </div>

      {/* Dua list */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <AnimatePresence>
          {duas.map((d, i) => (
            <motion.div
              key={d.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: Math.min(i * 0.04, 0.4) }}
              className="glass relative overflow-hidden rounded-2xl p-6"
            >
              <div className="absolute right-3 top-3 flex items-center gap-1 text-[10px] text-muted-foreground">
                <span>📡</span>
                <span>{d.hops} {ar ? "قفزات" : "sauts"}</span>
              </div>
              <div className="text-3xl text-gold/40">"</div>
              <p className={`text-foreground/90 ${ar ? "arabic text-xl leading-relaxed" : "text-sm"}`}>
                {ar ? d.textAr : d.textFr}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-border/40 pt-4">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="font-display text-lg font-bold text-gradient-gold">
                    {d.count.toLocaleString()}
                  </span>
                  <span>{ar ? "دعا له" : "ont prié"}</span>
                </div>
                <button
                  onClick={() => pray(d.id)}
                  disabled={prayed.has(d.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    prayed.has(d.id)
                      ? "bg-emerald-glow/20 text-emerald-glow"
                      : "bg-gradient-emerald text-cream hover:scale-105"
                  }`}
                >
                  🤲 {prayed.has(d.id) ? "✓" : tr("madeDua")}
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
