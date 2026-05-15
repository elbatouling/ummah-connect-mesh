import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { MeshBackground } from "@/components/MeshBackground";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Ummah Mesh" },
      { name: "description", content: "Tech behind Ummah Mesh: BLE Mesh, Signal Protocol E2E encryption, local SQLite, and a non-profit mission." },
    ],
  }),
  component: About,
});

function About() {
  const { lang } = useI18n();
  const ar = lang === "ar";

  const tech = [
    { icon: "📡", title: "BLE Mesh 5.2", desc: ar ? "بلوتوث منخفض الطاقة، مدى ٥٠٠م، ٣ قفزات" : "Bluetooth Low Energy, 500m, jusqu'à 3 sauts" },
    { icon: "🔐", title: "Signal Protocol", desc: ar ? "تشفير من الطرف للطرف، Forward Secrecy" : "Chiffrement E2E, Forward Secrecy" },
    { icon: "💾", title: "SQLite Local", desc: ar ? "كل البيانات على جهازك فقط" : "Toutes les données restent sur votre appareil" },
    { icon: "🌐", title: ar ? "بدون خادم" : "Serverless", desc: ar ? "لا حسابات، لا تتبع، لا إعلانات" : "Pas de comptes, pas de tracking, pas de pub" },
  ];

  const comparison = [
    { feat: ar ? "يعمل بدون إنترنت" : "Fonctionne sans Internet", us: true, wa: false, hajj: false },
    { feat: ar ? "تشفير من الطرف للطرف" : "Chiffrement E2E", us: true, wa: true, hajj: false },
    { feat: ar ? "بدون حساب" : "Sans compte requis", us: true, wa: false, hajj: false },
    { feat: ar ? "مفتوح المصدر" : "Open source", us: true, wa: false, hajj: false },
    { feat: ar ? "تنبيهات الطوارئ المحلية" : "Alertes d'urgence locales", us: true, wa: false, hajj: true },
    { feat: ar ? "بدون إعلانات أو تتبع" : "Sans pub ni tracking", us: true, wa: false, hajj: false },
    { feat: ar ? "يعمل في مناطق الأزمات" : "Fonctionne en zone de crise", us: true, wa: false, hajj: false },
  ];

  return (
    <div className="relative">
      <MeshBackground density={20} className="opacity-40" />

      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <p className="text-sm uppercase tracking-widest text-gold">{ar ? "عن Ummah Mesh" : "À propos d'Ummah Mesh"}</p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
            {ar ? "تقنية في خدمة الأمة" : "La technologie au service de la Oumma"}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {ar
              ? "ولد هذا المشروع من ملاحظة بسيطة: ٢.٥ مليار مسلم حول العالم، ولكن حين تنقطع الشبكة في الحج أو غزة أو السودان، يصبح الجميع وحيداً. Ummah Mesh يستخدم البلوتوث لإعادة الاتصال بدون أي بنية تحتية."
              : "Ce projet est né d'une observation simple : 2,5 milliards de musulmans dans le monde, mais quand le réseau coupe au Hajj, à Gaza ou au Soudan, chacun se retrouve seul. Ummah Mesh utilise le Bluetooth pour reconnecter, sans aucune infrastructure."}
          </p>
        </motion.div>

        {/* Tech */}
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-bold">
            {ar ? "المكونات التقنية" : "Stack technique"}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {tech.map((t, i) => (
              <motion.div
                key={t.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="glass rounded-2xl p-5"
              >
                <div className="text-3xl">{t.icon}</div>
                <div className="mt-3 font-display text-lg font-semibold">{t.title}</div>
                <p className="mt-1 text-sm text-muted-foreground">{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Comparison */}
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-bold">
            {ar ? "مقارنة" : "Comparaison"}
          </h2>
          <div className="glass overflow-hidden rounded-2xl">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-emerald-deep/40 text-xs uppercase tracking-wide">
                  <th className="px-4 py-3 text-start font-semibold">{ar ? "الميزة" : "Fonctionnalité"}</th>
                  <th className="px-4 py-3 text-center font-semibold text-gold">Ummah Mesh</th>
                  <th className="px-4 py-3 text-center font-semibold text-muted-foreground">WhatsApp</th>
                  <th className="px-4 py-3 text-center font-semibold text-muted-foreground">{ar ? "تطبيقات الحج" : "Apps Hajj off."}</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, i) => (
                  <tr key={i} className="border-t border-border/40">
                    <td className={`px-4 py-3 ${ar ? "arabic" : ""}`}>{row.feat}</td>
                    <td className="px-4 py-3 text-center">{row.us ? <span className="text-emerald-glow">✓</span> : <span className="text-muted-foreground">—</span>}</td>
                    <td className="px-4 py-3 text-center">{row.wa ? <span className="text-emerald-glow">✓</span> : <span className="text-muted-foreground">—</span>}</td>
                    <td className="px-4 py-3 text-center">{row.hajj ? <span className="text-emerald-glow">✓</span> : <span className="text-muted-foreground">—</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Funding */}
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-bold">
            {ar ? "النموذج المالي" : "Modèle de financement"}
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              { icon: "🕌", t: ar ? "أوقاف إسلامية" : "Waqf islamiques", d: ar ? "تمويل من المؤسسات الخيرية" : "Financement des fondations caritatives" },
              { icon: "🔴", t: ar ? "الهلال الأحمر" : "Croissant-Rouge", d: ar ? "شراكات في مناطق الأزمات" : "Partenariats en zones de crise" },
              { icon: "🇦🇪", t: ar ? "مؤسسات الإمارات والسعودية" : "Fondations EAU & Arabie", d: ar ? "دعم التطوير والبحث" : "Soutien R&D" },
            ].map((f, i) => (
              <motion.div
                key={f.t}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-2xl p-5 text-center"
              >
                <div className="text-3xl">{f.icon}</div>
                <div className="mt-3 font-display font-semibold">{f.t}</div>
                <p className="mt-1 text-xs text-muted-foreground">{f.d}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mt-16 text-center">
          <div className="arabic text-3xl text-gradient-gold">
            "وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ"
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            {ar ? "المائدة • ٢" : "Sourate Al-Mâ'ida, verset 2"}
          </p>
        </section>
      </div>
    </div>
  );
}
