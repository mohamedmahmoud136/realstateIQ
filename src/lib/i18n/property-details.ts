import type { Language } from "@/lib/i18n/home";
import type { AssiutLocationKey } from "@/features/properties/data/sample-properties";

export interface PropertyDetailsDictionary {
  backToProperties: string;
  demoBadge: string;
  demoBanner: string;
  saleStatus: string;
  rentStatus: string;
  perMonth: string;
  currency: string;
  areaUnit: string;
  gallery: {
    ariaLabel: string;
    mainLabel: string;
    contextLabel: string;
    selectView: (index: number) => string;
  };
  specs: {
    heading: string;
    area: string;
    rooms: string;
    bathrooms: string;
    type: string;
    purpose: string;
    location: string;
    referenceId: string;
  };
  aiValuation: {
    heading: string;
    badge: string;
    description: string;
    samplePricePerSqmLabel: string;
    ctaLabel: string;
  };
  tabs: {
    ariaLabel: string;
    overview: string;
    specifications: string;
    neighborhood: string;
    overviewBody: (title: string, location: string, area: number) => string;
    neighborhoodByLocation: Record<AssiutLocationKey, string>;
  };
  map: {
    heading: string;
    subtitle: string;
    badge: string;
    caption: string;
  };
  inquiry: {
    heading: string;
    subheading: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    invalidName: string;
    invalidContact: string;
    invalidMessage: string;
    demoNoticeBadge: string;
    demoSubmittedText: (name: string) => string;
  };
  notFound: {
    code: string;
    heading: string;
    description: string;
    backCta: string;
  };
}

export const propertyDetailsDictionaries: Record<
  Language,
  PropertyDetailsDictionary
