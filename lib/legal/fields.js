// بيانات الصفحات القانونية (شروط الاستخدام، الحوكمة، الخصوصية، الملكية الفكرية) والتذييل.
// كل حقل له قيمة value وعنوان يظهر مكانه إذا كانت القيمة فارغة.
// لتعبئة حقل: اكتب القيمة بين علامتي التنصيص في value.
//   - نص واحد للغتين: value: "1010000000"
//   - نص مختلف لكل لغة: value: { ar: "...", en: "..." }
// الحقل الفارغ يظهر في الموقع بإطار ذهبي متقطع حتى يسهل العثور عليه قبل النشر.
//
// Legal page data. Fill `value`; an empty value shows a dashed gold placeholder on the site.

export const LEGAL_FIELDS = {
  cr: {
    value: "1010957559",
    ar: "رقم السجل التجاري",
    en: "commercial registration number",
  },
  address: {
    value: { ar: "الرياض", en: "Riyadh" },
    ar: "العنوان التجاري",
    en: "business address",
  },
  email: {
    value: "info@blackpearls.sa",
    ar: "بريد التواصل",
    en: "email",
  },
  mobile: {
    value: "",
    ar: "رقم الجوال المعتمد",
    en: "approved mobile number",
  },
  effectiveDate: {
    value: "", // مثال: { ar: "1 ديسمبر 2026", en: "1 December 2026" }
    ar: "اليوم والشهر والسنة",
    en: "date",
  },
  governanceEmail: {
    value: "info@blackpearls.sa",
    ar: "البريد المعتمد",
    en: "email",
  },
  privacyEmail: {
    value: "info@blackpearls.sa",
    ar: "بريد الخصوصية",
    en: "privacy email",
  },
  rightsEmail: {
    value: "info@blackpearls.sa",
    ar: "بريد الحقوق",
    en: "rights email",
  },

  // ---- سياسة الخصوصية: تفاصيل التشغيل الفعلية ----
  formFields: {
    // الحقول الموجودة فعلاً في نموذجي التواصل وتسجيل اهتمام الوكلاء بالموقع
    value: {
      ar: "نوع الطلب واسمك وبريدك الإلكتروني، ورقم جوالك واسم جهتك إن أضفتهما (اختياريان)، والخدمة التي اخترتها عند طلب خدمة، وفي قائمة الاهتمام بأيجنس صفتك وبريدك الإلكتروني فقط،",
      en: "the request type, your name and email address, your mobile number and organisation if you add them (both optional), the service you chose when requesting one, and, for the Agence interest list, only your role and email address,",
    },
    ar: "حقول النموذج الفعلية",
    en: "actual form fields",
  },
  legalBasis: {
    value: "",
    ar: "المسوغ النظامي الفعلي",
    en: "applicable legal basis",
  },
  techData: {
    value: "",
    ar: "أضف فئات البيانات التقنية الفعلية، ومنها ملفات الارتباط إن استُخدمت، وأغراضها ومسوغها وخيارات إدارتها",
    en: "List any technical data actually collected, including cookies if used, along with its purpose, legal basis and controls.",
  },
  storageSystem: {
    value: "",
    ar: "نظام الحفظ الفعلي",
    en: "actual system",
  },
  providers: {
    value: "",
    ar: "فئات مقدمي الاستضافة أو البريد أو الخدمات الفعليين",
    en: "actual categories of service providers",
  },
  transfer: {
    value: "",
    ar: "بيّن وجود معالجة أو نقل خارج المملكة عند انطباقه والضوابط المعتمدة",
    en: "Describe any processing or transfer outside Saudi Arabia and the applicable safeguards.",
  },
  retention: {
    value: "",
    ar: "المدة لكل غرض أو معيار تحديدها",
    en: "retention periods or criteria",
  },
};

// The value of a field in one language, or "" when it is still empty.
export function fieldValue(key, locale) {
  const v = LEGAL_FIELDS[key]?.value;
  if (!v) return "";
  return typeof v === "string" ? v : v[locale] || "";
}

// The placeholder label shown while a field is empty.
export function fieldLabel(key, locale) {
  return LEGAL_FIELDS[key]?.[locale] || key;
}