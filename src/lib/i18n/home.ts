export type Language = "en" | "ar";

export interface SelectOption {
  value: string;
  label: string;
}

export interface HomeDictionary {
  direction: "ltr" | "rtl";
  brandName: string;
  nav: {
    ariaLabel: string;
    home: string;
    properties: string;
    aiValuation: string;
    investment: string;
    about: string;
    contactUs: string;
    switchLanguageLabel: string;
    switchLanguageAria: string;
  };
  hero: {
    eyebrow: string;
    heading: string;
    description: string;
    exploreCta: string;
    estimateCta: string;
    slideAlt1: string;
    slideAlt2: string;
    slideIndicatorLabel: string;
  };
  search: {
    ariaLabel: string;
    locationLabel: string;
    propertyTypeLabel: string;
    purposeLabel: string;
    priceRangeLabel: string;
    submitLabel: string;
    locations: SelectOption[];
    propertyTypes: SelectOption[];
    purposes: SelectOption[];
    priceRanges: SelectOption[];
    demoBadge: string;
    demoMessagePrefix: string;
    demoMessageSuffix: string;
  };
}

export const homeDictionaries: Record<Language, HomeDictionary> = {
  en: {
    direction: "ltr",
    brandName: "EstateIQ",
    nav: {
      ariaLabel: "Primary navigation",
      home: "Home",
      properties: "Properties",
      aiValuation: "AI Valuation",
      investment: "Investment",
      about: "About",
      contactUs: "Contact Us",
      switchLanguageLabel: "العربية",
      switchLanguageAria: "Switch language to Arabic",
    },
    hero: {
      eyebrow: "Assiut, Egypt",
      heading: "Discover Your Property Value in Assiut",
      description:
        "Explore properties, estimate market value, and make smarter real-estate decisions in Assiut.",
      exploreCta: "Explore Properties",
      estimateCta: "Estimate Your Property",
      slideAlt1: "Aerial view of Assiut Nile Corniche and classic architecture",
      slideAlt2: "Sunset view along the Nile Corniche in Assiut, Egypt",
      slideIndicatorLabel: "Background image",
    },
    search: {
      ariaLabel: "Quick property search",
      locationLabel: "Location",
      propertyTypeLabel: "Property Type",
      purposeLabel: "Purpose",
      priceRangeLabel: "Price Range",
      submitLabel: "Search Properties",
      locations: [
        { value: "all-assiut", label: "All Assiut" },
        { value: "corniche", label: "Assiut Corniche" },
        { value: "el-gomhoria", label: "Al-Gomhoria" },
        { value: "el-walidiya", label: "Al-Walidiya" },
        { value: "new-assiut", label: "New Assiut City" },
        { value: "el-nemis", label: "Al-Nemis" },
      ],
      propertyTypes: [
        { value: "all", label: "All Types" },
        { value: "apartment", label: "Apartment" },
        { value: "villa", label: "Villa" },
        { value: "duplex", label: "Duplex" },
        { value: "commercial", label: "Commercial" },
        { value: "land", label: "Land" },
      ],
      purposes: [
        { value: "buy", label: "Buy" },
        { value: "rent", label: "Rent" },
      ],
      priceRanges: [
        { value: "any", label: "Any Price" },
        { value: "under-1.5m", label: "Under 1.5M EGP" },
        { value: "1.5m-3m", label: "1.5M – 3M EGP" },
        { value: "3m-6m", label: "3M – 6M EGP" },
        { value: "6m-plus", label: "6M+ EGP" },
      ],
      demoBadge: "DEMO",
      demoMessagePrefix: "Selected criteria:",
      demoMessageSuffix:
        "Live property listings and backend search will be connected when the Properties page and API are implemented.",
    },
  },
  ar: {
    direction: "rtl",
    brandName: "EstateIQ",
    nav: {
      ariaLabel: "التنقل الرئيسي",
      home: "الرئيسية",
      properties: "العقارات",
      aiValuation: "التقييم الذكي",
      investment: "الاستثمار",
      about: "من نحن",
      contactUs: "تواصل معنا",
      switchLanguageLabel: "English",
      switchLanguageAria: "التبديل إلى اللغة الإنجليزية",
    },
    hero: {
      eyebrow: "أسيوط، مصر",
      heading: "اكتشف قيمة عقارك في أسيوط",
      description:
        "استكشف العقارات، وقدّر القيمة السوقية، واتخذ قرارات عقارية أكثر ذكاءً في أسيوط.",
      exploreCta: "استكشف العقارات",
      estimateCta: "قيّم عقارك",
      slideAlt1: "إطلالة على كورنيش النيل والعمارة الكلاسيكية في أسيوط",
      slideAlt2: "مشهد الغروب على كورنيش النيل في أسيوط، مصر",
      slideIndicatorLabel: "صورة الخلفية",
    },
    search: {
      ariaLabel: "البحث السريع عن العقارات",
      locationLabel: "الموقع",
      propertyTypeLabel: "نوع العقار",
      purposeLabel: "الغرض",
      priceRangeLabel: "النطاق السعري",
      submitLabel: "ابحث عن عقار",
      locations: [
        { value: "all-assiut", label: "جميع مناطق أسيوط" },
        { value: "corniche", label: "كورنيش أسيوط" },
        { value: "el-gomhoria", label: "شارع الجمهورية" },
        { value: "el-walidiya", label: "الوليدية" },
        { value: "new-assiut", label: "مدينة أسيوط الجديدة" },
        { value: "el-nemis", label: "النميس" },
      ],
      propertyTypes: [
        { value: "all", label: "جميع الأنواع" },
        { value: "apartment", label: "شقة" },
        { value: "villa", label: "فيلا" },
        { value: "duplex", label: "دوبلكس" },
        { value: "commercial", label: "تجاري" },
        { value: "land", label: "أرض" },
      ],
      purposes: [
        { value: "buy", label: "شراء" },
        { value: "rent", label: "إيجار" },
      ],
      priceRanges: [
        { value: "any", label: "أي سعر" },
        { value: "under-1.5m", label: "أقل من 1.5 مليون ج.م" },
        { value: "1.5m-3m", label: "1.5 – 3 مليون ج.م" },
        { value: "3m-6m", label: "3 – 6 مليون ج.م" },
        { value: "6m-plus", label: "أكثر من 6 مليون ج.م" },
      ],
      demoBadge: "تجريبي",
      demoMessagePrefix: "معايير البحث المختارة:",
      demoMessageSuffix:
        "سيتم ربط نتائج العقارات الفعلية والبحث المباشر عند تنفيذ صفحة العقارات والخدمة الخلفية.",
    },
  },
};
