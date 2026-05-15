export interface MeshNode {
  id: string;
  nameAr: string;
  nameFr: string;
  distance: number; // meters
  signal: 1 | 2 | 3 | 4;
  hops: 1 | 2 | 3;
  x: number; // 0-100 % position on map
  y: number;
}

const arabicNames = [
  "محمد", "فاطمة", "عبدالله", "عائشة", "أحمد", "خديجة", "علي", "مريم",
  "يوسف", "زينب", "إبراهيم", "حفصة", "عمر", "آمنة", "حسن", "رقية",
  "حسين", "سارة", "خالد", "هاجر", "بلال", "أسماء", "زيد", "صفية",
  "طارق", "نور", "ياسين", "ليلى", "سلمان", "جميلة",
];
const frNames = [
  "Mohammed", "Fatima", "Abdallah", "Aïcha", "Ahmed", "Khadija", "Ali", "Maryam",
  "Youssef", "Zaynab", "Ibrahim", "Hafsa", "Omar", "Amina", "Hassan", "Ruqayya",
  "Hussein", "Sara", "Khaled", "Hajar", "Bilal", "Asma", "Zayd", "Safiyya",
  "Tariq", "Nour", "Yassine", "Layla", "Salman", "Jamila",
];

// Deterministic pseudo-random for SSR stability
function seeded(i: number, salt: number) {
  const x = Math.sin(i * 9301 + salt * 49297) * 233280;
  return x - Math.floor(x);
}

export const meshNodes: MeshNode[] = arabicNames.map((nameAr, i) => {
  const angle = seeded(i, 1) * Math.PI * 2;
  const radius = 8 + seeded(i, 2) * 38; // % from center
  const distance = Math.round(20 + seeded(i, 3) * 480);
  const hops = (Math.floor(seeded(i, 4) * 3) + 1) as 1 | 2 | 3;
  const signal = (4 - Math.min(3, Math.floor(distance / 130))) as 1 | 2 | 3 | 4;
  return {
    id: `n${i}`,
    nameAr,
    nameFr: frNames[i],
    distance,
    signal,
    hops,
    x: 50 + Math.cos(angle) * radius,
    y: 50 + Math.sin(angle) * radius,
  };
});

export interface Alert {
  id: string;
  type: "lost_child" | "medical" | "lost_elderly" | "lost_person";
  titleAr: string;
  titleFr: string;
  descAr: string;
  descFr: string;
  distance: number;
  responders: number;
  status: "active" | "resolved";
  severity: "high" | "medium" | "critical";
  emoji: string;
  timeAgo: string;
}

export const alerts: Alert[] = [
  { id: "a1", type: "lost_child", emoji: "👧", titleAr: "طفلة مفقودة - عمر ٦ سنوات", titleFr: "Enfant perdue — 6 ans", descAr: "ترتدي عباءة بيضاء، آخر مكان شوهدت فيه باب الملك فهد", descFr: "Robe blanche, vue pour la dernière fois à Bab Al Malik Fahd", distance: 120, responders: 14, status: "active", severity: "critical", timeAgo: "2 min" },
  { id: "a2", type: "medical", emoji: "🩺", titleAr: "حالة إغماء - رجل مسن", titleFr: "Évanouissement — homme âgé", descAr: "بحاجة عاجلة إلى مسعف", descFr: "Besoin urgent de secouriste", distance: 45, responders: 7, status: "active", severity: "high", timeAgo: "5 min" },
  { id: "a3", type: "lost_elderly", emoji: "🧓", titleAr: "مسن تائه - يعاني من الزهايمر", titleFr: "Personne âgée perdue — Alzheimer", descAr: "اسمه عبد الرحمن، ٧٢ سنة", descFr: "S'appelle Abdurrahman, 72 ans", distance: 230, responders: 9, status: "active", severity: "high", timeAgo: "12 min" },
  { id: "a4", type: "lost_person", emoji: "👤", titleAr: "أخت تائهة عن مجموعتها", titleFr: "Sœur séparée de son groupe", descAr: "تبحث عن مجموعة الجزائر", descFr: "Cherche le groupe Algérie", distance: 310, responders: 4, status: "active", severity: "medium", timeAgo: "20 min" },
  { id: "a5", type: "lost_child", emoji: "👦", titleAr: "طفل مفقود - تم العثور عليه", titleFr: "Enfant retrouvé", descAr: "الحمد لله، تم لم الشمل", descFr: "Hamdoulillah, réuni avec sa famille", distance: 80, responders: 22, status: "resolved", severity: "high", timeAgo: "1 h" },
  { id: "a6", type: "medical", emoji: "💧", titleAr: "ضربة شمس - امرأة حامل", titleFr: "Coup de chaleur — femme enceinte", descAr: "تحتاج ماء بارد فوراً", descFr: "Besoin d'eau fraîche immédiat", distance: 60, responders: 11, status: "active", severity: "critical", timeAgo: "1 min" },
  { id: "a7", type: "lost_person", emoji: "👨", titleAr: "حاج تائه من تركيا", titleFr: "Pèlerin perdu — Turquie", descAr: "لا يتحدث العربية", descFr: "Ne parle pas l'arabe", distance: 410, responders: 3, status: "active", severity: "medium", timeAgo: "30 min" },
  { id: "a8", type: "lost_elderly", emoji: "🧕", titleAr: "جدة تائهة قرب الصفا", titleFr: "Grand-mère perdue près de Safa", descAr: "ترتدي حجاب أزرق", descFr: "Porte un hijab bleu", distance: 175, responders: 6, status: "active", severity: "high", timeAgo: "8 min" },
];

