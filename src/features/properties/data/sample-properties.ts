export type PropertyPurpose = "buy" | "rent";
export type PropertyTypeKey = "apartment" | "villa" | "duplex" | "commercial";
export type AssiutLocationKey =
  | "corniche"
  | "el-gomhoria"
  | "el-walidiya"
  | "new-assiut"
  | "el-nemis";

export interface SampleProperty {
  id: string;
  featured: boolean;
  purpose: PropertyPurpose;
  propertyType: PropertyTypeKey;
  locationKey: AssiutLocationKey;
  priceEgp: number;
  areaSqm: number;
  rooms: number;
  bathrooms: number;
  title: {
    en: string;
    ar: string;
  };
  locationLabel: {
    en: string;
    ar: string;
  };
  typeLabel: {
    en: string;
    ar: string;
  };
}

/**
 * Temporary DEMO property records for Frontend preview only.
 * Not real market listings or verified valuations.
 */
export const SAMPLE_PROPERTIES: SampleProperty[] = [
  {
    id: "assiut-corniche-nile-residence",
    featured: true,
    purpose: "buy",
    propertyType: "apartment",
    locationKey: "corniche",
    priceEgp: 4250000,
    areaSqm: 210,
    rooms: 3,
    bathrooms: 2,
    title: {
      en: "Nile View Residence on Assiut Corniche",
      ar: "شقة بإطلالة مباشرة على النيل — كورنيش أسيوط",
    },
    locationLabel: {
      en: "Assiut Corniche",
      ar: "كورنيش أسيوط",
    },
    typeLabel: {
      en: "Apartment",
      ar: "شقة",
    },
  },
  {
    id: "new-assiut-courtyard-villa",
    featured: true,
    purpose: "buy",
    propertyType: "villa",
    locationKey: "new-assiut",
    priceEgp: 7800000,
    areaSqm: 380,
    rooms: 5,
    bathrooms: 4,
    title: {
      en: "Architectural Courtyard Villa in New Assiut",
      ar: "فيلا معمارية بحديقة داخلية — أسيوط الجديدة",
    },
    locationLabel: {
      en: "New Assiut City",
      ar: "مدينة أسيوط الجديدة",
    },
    typeLabel: {
      en: "Villa",
      ar: "فيلا",
    },
  },
  {
    id: "el-gomhoria-corner-duplex",
    featured: true,
    purpose: "buy",
    propertyType: "duplex",
    locationKey: "el-gomhoria",
    priceEgp: 5100000,
    areaSqm: 265,
    rooms: 4,
    bathrooms: 3,
    title: {
      en: "Double-Height Duplex off Al-Gomhoria Street",
      ar: "دوبلكس بارتفاع مزدوج — شارع الجمهورية",
    },
    locationLabel: {
      en: "Al-Gomhoria",
      ar: "شارع الجمهورية",
    },
    typeLabel: {
      en: "Duplex",
      ar: "دوبلكس",
    },
  },
  {
    id: "el-nemis-modern-apartment",
    featured: false,
    purpose: "buy",
    propertyType: "apartment",
    locationKey: "el-nemis",
    priceEgp: 2450000,
    areaSqm: 155,
    rooms: 3,
    bathrooms: 2,
    title: {
      en: "Sunlit Family Apartment in Al-Nemis",
      ar: "شقة عائلية مشمسة — حي النميس",
    },
    locationLabel: {
      en: "Al-Nemis",
      ar: "النميس",
    },
    typeLabel: {
      en: "Apartment",
      ar: "شقة",
    },
  },
  {
    id: "el-walidiya-university-suite",
    featured: false,
    purpose: "rent",
    propertyType: "apartment",
    locationKey: "el-walidiya",
    priceEgp: 14500,
    areaSqm: 130,
    rooms: 2,
    bathrooms: 1,
    title: {
      en: "Refined 2-Bedroom Apartment near University",
      ar: "شقة حديثة غرفتين بالقرب من الجامعة — الوليدية",
    },
    locationLabel: {
      en: "Al-Walidiya",
      ar: "الوليدية",
    },
    typeLabel: {
      en: "Apartment",
      ar: "شقة",
    },
  },
  {
    id: "el-gomhoria-commercial-office",
    featured: false,
    purpose: "rent",
    propertyType: "commercial",
    locationKey: "el-gomhoria",
    priceEgp: 32000,
    areaSqm: 190,
    rooms: 4,
    bathrooms: 2,
    title: {
      en: "Executive Commercial Suite on Al-Gomhoria",
      ar: "مقر إداري وتجاري متكامل — شارع الجمهورية",
    },
    locationLabel: {
      en: "Al-Gomhoria",
      ar: "شارع الجمهورية",
    },
    typeLabel: {
      en: "Commercial",
      ar: "تجاري",
    },
  },
  {
    id: "corniche-panoramic-duplex",
    featured: false,
    purpose: "buy",
    propertyType: "duplex",
    locationKey: "corniche",
    priceEgp: 6350000,
    areaSqm: 310,
    rooms: 4,
    bathrooms: 3,
    title: {
      en: "Panoramic Terrace Duplex on Corniche",
      ar: "دوبلكس بتراس بانورامي — كورنيش أسيوط",
    },
    locationLabel: {
      en: "Assiut Corniche",
      ar: "كورنيش أسيوط",
    },
    typeLabel: {
      en: "Duplex",
      ar: "دوبلكس",
    },
  },
  {
    id: "new-assiut-garden-apartment",
    featured: false,
    purpose: "buy",
    propertyType: "apartment",
    locationKey: "new-assiut",
    priceEgp: 1380000,
    areaSqm: 140,
    rooms: 3,
    bathrooms: 2,
    title: {
      en: "Ground-Floor Garden Residence in New Assiut",
      ar: "شقة أرضي بحديقة خاصة — أسيوط الجديدة",
    },
    locationLabel: {
      en: "New Assiut City",
      ar: "مدينة أسيوط الجديدة",
    },
    typeLabel: {
      en: "Apartment",
      ar: "شقة",
    },
  },
  {
    id: "el-nemis-retail-showroom",
    featured: false,
    purpose: "buy",
    propertyType: "commercial",
    locationKey: "el-nemis",
    priceEgp: 3600000,
    areaSqm: 165,
    rooms: 3,
    bathrooms: 1,
    title: {
      en: "Street-Facing Retail Showroom in Al-Nemis",
      ar: "معرض تجاري بواجهة رئيسية — حي النميس",
    },
    locationLabel: {
      en: "Al-Nemis",
      ar: "النميس",
    },
    typeLabel: {
      en: "Commercial",
      ar: "تجاري",
    },
  },
];
