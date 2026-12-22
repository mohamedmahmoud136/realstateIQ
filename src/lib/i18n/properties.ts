import type { Language, SelectOption } from "@/lib/i18n/home";

export interface PropertiesDictionary {
  banner: {
    eyebrow: string;
    heading: string;
    description: string;
    demoBadge: string;
    demoNotice: string;
  };
  featured: {
    heading: string;
    subheading: string;
  };
  listings: {
    heading: string;
    countLabel: (count: number) => string;
    emptyHeading: string;
    emptyDescription: string;
    resetFilters: string;
  };
  filters: {
    ariaLabel: string;
    locationLabel: string;
    propertyTypeLabel: string;
    purposeLabel: string;
    priceRangeLabel: string;
    sortLabel: string;
    locations: SelectOption[];
    propertyTypes: SelectOption[];
    purposes: SelectOption[];
    priceRanges: SelectOption[];
    sortOptions: SelectOption[];
  };
  card: {
    demoImageBadge: string;
    demoImageLabel: string;
    saleStatus: string;
    rentStatus: string;
    perMonth: string;
    currency: string;
    areaUnit: string;
    roomsLabel: string;
    bathroomsLabel: string;
    viewDetails: string;
  };
}

export const propertiesDictionaries: Record<Language, PropertiesDictionary> = {
  en: {
    banner: {
      eyebrow: "Assiut Real Estate Portfolio",
      heading: "Properties in Assiut",
      description:
        "Browse curated residential and commercial listings across Assiut's primary neighborhoods.",
      demoBadge: "DEMO / SAMPLE DATA",
      demoNotice:
        "All listings, prices, and image placeholders below are sample demo data for frontend preview only and do not represent live or verified market inventory.",
    },
    featured: {
      heading: "Featured Properties",
      subheading: "Highlighted architectural residences and investment opportunities in Assiut.",
    },
    listings: {
      heading: "All Property Listings",
      countLabel: (count) =>
        `Showing ${count} sample ${count === 1 ? "property" : "properties"}`,
      emptyHeading: "No matching sample properties",
      emptyDescription:
        "Adjust your location, type, purpose, or price range filters to view available demo listings.",
      resetFilters: "Reset Filters",
    },
    filters: {
      ariaLabel: "Filter and sort properties",
      locationLabel: "Location",
      propertyTypeLabel: "Property Type",
      purposeLabel: "Purpose",
      priceRangeLabel: "Price Range",
      sortLabel: "Sort By",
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
      ],
      purposes: [
        { value: "all", label: "All Purposes" },
        { value: "buy", label: "For Sale" },
        { value: "rent", label: "For Rent" },
      ],
      priceRanges: [
        { value: "any", label: "Any Price" },
        { value: "under-1.5m", label: "Under 1.5M EGP" },
        { value: "1.5m-3m", label: "1.5M – 3M EGP" },
        { value: "3m-6m", label: "3M – 6M EGP" },
        { value: "6m-plus", label: "6M+ EGP" },
      ],
      sortOptions: [
        { value: "featured", label: "Featured First" },
        { value: "price-asc", label: "Price: Low to High" },
        { value: "price-desc", label: "Price: High to Low" },
        { value: "area-desc", label: "Area: Largest First" },
      ],
    },
    card: {
      demoImageBadge: "DEMO",
      demoImageLabel: "Sample Property Placeholder",
      saleStatus: "For Sale",
      rentStatus: "For Rent",
      perMonth: "/ mo",
      currency: "EGP",
      areaUnit: "m²",
      roomsLabel: "Rooms",
      bathroomsLabel: "Baths",
      viewDetails: "View Details",
    },
  },
  ar: {
    banner: {
      eyebrow: "محفظة عقارات أسيوط",
      heading: "العقارات في أسيوط",
      description:
        "استعرض مجموعة مختارة من العقارات السكنية والتجارية في أبرز أحياء مدينة أسيوط.",
      demoBadge: "بيانات تجريبية / DEMO",
      demoNotice:
        "جميع العقارات والأسعار والصور التوضيحية أدناه هي بيانات تجريبية للعرض فقط ولا تمثل عروضاً سوقية حقيقية أو موثقة.",
    },
    featured: {
      heading: "عقارات مميزة",
      subheading: "وحدات مختارة وفرص استثمارية بارزة في أسيوط.",
    },
    listings: {
      heading: "جميع العقارات",
      countLabel: (count) => `عرض ${count} عقار تجريبي`,
      emptyHeading: "لا توجد عقارات مطابقة",
      emptyDescription:
        "جرّب تعديل خيارات الموقع أو نوع العقار أو الغرض أو النطاق السعري لعرض النتائج المتاحة.",
      resetFilters: "إعادة ضبط الفلاتر",
    },
    filters: {
      ariaLabel: "تصفية وترتيب العقارات",
      locationLabel: "الموقع",
      propertyTypeLabel: "نوع العقار",
      purposeLabel: "الغرض",
      priceRangeLabel: "النطاق السعري",
      sortLabel: "ترتيب حسب",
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
      ],
      purposes: [
        { value: "all", label: "الكل" },
        { value: "buy", label: "للبيع" },
        { value: "rent", label: "للإيجار" },
      ],
      priceRanges: [
        { value: "any", label: "أي سعر" },
        { value: "under-1.5m", label: "أقل من 1.5 مليون ج.م" },
        { value: "1.5m-3m", label: "1.5 – 3 مليون ج.م" },
        { value: "3m-6m", label: "3 – 6 مليون ج.م" },
        { value: "6m-plus", label: "أكثر من 6 مليون ج.م" },
      ],
      sortOptions: [
        { value: "featured", label: "المميزة أولاً" },
        { value: "price-asc", label: "السعر: من الأقل للأعلى" },
        { value: "price-desc", label: "السعر: من الأعلى للأقل" },
        { value: "area-desc", label: "المساحة: الأكبر أولاً" },
      ],
    },
    card: {
      demoImageBadge: "تجريبي",
      demoImageLabel: "صورة عقار تجريبية",
      saleStatus: "للبيع",
      rentStatus: "للإيجار",
      perMonth: "/ شهرياً",
      currency: "ج.م",
      areaUnit: "م²",
      roomsLabel: "غرف",
      bathroomsLabel: "حمام",
      viewDetails: "عرض التفاصيل",
    },
  },
};
