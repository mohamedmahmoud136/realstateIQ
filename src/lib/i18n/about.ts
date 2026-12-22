import type { Language } from "./home";

type AboutCopy = {
  title: string;
  intro: string;
  principles: Record<"mission" | "vision" | "values", { title: string; text: string }>;
  why: string;
  highlights: string[];
};

export const aboutDictionaries: Record<Language, AboutCopy> = {
  en: {
    title: "About EstateIQ",
    intro: "EstateIQ brings local knowledge to property search in Assiut. We’re building AI tools to help you buy, sell and invest with confidence.",
    principles: {
      mission: {
        title: "Our Mission",
        text: "Make real estate decisions in Assiut easier and more transparent.",
      },
      vision: {
        title: "Our Vision",
        text: "To become the leading AI-powered real estate platform in Upper Egypt.",
      },
      values: {
        title: "Our Values",
        text: "Trust · Innovation · Local knowledge · Putting people first",
      },
    },
    why: "Why EstateIQ?",
    highlights: [
      "Built for the Assiut property market",
      "Search by neighborhood, property type and budget",
      "Planned AI estimates of property value",
      "Planned tools to compare investment returns",
    ],
  },
  ar: {
    title: "عن EstateIQ",
    intro: "نساعدك في البحث عن عقار بخبرتنا في سوق أسيوط. ونطوّر أدوات تعتمد على الذكاء الاصطناعي لتشتري وتبيع وتستثمر بثقة.",
    principles: {
      mission: {
        title: "رسالتنا",
        text: "أن نجعل اتخاذ القرارات العقارية في أسيوط أسهل وأكثر شفافية.",
      },
      vision: {
        title: "رؤيتنا",
        text: "أن نصبح المنصة العقارية الرائدة في صعيد مصر في استخدام الذكاء الاصطناعي.",
      },
      values: {
        title: "قيمنا",
        text: "الثقة · الابتكار · الخبرة المحلية · أولوية احتياجات المستخدم",
      },
    },
    why: "لماذا EstateIQ؟",
    highlights: [
      "منصة مصممة لسوق العقارات في أسيوط",
      "البحث حسب الحي ونوع العقار والميزانية",
      "نخطط لتقدير قيمة العقارات بالذكاء الاصطناعي",
      "نخطط لتوفير أدوات لمقارنة عوائد الاستثمار",
    ],
  },
};