export interface Dua {
  id: string;
  textAr: string;
  textFr: string;
  count: number;
  hops: number;
}

export const duas: Dua[] = [
  { id: "d1", textAr: "ادعوا لوالدي بالشفاء العاجل", textFr: "Priez pour la guérison rapide de mon père", count: 234, hops: 3 },
  { id: "d2", textAr: "ادعوا لأهل غزة بالنصر والثبات", textFr: "Priez pour la victoire et la patience du peuple de Gaza", count: 1872, hops: 5 },
  { id: "d3", textAr: "اللهم تقبّل حجّنا", textFr: "Ô Allah, accepte notre Hajj", count: 587, hops: 4 },
  { id: "d4", textAr: "ادعوا لأمي بالرحمة، توفيت أمس", textFr: "Priez pour la miséricorde de ma mère, décédée hier", count: 412, hops: 4 },
  { id: "d5", textAr: "ادعوا لأهل السودان واليمن", textFr: "Priez pour le Soudan et le Yémen", count: 956, hops: 5 },
  { id: "d6", textAr: "اللهم ارزقني الذرية الصالحة", textFr: "Ô Allah, accorde-moi une descendance pieuse", count: 178, hops: 2 },
  { id: "d7", textAr: "ادعوا لأخي بالتوفيق في الامتحان", textFr: "Priez pour la réussite de mon frère aux examens", count: 95, hops: 2 },
  { id: "d8", textAr: "اللهم اشف كل مريض", textFr: "Ô Allah, guéris tous les malades", count: 720, hops: 4 },
  { id: "d9", textAr: "ادعوا لي بالهداية", textFr: "Priez pour ma guidance", count: 64, hops: 1 },
  { id: "d10", textAr: "اللهم ارزقنا حسن الخاتمة", textFr: "Ô Allah, accorde-nous une belle fin", count: 1103, hops: 5 },
  { id: "d11", textAr: "ادعوا لزوجي بالرزق الحلال", textFr: "Priez pour le rizq halal de mon époux", count: 143, hops: 2 },
  { id: "d12", textAr: "اللهم اجمع شمل المسلمين", textFr: "Ô Allah, unifie les musulmans", count: 829, hops: 4 },
  { id: "d13", textAr: "ادعوا لإخواننا في الأسر", textFr: "Priez pour nos frères prisonniers", count: 567, hops: 3 },
  { id: "d14", textAr: "اللهم اغفر لنا ذنوبنا", textFr: "Ô Allah, pardonne-nous nos péchés", count: 1456, hops: 5 },
  { id: "d15", textAr: "ادعوا لي بالشفاء من السرطان", textFr: "Priez pour ma guérison du cancer", count: 891, hops: 4 },
];

export interface PrayerTime {
  name: string;
  nameAr: string;
  nameFr: string;
  time: string; // HH:MM 24h
}

export const prayerTimes: PrayerTime[] = [
  { name: "Fajr", nameAr: "الفجر", nameFr: "Fajr", time: "04:42" },
  { name: "Dhuhr", nameAr: "الظهر", nameFr: "Dhouhr", time: "12:18" },
  { name: "Asr", nameAr: "العصر", nameFr: "Asr", time: "15:45" },
  { name: "Maghrib", nameAr: "المغرب", nameFr: "Maghrib", time: "18:32" },
  { name: "Isha", nameAr: "العشاء", nameFr: "Icha", time: "20:02" },
];

export const activityFeed = [
  { ar: "انضم أحمد إلى الشبكة", fr: "Ahmed a rejoint le réseau", time: "الآن" },
  { ar: "تنبيه صلاة من فاطمة", fr: "Alerte prière de Fatima", time: "1 د" },
  { ar: "دعاء جديد عبر ٣ قفزات", fr: "Nouvelle dou'a relayée (3 sauts)", time: "2 د" },
  { ar: "تم حل تنبيه طفل مفقود", fr: "Alerte enfant résolue", time: "5 د" },
  { ar: "اتصال جديد: عبد الله ١٢٠م", fr: "Nouveau nœud : Abdallah 120m", time: "6 د" },
  { ar: "بلال يبحث عن مجموعته", fr: "Bilal cherche son groupe", time: "8 د" },
  { ar: "شارك خالد موقع المياه", fr: "Khaled a partagé un point d'eau", time: "10 د" },
];

export const testimonials = [
  {
    nameAr: "د. أحمد العمري", nameFr: "Dr. Ahmed Al-Omari",
    role: { ar: "طبيب الحج، الرياض", fr: "Médecin du Hajj, Riyad" },
    quoteAr: "وجدنا طفلاً مفقوداً خلال ٤ دقائق. الشبكة أنقذت أرواحاً.",
    quoteFr: "Nous avons retrouvé un enfant perdu en 4 minutes. Ce réseau sauve des vies.",
  },
  {
    nameAr: "فاطمة بن صالح", nameFr: "Fatima Ben Salah",
    role: { ar: "حاجة، تونس", fr: "Pèlerine, Tunisie" },
    quoteAr: "بدون إنترنت، استطعت إيجاد مجموعتي مرتين. سبحان الله.",
    quoteFr: "Sans Internet, j'ai retrouvé mon groupe deux fois. SubhanAllah.",
  },
  {
    nameAr: "محمد كانتي", nameFr: "Mohammed Kanté",
    role: { ar: "مهندس، السنغال", fr: "Ingénieur, Sénégal" },
    quoteAr: "أخيراً تقنية مصممة لنا، باحترام لقيمنا.",
    quoteFr: "Enfin une technologie pensée pour nous, dans le respect de nos valeurs.",
  },
];
