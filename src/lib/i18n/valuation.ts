import type { Language } from "./home";

const en = {
  title: "AI Property Valuation",
  intro: "Try the Assiut property form with sample prices. Live AI valuations are not available yet.",
  features: ["Property details", "Assiut locations", "Instant demo"],
  heading: "Estimate Your Property Value",
  labels: {
    propertyType: "Property Type", location: "Location (Area)", area: "Area (m²)",
    bedrooms: "Bedrooms", bathrooms: "Bathrooms", floor: "Floor", age: "Building Age", condition: "Condition",
  },
  west: "West Assiut", ground: "Ground", other: "Other", unknown: "Unspecified",
  ages: ["Under 5 years", "5–10 years", "11–20 years", "Over 20 years"],
  conditions: ["New", "Good", "Needs renovation"],
  invalid: "Choose a valid option.",
  invalidArea: "Enter a positive area with up to two decimal places.",
  submit: "Calculate Demo Range", demo: "DEMO", result: "Sample Value Range",
  rate: "Sample price per m²", currency: "EGP", unit: "m²",
  insights: "Price Insights", metrics: ["Floor area", "Midpoint per m²", "Midpoint value"],
  explanation: "Only area affects this example. The rates are fictional. This is not an AI prediction or a guaranteed sale price.",
  compare: "Compare Sample Properties", close: "Hide Comparison", download: "Download Example",
  similar: "Sample listings of the same type, closest in size first",
  empty: "No sample listings of this type.",
  changed: "Details changed. Recalculate to update the example.",
  updated: "Example updated.",
};

export const valuationCopy: Record<Language, typeof en> = {
  en,
  ar: {
    title: "التقييم العقاري بالذكاء الاصطناعي",
    intro: "جرّب نموذج تقييم العقارات في أسيوط بأسعار توضيحية. التقييم الفعلي بالذكاء الاصطناعي غير متاح حاليًا.",
    features: ["تفاصيل العقار", "مناطق أسيوط", "مثال فوري"],
    heading: "قدّر قيمة عقارك",
    labels: {
      propertyType: "نوع العقار", location: "المنطقة", area: "المساحة (م²)",
      bedrooms: "غرف النوم", bathrooms: "الحمامات", floor: "الطابق", age: "عمر المبنى", condition: "الحالة",
    },
    west: "غرب أسيوط", ground: "أرضي", other: "أخرى", unknown: "غير محدد",
    ages: ["أقل من ٥ سنوات", "٥–١٠ سنوات", "١١–٢٠ سنة", "أكثر من ٢٠ سنة"],
    conditions: ["جديد", "جيدة", "يحتاج إلى تجديد"],
    invalid: "اختر قيمة صحيحة.",
    invalidArea: "أدخل مساحة أكبر من صفر بخانتين عشريتين على الأكثر.",
    submit: "احسب النطاق التجريبي", demo: "تجريبي", result: "نطاق القيمة التوضيحي",
    rate: "سعر المتر المربع الافتراضي", currency: "ج.م", unit: "م²",
    insights: "تفاصيل السعر", metrics: ["مساحة العقار", "متوسط سعر المتر", "متوسط القيمة"],
    explanation: "يعتمد هذا المثال على المساحة فقط وبأسعار افتراضية. النتيجة ليست تنبؤًا بالذكاء الاصطناعي أو سعر بيع مضمونًا.",
    compare: "مقارنة بعقارات تجريبية", close: "إخفاء المقارنة", download: "تنزيل المثال",
    similar: "أمثلة لعقارات من النوع نفسه مرتبة حسب الأقرب مساحةً",
    empty: "لا توجد أمثلة لهذا النوع من العقارات.",
    changed: "تغيّرت التفاصيل. أعد الحساب لتحديث المثال.",
    updated: "تم تحديث المثال.",
  },
};
