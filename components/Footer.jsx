"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDictionary } from "@/lib/i18n";
import { localizePath } from "@/lib/i18n/config";
import { fieldValue } from "@/lib/legal/fields";
import { assetPath } from "@/lib/assetPath";

export default function Footer({ locale = "ar" }) {
  const pathname = usePathname();
  locale = pathname === "/en" || pathname.startsWith("/en/") ? "en" : locale;
  const t = getDictionary(locale).footer;
  const href = (p) => localizePath(locale, p);
  // CR and phone come from lib/legal/fields.js (same source as the legal pages)
  const cr = fieldValue("cr", locale);
  const mobile = fieldValue("mobile", locale);

  return (
    <footer className="bg-[#071a2e] px-6 pt-20 text-[#94a3b8]">
      <div className="mx-auto grid max-w-[1240px] gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-5">
          <img src={assetPath(`/logo-${locale}.png`)} alt={t.logoAlt} width={88} height={88} className="size-[88px] rounded-full ring-1 ring-white/10" />
          <p className="max-w-[330px] text-[12px] leading-[1.9]">{t.about}</p>
          <p className="text-[12px]">
            <span className="font-semibold text-[#e8ca65]">{t.hqLabel}</span> {t.hq}
          </p>
        </div>

        <FooterCol title={t.ecosystemTitle} items={t.ecosystemLinks.map((l) => [l.label, href(l.href)])} />
        <FooterCol title={t.capabilitiesTitle} items={t.capabilities.map((label) => [label, href("/services")])} />

        <div>
          <p className="mb-4 text-[14px] font-bold text-white">{t.contactTitle}</p>
          <ul className="space-y-3 text-[12px]">
            <li>
              {t.crLabel}{" "}
              {cr ? <span className="text-white" dir="ltr">{cr}</span> : <span className="text-[#e8ca65]">{t.toBeAdded}</span>}
            </li>
            <li>
              {t.emailLabel}{" "}
              <a className="text-white hover:text-[#e8ca65]" href="mailto:info@blackpearls.sa">info@blackpearls.sa</a>
            </li>
            <li>
              {t.phoneLabel}{" "}
              {mobile ? (
                <a className="text-white hover:text-[#e8ca65]" href={`tel:${mobile.replace(/[\s-]/g, "")}`} dir="ltr">
                  {mobile}
                </a>
              ) : (
                <span className="text-[#e8ca65]">{t.toBeAdded}</span>
              )}
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-[1240px] flex-wrap items-center justify-between gap-4 border-t border-white/10 py-6 text-[12px]">
        <p>{t.copyright}</p>
        <nav aria-label={t.legalAria}>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {t.legal.map((l) => (
              <li key={l.href}>
                <Link href={href(l.href)} className="hover:text-[#e8ca65]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }) {
  return (
    <div>
      <p className="mb-4 text-[14px] font-bold text-white">{title}</p>
      <ul className="space-y-3 text-[12px]">
        {items.map(([label, href]) => (
          <li key={label}>
            <Link href={href} className="hover:text-[#e8ca65]">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
