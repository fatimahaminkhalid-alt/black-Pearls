"use client";

import { useId, useState } from "react";
import { validateLead } from "@/lib/leadValidation";
import { ArrowIcon, ShieldCheckIcon } from "@/components/contact/icons";
import { useI18n } from "@/components/I18nProvider";
import { localizePath } from "@/lib/i18n/config";
import { withBase } from "@/lib/basePath";

// Shared form used by the Contact page and the agencies interest dialog (Figma "Premium Form").
// Validates in the browser with the same rules as the server, posts to /contact.php (public/contact.php),
// and calls onSuccess() so the parent can show the thank-you toast.

// Field structure only; labels and placeholders come from lib/i18n/{ar,en}.js (form.contact / form.agence).
export const contactFields = [
  { name: "type", required: true, options: true }, // partnership / service / inquiry
  { name: "name", required: true, autoComplete: "name" },
  { name: "email", type: "email", required: true, ltr: true, autoComplete: "email" },
  { name: "phone", type: "tel", optional: true, ltr: true, autoComplete: "tel" }, // email is enough to reply
  { name: "organization", autoComplete: "organization" },
  { name: "message", required: true, textarea: true },
];

export const agenceFields = [
  { name: "role", required: true, options: true }, // client / agency / freelancer
  { name: "name", required: true, autoComplete: "name" },
  { name: "email", type: "email", required: true, ltr: true, autoComplete: "email" },
  { name: "phone", type: "tel", required: true, ltr: true, autoComplete: "tel" },
  { name: "organization", autoComplete: "organization" },
  { name: "service", required: true },
];

const inputBase =
  "w-full rounded-[2px] border bg-[#1f2937]/35 px-[21px] text-[14px] font-light leading-5 text-[#f6f3ee] outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#a0a0a0]";
const inputOk = "border-[#a0a0a0]/25 focus:border-[#bb9a5a]/70 focus:shadow-[0_0_0_3px_rgba(187,154,90,0.15)]";
const inputError = "border-[#f87171]/70 focus:border-[#f87171] focus:shadow-[0_0_0_3px_rgba(248,113,113,0.18)]";

// initial: starting values, e.g. { type: "service", service: "..." } when the visitor came from a
// "request this service" button; "service" is sent along and shown above the fields.
export default function LeadForm({ kind, fields, onSuccess, initial = {} }) {
  const { locale, t: dict } = useI18n();
  const t = dict.form;
  const text = t[kind];
  const uid = useId();
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | failed

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const found = validateLead(kind, data, locale);
    setErrors(found);
    if (Object.keys(found).length) {
      form.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(withBase("/contact.php"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, kind, locale }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.ok) {
        if (body.errors) setErrors(body.errors);
        setStatus("failed");
        return;
      }
      form.reset();
      setStatus("idle");
      onSuccess?.();
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="relative flex flex-col gap-6">
      {/* the service the visitor chose on the Services page */}
      {kind === "contact" && initial.service && (
        <p className="rounded-[2px] border border-[#bb9a5a]/30 bg-[#bb9a5a]/10 px-4 py-3 text-[13px] leading-5 text-[#f6f3ee]">
          <span className="text-[#bb9a5a]">{t.serviceChosen}</span> {initial.service}
          <input type="hidden" name="service" value={initial.service} />
        </p>
      )}

      {/* spam trap, hidden from people and screen readers */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="pointer-events-none absolute start-0 top-0 size-px overflow-hidden opacity-0" />

      {fields.map((f) => {
        const id = `${uid}-${f.name}`;
        const err = errors[f.name];
        const Tag = f.options ? "select" : f.textarea ? "textarea" : "input";
        return (
          <div key={f.name} className={`relative flex flex-col gap-2 ${f.textarea ? "pb-2.5" : ""}`}>
            <div className="flex items-start justify-between">
              <label htmlFor={id} className="text-[12px] font-medium leading-5 text-[#f6f3ee]">
                {text[f.name].label}
              </label>
              <span className={`text-[12px] font-light leading-4 transition-colors ${err ? "text-[#f87171]" : f.required ? "text-[#bb9a5a]" : "text-[#a0a0a0]"}`}>
                {f.required ? t.required : f.optional ? t.optional : t.recommended}
              </span>
            </div>
            <Tag
              id={id}
              name={f.name}
              type={f.textarea || f.options ? undefined : f.type || "text"}
              rows={f.textarea ? 5 : undefined}
              placeholder={f.options ? undefined : text[f.name].placeholder}
              defaultValue={f.options ? initial[f.name] || "" : undefined}
              autoComplete={f.autoComplete}
              inputMode={f.type === "tel" ? "tel" : undefined}
              dir={f.ltr ? "ltr" : undefined}
              required={f.required}
              aria-required={f.required || undefined}
              aria-invalid={err ? true : undefined}
              aria-describedby={err ? `${id}-err` : undefined}
              className={`${inputBase} ${f.ltr && locale === "ar" ? "text-right" : ""} ${
                f.textarea ? "min-h-[134px] resize-y py-[17px]" : "h-[58px] py-0"
              } ${f.options ? "cursor-pointer appearance-none pe-12" : ""} ${err ? inputError : inputOk}`}
            >
              {f.options ? (
                <>
                  <option value="" disabled className="bg-[#0a192f]">
                    {text[f.name].placeholder}
                  </option>
                  {text[f.name].options.map((o) => (
                    <option key={o.value} value={o.value} className="bg-[#0a192f] text-[#f6f3ee]">
                      {o.label}
                    </option>
                  ))}
                </>
              ) : null}
            </Tag>
            {f.options && (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="pointer-events-none absolute end-[18px] top-[49px] size-4 text-[#bb9a5a]"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            )}
            {err && (
              <p id={`${id}-err`} className="text-[11.5px] leading-4 text-[#f87171]">
                {err}
              </p>
            )}
          </div>
        );
      })}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
        <p className="flex items-start gap-2 text-[12px] leading-5 text-[#a0a0a0] md:min-w-0 md:flex-1">
          <ShieldCheckIcon className="mt-0.5 size-4 shrink-0 text-[#bb9a5a]" />
          <span>
            {t.privacy}.{" "}
            {/* new tab, so whatever was typed in the form is kept */}
            <a
              href={localizePath(locale, "/privacy")}
              target="_blank"
              rel="noopener"
              className="text-[#bb9a5a] underline decoration-[#bb9a5a]/40 underline-offset-4 transition-colors hover:text-[#e8ca65]"
            >
              {t.privacyLink}
            </a>
          </span>
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center justify-center gap-3 rounded-[2px] bg-[linear-gradient(136deg,#d4af37_0%,#bb9a5a_100%)] px-10 py-4 text-[14px] font-bold leading-5 tracking-[1.4px] text-black shadow-[0_4px_10px_rgba(187,154,90,0.25)] transition-[translate,box-shadow,opacity] duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(187,154,90,0.35)] disabled:cursor-wait disabled:opacity-70 motion-reduce:transition-none"
        >
          {status === "sending" ? t.sending : t.send}
          <ArrowIcon className="size-4 ltr:-scale-x-100" />
        </button>
      </div>

      {status === "failed" && !Object.keys(errors).length && (
        <p role="alert" className="text-[12px] leading-5 text-[#f87171]">
          {t.failed}
        </p>
      )}
    </form>
  );
}