import type { Language, SelectOption } from "@/lib/i18n/home";

export interface ContactDictionary {
  banner: {
    eyebrow: string;
    heading: string;
    description: string;
    demoBadge: string;
    demoNotice: string;
  };
  form: {
    heading: string;
    subheading: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    subjectLabel: string;
    subjects: SelectOption[];
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    errors: {
      name: string;
      email: string;
      phone: string;
      message: string;
    };
    demoResultBadge: string;
    demoResultText: (name: string, subject: string) => string;
  };
  info: {
    heading: string;
    demoBadge: string;
    demoNote: string;
    addressLabel: string;
    addressValue: string;
    emailLabel: string;
    emailValue: string;
    phoneLabel: string;
    phoneValue: string;
    hoursLabel: string;
    hoursValue: string;
  };
  map: {
    heading: string;
    subtitle: string;
    badge: string;
    caption: string;
  };
}

export const contactDictionaries: Record<Language, ContactDictionary> = {
  en: {
    banner: {
      eyebrow: "Assiut Advisory & Support",
      heading: "Contact Us",
      description:
        "Reach out regarding Assiut residential listings, AI property valuations, or investment inquiries.",
      demoBadge: "DEMO / FRONTEND PREVIEW",
      demoNotice:
        "This contact page is a frontend demonstration. Form submissions are validated locally and are not sent or stored on a backend server.",
    },
    form: {
      heading: "Send a Message",
      subheading:
        "Complete the fields below to preview form validation and submission feedback.",
      nameLabel: "Full Name",
      namePlaceholder: "Enter your full name",
      emailLabel: "Email Address",
      emailPlaceholder: "name@example.com",
      phoneLabel: "Phone Number (Optional)",
      phonePlaceholder: "e.g. +20 100 000 0000",
      subjectLabel: "Inquiry Topic",
      subjects: [
        { value: "general", label: "General Inquiry" },
        { value: "viewing", label: "Property Viewing" },
        { value: "valuation", label: "AI Price Valuation" },
        { value: "investment", label: "Investment Analysis" },
      ],
      messageLabel: "Message",
      messagePlaceholder: "How can we assist you in Assiut?",
      submitLabel: "Submit Message",
      errors: {
        name: "Please enter at least 2 characters for your full name.",
        email: "Please enter a valid email address.",
        phone: "Please enter a valid phone number (7–20 characters) or leave blank.",
        message: "Please enter a message of at least 10 characters.",
      },
      demoResultBadge: "DEMO ONLY",
      demoResultText: (name, subject) =>
        `Thank you, ${name}. Your "${subject}" inquiry passed validation, but no message was sent or stored because backend integration is not connected yet.`,
    },
    info: {
      heading: "Contact Information",
      demoBadge: "DEMO DETAILS",
      demoNote:
        "Sample placeholder contact details for Assiut frontend demonstration only.",
      addressLabel: "Office Location",
      addressValue: "Corniche El-Nile, Assiut, Egypt (Sample)",
      emailLabel: "Email",
      emailValue: "demo@estateiq.example",
      phoneLabel: "Phone",
      phoneValue: "+20 88 000 0000 (Sample)",
      hoursLabel: "Working Hours",
      hoursValue: "Sunday – Thursday, 9:00 AM – 5:00 PM",
    },
    map: {
      heading: "Assiut Office Location",
      subtitle: "Corniche El-Nile, Assiut Governorate, Egypt",
      badge: "DEMO MAP",
      caption:
        "Interactive map embedding will be enabled when live location services are connected.",
    },
  },
  ar: {
    banner: {
      eyebrow: "الاستشارات والدعم في أسيوط",
      heading: "تواصل معنا",
      description:
        "تواصل معنا بخصوص العقارات في أسيوط أو التقييم الذكي أو استفسارات الاستثمار العقاري.",
      demoBadge: "عرض تجريبي للواجهة / DEMO",
      demoNotice:
        "هذه الصفحة عرض تجريبي للواجهة الأمامية فقط؛ يتم التحقق من الحقول محلياً ولا يتم إرسال أو حفظ أي رسائل على خادم خلفي.",
    },
    form: {
      heading: "أرسل رسالة",
      subheading:
        "أكمل الحقول التالية لمعاينة التحقق من صحة البيانات وإشعار الإرسال التجريبي.",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "أدخل اسمك الكامل",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "name@example.com",
      phoneLabel: "رقم الهاتف (اختياري)",
      phonePlaceholder: "مثال: 01000000000",
      subjectLabel: "موضوع الاستفسار",
      subjects: [
        { value: "general", label: "استفسار عام" },
        { value: "viewing", label: "طلب معاينة عقار" },
        { value: "valuation", label: "التقييم الذكي للأسعار" },
        { value: "investment", label: "تحليل الاستثمار" },
      ],
      messageLabel: "الرسالة",
      messagePlaceholder: "كيف يمكننا مساعدتك في سوق أسيوط العقاري؟",
      submitLabel: "إرسال الرسالة",
      errors: {
        name: "يرجى إدخال اسم لا يقل عن حرفين.",
        email: "يرجى إدخال بريد إلكتروني صحيح.",
        phone: "يرجى إدخال رقم هاتف صحيح (7–20 خانة) أو تركه فارغاً.",
        message: "يرجى كتابة رسالة لا تقل عن 10 أحرف.",
      },
      demoResultBadge: "تجريبي فقط",
      demoResultText: (name, subject) =>
        `شكراً لك يا ${name}. تم التحقق من استفسار «${subject}» محلياً، ولكن لم يتم إرسال أو تخزين أي رسالة لعدم اتصال الخدمة الخلفية حالياً.`,
    },
    info: {
      heading: "معلومات التواصل",
      demoBadge: "بيانات تجريبية",
      demoNote:
        "بيانات تواصل توضيحية تجريبية لأسيوط لغرض معاينة الواجهة فقط.",
      addressLabel: "عنوان المكتب",
      addressValue: "كورنيش النيل، أسيوط، مصر (نموذج تجريبي)",
      emailLabel: "البريد الإلكتروني",
      emailValue: "demo@estateiq.example",
      phoneLabel: "الهاتف",
      phoneValue: "+20 88 000 0000 (تجريبي)",
      hoursLabel: "ساعات العمل",
      hoursValue: "الأحد – الخميس، 9:00 صباحاً – 5:00 مساءً",
    },
    map: {
      heading: "موقع المكتب في أسيوط",
      subtitle: "كورنيش النيل، محافظة أسيوط، مصر",
      badge: "خريطة تجريبية",
      caption:
        "سيتم تفعيل الخريطة التفاعلية عند ربط خدمات المواقع والواجهة الخلفية.",
    },
  },
};
