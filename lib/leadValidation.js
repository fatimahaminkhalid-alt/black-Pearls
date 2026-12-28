// Shared by the browser forms; public/contact.php applies the same rules on the server.

export const LEAD_KINDS = {
  contact: ["type", "name", "email", "message"], // required fields (mobile is optional here)
  agence: ["role", "email"], // launch-notice list: who they are + where to write
};

// "I am" choices in the Agence interest form
export const AGENCE_ROLES = ["client", "agency", "freelancer"];
// "Request type" choices in the Contact form
export const CONTACT_TYPES = ["partnership", "service", "inquiry"];

const LIMITS = { name: 120, email: 160, phone: 20, organization: 160, service: 160, message: 4000 };

export const MESSAGES = {
  ar: {
    required: "هذا الحقل مطلوب.",
    tooLong: "النص أطول من المسموح.",
    email: "يرجى إدخال بريد إلكتروني صحيح.",
    phone: "يرجى إدخال رقم جوال سعودي صحيح يبدأ بـ 05.",
    unknown: "نوع الطلب غير معروف.",
    invalid: "طلب غير صالح.",
  },
  en: {
    required: "This field is required.",
    tooLong: "This text is too long.",
    email: "Please enter a valid email address.",
    phone: "Please enter a valid Saudi mobile number starting with 05.",
    unknown: "Unknown request type.",
    invalid: "Invalid request.",
  },
};

// Arabic-Indic (٠١٢…) and Persian (۰۱۲…) digits → 0-9, then drop spaces, dashes and brackets.
export const toLatinDigits = (v = "") =>
  String(v).replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) & 0xf));
export const normalizePhone = (v = "") => toLatinDigits(v).replace(/[\s\-()]/g, "");

export function validateLead(kind, data = {}, locale = "ar") {
  const m = MESSAGES[locale] || MESSAGES.ar;
  const errors = {};
  const required = LEAD_KINDS[kind];
  if (!required) return { _form: m.unknown };

  for (const field of required) {
    if (!String(data[field] ?? "").trim()) errors[field] = m.required;
  }
  for (const [field, max] of Object.entries(LIMITS)) {
    if (String(data[field] ?? "").length > max) errors[field] = m.tooLong;
  }
  if (kind === "contact" && !errors.type && !CONTACT_TYPES.includes(String(data.type))) {
    errors.type = m.required;
  }
  if (kind === "agence" && !errors.role && !AGENCE_ROLES.includes(String(data.role))) {
    errors.role = m.required;
  }
  if (!errors.email && data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(data.email).trim())) {
    errors.email = m.email;
  }
  if (!errors.phone && data.phone && !/^(05\d{8}|\+9665\d{8}|9665\d{8})$/.test(normalizePhone(data.phone))) {
    errors.phone = m.phone;
  }
  return errors;
}