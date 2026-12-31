import { getDictionary } from "@/lib/i18n";
import Link from "next/link";
import { localizePath } from "@/lib/i18n/config";

// Services page section (Figma "خدماتنا": "INTERACTIVE SERVICES EXPLORER").
// Text comes from lib/i18n/{ar,en}.js (services.*). The Agence card now lives on the
// Ecosystem page with the other ventures (components/ecosystem/Ventures.jsx).

export function ServicesExplorer({ locale = "ar" }) {
  const t = getDictionary(locale).services.explorer;
  const en = locale === "en";

  return (
    <section className="bg-[#faf9f6] px-6 pb-24 pt-14 md:pb-36">
      <div className="mx-auto max-w-[1060px]">
        <h2 className={en ? "text-[20px] font-light leading-10 tracking-[0.4em] text-[#1a1c1a]" : "text-[24px] leading-10 text-[#1a1c1a]"}>{t.heading}</h2>

        {/* 3 + 2 cards, centred like the Figma pyramid. */}
        <ul className="mx-auto mt-12 grid max-w-[1030px] justify-center gap-6 sm:grid-cols-2 md:mt-[78px] md:flex md:flex-wrap md:gap-x-[140px] md:gap-y-[85px]">
          {t.items.map((s, i) => (
            <li
              key={s.title}
              id={`service-${i + 1}`}
              className="group flex min-h-[220px] scroll-mt-28 flex-col items-center rounded-[15px] bg-white/10 px-4 pb-6 pt-[18px] text-center shadow-[6px_6px_20px_rgba(0,0,0,0.15)] transition-[opacity,translate,box-shadow] duration-500 ease-out target:ring-2 target:ring-[#b38600]/60 md:min-h-[290px] md:w-[250px] [@media(hover:hover)]:opacity-60 [@media(hover:hover)]:hover:-translate-y-1.5 [@media(hover:hover)]:hover:opacity-100 [@media(hover:hover)]:hover:shadow-[6px_14px_30px_rgba(179,134,0,0.18)] [@media(hover:hover)]:focus-within:opacity-100 [@media(hover:hover)]:target:opacity-100 motion-reduce:transition-none"
            >
              <h3
                className={`font-[family-name:var(--font-alexandria)] font-medium tracking-[-0.02em] text-[#9e7412] ${
                  en ? "text-[24px] leading-[44px] md:text-[25px]" : "text-[28px] leading-[52px] md:text-[30px]"
                }`}
              >
                {s.title}
              </h3>
              <p
                className={`font-normal text-[#334155] ${
                  en
                    ? "mt-4 text-[18px] leading-[30px] md:mt-[22px] md:text-[19px] md:leading-[32px]"
                    : "mt-4 text-[21px] leading-[44px] tracking-[-0.02em] md:mt-[27px] md:text-[22px] md:leading-[52px]"
                }`}
              >
                {s.desc}
              </p>
              {/* opens the contact form with "service request" and this service already chosen */}
              <Link
                href={`${localizePath(locale, "/contact")}?type=service&service=${encodeURIComponent(s.title)}#contact-form`}
                className="mt-auto inline-flex items-center gap-1.5 rounded-full border border-[#b38600]/40 px-4 py-2 text-[14px] font-medium text-[#8a6700] transition-colors hover:border-[#b38600] hover:bg-[#b38600] hover:text-white focus-visible:outline-2 focus-visible:outline-[#b38600]"
              >
                {t.request}
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 ltr:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5M11 6l-6 6 6 6" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}