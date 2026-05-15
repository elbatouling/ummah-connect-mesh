import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "ar" | "fr";

type Dict = Record<string, { ar: string; fr: string }>;

export const t: Dict = {
  // Nav
  home: { ar: "الرئيسية", fr: "Accueil" },
  dashboard: { ar: "الشبكة", fr: "Réseau" },
  alerts: { ar: "التنبيهات", fr: "Alertes" },
  prayer: { ar: "الصلاة", fr: "Prière" },
  dua: { ar: "الدعاء", fr: "Dou'a" },
  about: { ar: "عن المشروع", fr: "À propos" },
  launchDemo: { ar: "ابدأ التجربة", fr: "Lancer la démo" },

  // Hero
  heroTitle: {
    ar: "اتصل بالأمة، حتى بدون إنترنت",
    fr: "Connectez la Oumma, même sans Internet",
  },
  heroSub: {
    ar: "شبكة بلوتوث شبكية لامركزية للحجاج والمصلين ومناطق الأزمات. مدى ٥٠٠م، تشفير من الطرف للطرف، تعمل دون إنترنت.",
    fr: "Réseau maillé Bluetooth décentralisé pour pèlerins, fidèles et zones de crise. Portée 500m, chiffrement de bout en bout, sans Internet.",
  },

  stat1: { ar: "حاج يُفقد سنوياً في الحج", fr: "pèlerins perdus chaque année" },
  stat2: { ar: "مسلم حول العالم", fr: "musulmans dans le monde" },
  stat3: { ar: "إنترنت مطلوب", fr: "Internet requis" },

  useCases: { ar: "حالات الاستخدام", fr: "Cas d'usage" },
  hajjUmrah: { ar: "الحج والعمرة", fr: "Hajj & Omra" },
  crowdedMosques: { ar: "المساجد المزدحمة", fr: "Mosquées bondées" },
  crisisZones: { ar: "مناطق الأزمات", fr: "Zones de crise" },
  lostChildren: { ar: "تنبيهات الأطفال المفقودين", fr: "Alertes enfants perdus" },

  howItWorks: { ar: "كيف تعمل", fr: "Comment ça marche" },
  step1Title: { ar: "اكتشاف", fr: "Découvrir" },
  step1Desc: {
    ar: "هاتفك يبث إشارة بلوتوث منخفضة الطاقة لاكتشاف المسلمين القريبين تلقائياً.",
    fr: "Votre téléphone émet un signal BLE et détecte automatiquement les musulmans à proximité.",
  },
  step2Title: { ar: "اتصال", fr: "Connecter" },
  step2Desc: {
    ar: "الأجهزة تُكوّن شبكة شبكية ذاتية. كل جهاز يعمل كناقل للرسائل.",
    fr: "Les appareils forment un maillage auto-organisé. Chaque téléphone relaie les messages.",
  },
  step3Title: { ar: "تواصل", fr: "Communiquer" },
  step3Desc: {
    ar: "أرسل رسائل، طلبات دعاء، تنبيهات طوارئ — كل شيء مشفّر، كل شيء محلي.",
    fr: "Envoyez messages, dou'as, alertes d'urgence — chiffré et local.",
  },

  testimonials: { ar: "شهادات", fr: "Témoignages" },

  // Dashboard
  meshLive: { ar: "الشبكة المباشرة", fr: "Réseau en direct" },
  connected: { ar: "مسلم متصل", fr: "musulmans connectés" },
  maxHops: { ar: "أقصى عدد قفزات", fr: "sauts max" },
  battery: { ar: "البطارية", fr: "Batterie" },
  encryption: { ar: "التشفير", fr: "Chiffrement" },
  on: { ar: "مفعّل", fr: "Activé" },
  signal: { ar: "إشارة", fr: "Signal" },
  activity: { ar: "النشاط المباشر", fr: "Activité en direct" },
  range: { ar: "النطاق ٥٠٠م", fr: "Portée 500m" },
  you: { ar: "أنت", fr: "Vous" },

  // Alerts
  emergency: { ar: "طوارئ", fr: "Urgence" },
  declareEmergency: { ar: "أعلن حالة طوارئ", fr: "Déclarer une urgence" },
  activeAlerts: { ar: "تنبيهات نشطة في المنطقة", fr: "Alertes actives dans la zone" },
  iCanHelp: { ar: "يمكنني المساعدة", fr: "Je peux aider" },
  responders: { ar: "مستجيب", fr: "intervenants" },
  active: { ar: "نشط", fr: "Actif" },
  resolved: { ar: "تم الحل", fr: "Résolu" },

  // Prayer
  nextPrayer: { ar: "الصلاة القادمة", fr: "Prochaine prière" },
  qibla: { ar: "القبلة", fr: "Qibla" },
  shareAdhan: { ar: "شارك الأذان عبر الشبكة", fr: "Diffuser l'adhan dans le réseau" },
  prayingNearby: { ar: "يصلون بالقرب منك", fr: "Prient à proximité" },

  // Dua
  duaBoard: { ar: "لوحة الدعاء", fr: "Tableau des dou'as" },
  madeDua: { ar: "دعوت", fr: "J'ai prié" },
  sendYourDua: { ar: "أرسل دعاءك للشبكة", fr: "Envoyer votre dou'a" },
  send: { ar: "إرسال", fr: "Envoyer" },

  // About
  techStack: { ar: "التقنية", fr: "Technologie" },
  comparison: { ar: "مقارنة", fr: "Comparaison" },
};

interface I18nCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  tr: (key: keyof typeof t) => string;
  dir: "rtl" | "ltr";
}

const Ctx = createContext<I18nCtx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("fr");
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  const tr = (key: keyof typeof t) => t[key]?.[lang] ?? String(key);
  return (
    <Ctx.Provider value={{ lang, setLang, tr, dir: lang === "ar" ? "rtl" : "ltr" }}>
      {children}
    </Ctx.Provider>
  );
}

export function useI18n() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useI18n outside provider");
  return c;
}
