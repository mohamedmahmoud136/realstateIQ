import type { Language } from "./home";

const en = {
  title: "Investment Opportunities in Assiut",
  intro: "Explore sample properties in Assiut and compare illustrative returns, property prices and market trends.",
  benefits: ["Market analysis", "ROI estimates", "Growth trends", "Risk factors"],
  featured: "Featured Investment Opportunities",
  all: "All Investment Opportunities",
  expand: "View All Investments", collapse: "Show Featured",
  demo: "DEMO",
  note: "Sample listings, prices and returns for illustration only. Returns are not guaranteed.",
  city: "Assiut", currency: "EGP", unit: "m²", roi: "ROI",
  favorite: "Shortlist for this visit", details: "View Details", hide: "Hide Details",
  cost: "Price per m²", income: "Illustrative annual return",
  explanation: "Purchase price × sample annual ROI. Excludes fees, taxes and financing.",
  insights: "Assiut Market Insights",
  metrics: ["Annual price growth", "Typical ROI range", "Market demand"],
  trend: "Property Value Trend in Assiut",
};

export const investmentCopy: Record<Language, typeof en> = {
  en,
  ar: {
    title: "فرص الاستثمار في أسيوط",
    intro: "استكشف أمثلة لعقارات في أسيوط وقارن بين العوائد الافتراضية وأسعار العقارات واتجاهات السوق.",
    benefits: ["تحليل السوق", "تقدير العائد", "اتجاهات النمو", "عوامل المخاطرة"],
    featured: "فرص استثمارية مميزة", all: "كل الفرص الاستثمارية",
    expand: "عرض كل الاستثمارات", collapse: "عرض الفرص المميزة",
    demo: "بيانات تجريبية",
    note: "العقارات والأسعار والعوائد أمثلة توضيحية فقط. العوائد غير مضمونة.",
    city: "أسيوط", currency: "ج.م", unit: "م²", roi: "العائد",
    favorite: "أضف إلى المفضلة لهذه الزيارة", details: "عرض التفاصيل", hide: "إخفاء التفاصيل",
    cost: "سعر المتر المربع", income: "العائد السنوي الافتراضي",
    explanation: "سعر الشراء × نسبة العائد السنوي الافتراضية، دون احتساب الرسوم والضرائب والتمويل.",
    insights: "مؤشرات سوق أسيوط",
    metrics: ["نمو الأسعار السنوي", "نطاق العائد المعتاد", "الطلب في السوق"],
    trend: "تطور أسعار العقارات في أسيوط",
  },
};