> = {
  en: {
    backToProperties: "Back to Properties",
    demoBadge: "DEMO / SAMPLE DATA",
    demoBanner:
      "This property record, pricing, and viewing form are sample demo data for frontend preview only.",
    saleStatus: "For Sale",
    rentStatus: "For Rent",
    perMonth: "/ mo",
    currency: "EGP",
    areaUnit: "m²",
    gallery: {
      ariaLabel: "Property image gallery",
      mainLabel: "Primary View",
      contextLabel: "Assiut Context",
      selectView: (index) => `Select gallery view ${index}`,
    },
    specs: {
      heading: "Property Specifications",
      area: "Total Area",
      rooms: "Rooms",
      bathrooms: "Bathrooms",
      type: "Property Type",
      purpose: "Purpose",
      location: "District",
      referenceId: "Reference ID",
    },
    aiValuation: {
      heading: "AI Valuation Preview",
      badge: "DEMO",
      description:
        "Live AI price prediction, confidence intervals, and comparable-market models are not connected in this frontend-only phase. Use the sample listing ratio below or open the interactive AI Valuation Calculator.",
      samplePricePerSqmLabel: "Sample Listing Price / m²",
      ctaLabel: "Open AI Valuation Calculator",
    },
    tabs: {
      ariaLabel: "Property information tabs",
      overview: "Overview",
      specifications: "Specifications",
      neighborhood: "Neighborhood",
      overviewBody: (title, location, area) =>
        `${title} is a sample ${area} m² listing located in ${location}, Assiut. It is presented in the Earth & Architecture frontend preview to demonstrate layout, specifications, and bilingual navigation before live backend data is connected.`,
      neighborhoodByLocation: {
        corniche:
          "Assiut Corniche runs along the Nile Riverfront with direct access to central services, promenades, and established residential towers.",
        "new-assiut":
          "New Assiut City is a planned urban extension east of the Nile featuring wider avenues, modern residential compounds, and university facilities.",
        "el-gomhoria":
          "Al-Gomhoria Street is one of Assiut's primary commercial and residential corridors, known for transit connectivity and mixed-use buildings.",
        "el-walidiya":
          "Al-Walidiya sits adjacent to Assiut University and the Nile, offering steady residential demand from students, faculty, and families.",
        "el-nemis":
          "Al-Nemis is a well-established central Assiut neighborhood with retail avenues, clinics, schools, and family apartments.",
      },
    },
    map: {
      heading: "Location & Area Context",
      subtitle: "Assiut Governorate, Egypt",
      badge: "DEMO MAP",
      caption:
        "Interactive street map integration is deferred until backend geocoding and map services are connected.",
    },
    inquiry: {
      heading: "Contact Owner / Request Viewing",
      subheading:
        "Submit a sample viewing inquiry. No personal data is transmitted or stored in this demo.",
      nameLabel: "Full Name",
      namePlaceholder: "Enter your full name",
      contactLabel: "Phone or Email",
      contactPlaceholder: "e.g. +20 100 000 0000 or name@example.com",
      messageLabel: "Viewing Note",
      messagePlaceholder: "Preferred viewing time or questions...",
      submitLabel: "Request Viewing",
      invalidName: "Please enter at least 2 characters for your name.",
      invalidContact: "Please enter a valid phone number or email address.",
      invalidMessage: "Please enter a note of at least 8 characters.",
      demoNoticeBadge: "DEMO ONLY",
      demoSubmittedText: (name) =>
        `Thank you, ${name}. Viewing request validated locally — no message was sent or saved because backend services are not connected yet.`,
    },
    notFound: {
      code: "404",
      heading: "Property Not Found",
      description:
        "The requested property ID does not match any sample listing in our Assiut portfolio.",
      backCta: "Browse All Properties",
    },
  },
  ar: {
    backToProperties: "العودة إلى العقارات",
    demoBadge: "بيانات تجريبية / DEMO",
    demoBanner:
      "بيانات هذا العقار والأسعار ونموذج طلب المعاينة هي بيانات تجريبية للعرض فقط ولا تمثل عروضاً فعلية.",
    saleStatus: "للبيع",
    rentStatus: "للإيجار",
    perMonth: "/ شهرياً",
    currency: "ج.م",
    areaUnit: "م²",
    gallery: {
      ariaLabel: "معرض صور العقار",
      mainLabel: "الإطلالة الرئيسية",
      contextLabel: "محيط أسيوط",
      selectView: (index) => `عرض الصورة رقم ${index}`,
    },
    specs: {
      heading: "مواصفات العقار",
      area: "المساحة الإجمالية",
      rooms: "الغرف",
      bathrooms: "الحمامات",
      type: "نوع العقار",
      purpose: "الغرض",
      location: "المنطقة",
      referenceId: "الرقم المرجعي",
    },
    aiValuation: {
      heading: "معاينة التقييم الذكي",
      badge: "تجريبي",
      description:
        "نماذج التقييم الذكي الفعلية ونطاقات الثقة ومقارنات السوق غير متصلة في مرحلة الواجهة الأمامية الحالية. يمكنك مراجعة متوسط السعر للمتر من البيانات التجريبية أدناه أو فتح حاسبة التقييم الذكي.",
      samplePricePerSqmLabel: "السعر التجريبي للمتر المربع",
      ctaLabel: "فتح حاسبة التقييم الذكي",
    },
    tabs: {
      ariaLabel: "تبويبات معلومات العقار",
      overview: "نظرة عامة",
      specifications: "المواصفات",
      neighborhood: "المنطقة والموقع",
      overviewBody: (title, location, area) =>
        `يمثل «${title}» نموذج عرض تجريبي بمساحة ${area} م² في منطقة ${location} بأسيوط، لعرض تفاصيل العقار والمواصفات والتبديل اللغوي قبل ربط البيانات الفعلية.`,
      neighborhoodByLocation: {
        corniche:
          "يمتد كورنيش أسيوط على ضفاف النيل مع وصول مباشر إلى المرافق الرئيسية والخدمات والأبراج السكنية.",
        "new-assiut":
          "مدينة أسيوط الجديدة امتداد عمراني حديث شرق النيل يتميز بالشوارع الواسعة والمجمعات السكنية والجامعات.",
        "el-gomhoria":
          "يُعد شارع الجمهورية من أهم المحاور التجارية والسكنية في أسيوط بفضل سهولة المواصلات وتنوع الأنشطة.",
        "el-walidiya":
          "تقع الوليدية بجوار جامعة أسيوط والنيل وتتميز بطلب سكني مستمر من الطلاب وأعضاء هيئة التدريس والأسر.",
        "el-nemis":
          "حي النميس من الأحياء المركزية الحيوية في أسيوط ويضم شوارع تجارية ومدارس وخدمات متكاملة.",
      },
    },
    map: {
      heading: "الموقع والسياق الجغرافي",
      subtitle: "محافظة أسيوط، مصر",
      badge: "خريطة تجريبية",
      caption:
        "سيتم ربط الخريطة التفاعلية وإحداثيات الموقع عند تفعيل خدمات الخرائط والواجهة الخلفية.",
    },
    inquiry: {
      heading: "تواصل مع المالك / طلب معاينة",
      subheading:
        "نموذج تجريبي لطلب المعاينة. لا يتم إرسال أو تخزين أي بيانات شخصية في هذه المرحلة.",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "أدخل اسمك الكامل",
      contactLabel: "رقم الهاتف أو البريد الإلكتروني",
      contactPlaceholder: "مثال: 01000000000 أو name@example.com",
      messageLabel: "ملاحظات المعاينة",
      messagePlaceholder: "الموعد المفضل للمعاينة أو أي استفسار...",
      submitLabel: "إرسال طلب المعاينة",
      invalidName: "يرجى إدخال اسم لا يقل عن حرفين.",
      invalidContact: "يرجى إدخال رقم هاتف أو بريد إلكتروني صحيح.",
      invalidMessage: "يرجى كتابة ملاحظة لا تقل عن 8 أحرف.",
      demoNoticeBadge: "تجريبي فقط",
      demoSubmittedText: (name) =>
        `شكراً لك يا ${name}. تم التحقق من بيانات الطلب محلياً — لم يتم إرسال أو حفظ أي رسالة لعدم اتصال الخدمة الخلفية حالياً.`,
    },
    notFound: {
      code: "404",
      heading: "العقار غير موجود",
      description:
        "الرقم المرجعي المطلوب غير مطابق لأي عقار في قائمة العروض التجريبية لأسيوط.",
      backCta: "تصفح جميع العقارات",
    },
  },
};
