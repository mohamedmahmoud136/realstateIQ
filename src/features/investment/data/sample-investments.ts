// Illustrative scenarios only. These are not observed sales or market statistics.
export const sampleInvestments = [
  {
    id: "building", price: 9500000, area: 1200, roi: 9.5,
    image: "/images/investment-building.webp",
    en: ["Residential Building", "West Assiut", "12 units", "Rented"],
    ar: ["عمارة سكنية", "غرب أسيوط", "١٢ وحدة", "مؤجرة"],
  },
  {
    id: "villa", price: 6750000, area: 350, roi: 11.2,
    image: "/images/investment-villa.webp",
    en: ["Villa", "University Area", "4 beds", "High demand"],
    ar: ["فيلا", "منطقة الجامعة", "٤ غرف نوم", "طلب مرتفع"],
  },
  {
    id: "shops", price: 4200000, area: 220, roi: 13.8,
    image: "/images/investment-shops.webp",
    en: ["Commercial Shops", "El-Walidiya", "3 shops", "Prime location"],
    ar: ["محلات تجارية", "الوليدية", "٣ محلات", "موقع مميز"],
  },
  {
    id: "corniche", price: 4250000, area: 210, roi: 8.2,
    image: "/images/assiut-hero-2.webp",
    en: ["Nile View Residence", "Assiut Corniche", "3 beds", "River view"],
    ar: ["شقة تطل على النيل", "كورنيش أسيوط", "٣ غرف نوم", "إطلالة نيلية"],
  },
] as const;

export const sampleMarket = {
  growth: "+7.4%",
  range: "8% – 14%",
  demand: { en: "High", ar: "مرتفع" },
  // EGP per square meter, at six-month intervals from 2021 through 2025.
  prices: [11100, 11700, 12300, 12800, 13500, 14400, 15200, 16100, 17300],
} as const;
