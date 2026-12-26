import { Fragment } from "react";
import Link from "next/link";
import { localizePath } from "@/lib/i18n/config";
import { fieldLabel, fieldValue } from "@/lib/legal/fields";

// Renders one paragraph of legal copy:
//   {key}            → the value from lib/legal/fields.js, or a gold placeholder while it is empty
//   [[slug|label]]   → a link to another legal page
export default function LegalText({ text, locale }) {
  const parts = text.split(/(\{\w+\}|\[\[[^\]]+\]\])/g).filter(Boolean);
  return parts.map((part, i) => {
    const field = part.match(/^\{(\w+)\}$/);
    if (field) return <Field key={i} name={field[1]} locale={locale} />;

    const link = part.match(/^\[\[([^|\]]+)\|([^\]]+)\]\]$/);
    if (link) {
      return (
        <Link key={i} href={localizePath(locale, `/${link[1]}`)} className="bp-legal-link">
          {link[2]}
        </Link>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export function Field({ name, locale }) {
  const value = fieldValue(name, locale);
  if (!value) {
    return (
      <span className="bp-fill" title={locale === "en" ? "To be completed before publishing" : "يُستكمل قبل النشر"}>
        [{fieldLabel(name, locale)}]
      </span>
    );
  }
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return (
      <a href={`mailto:${value}`} dir="ltr" className="bp-legal-link">
        {value}
      </a>
    );
  }
  // Only the approved mobile number is a call link; the CR and other numbers stay plain text.
  if (name === "mobile") {
    return (
      <a href={`tel:${value.replace(/[\s-]/g, "")}`} dir="ltr" className="bp-legal-link">
        {value}
      </a>
    );
  }
  if (name === "cr") {
    return (
      <span dir="ltr" className="whitespace-nowrap">
        {value}
      </span>
    );
  }
  return value;
}