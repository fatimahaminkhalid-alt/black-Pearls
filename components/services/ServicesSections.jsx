import InterestButton from "@/components/contact/InterestButton";
import { getDictionary } from "@/lib/i18n";
import { assetPath } from "@/lib/assetPath";
import Link from "next/link";
import { localizePath } from "@/lib/i18n/config";

// Services page sections (Figma "خدماتنا": "INTERACTIVE SERVICES EXPLORER" and the platform card).
// Text comes from lib/i18n/{ar,en}.js (services.*).

// The platform's address. Empty = the "learn more" link stays hidden (until the page is approved).
const AGENCE_URL = "";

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

      <AgencePlatform locale={locale} />
    </section>
  );
}

function AgencePlatform({ locale }) {
  const t = getDictionary(locale).services.agence;

  return (
    <article
      id="agence"
      data-reveal
      className="scroll-mt-24 mx-auto mt-24 flex max-w-[1312px] flex-col-reverse items-center gap-10 overflow-hidden rounded-[32px] border border-[#b38600]/20 bg-[#071a2e] p-8 shadow-[5px_10px_15px_5px_rgba(17,24,39,0.3)] backdrop-blur-[6px] md:mt-[176px] md:p-12 lg:min-h-[460px] lg:flex-row lg:gap-16"
    >
      <div className="flex w-full flex-1 flex-col lg:min-h-[362px]">
        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-[#b38600]/40 bg-[#b38600]/10 px-3 py-1 text-[13px] leading-5 text-[#e8ca65]">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-[#e8ca65]" />
          {t.status}
        </p>
        <h2 className="mt-4 leading-10 text-white">
          <span className="font-[family-name:var(--font-alexandria)] text-[28px] md:text-[32px]">{t.name} </span>
          <span className="text-[15px] text-[#94a3b8]">{t.tagline}</span>
        </h2>

        <p className="mt-6 text-[17px] leading-[29.25px] text-[#94a3b8] md:mt-10 md:text-[18px]">
          {t.desc}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 lg:mt-auto">
          {AGENCE_URL && (
          <a
            href={AGENCE_URL}
            target="_blank"
            rel="noopener"
            className="group inline-flex items-center gap-2 text-[15px] leading-5 text-[#cea82e] transition-colors hover:text-[#e8ca65]"
          >
            {t.link}
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="size-[18px] transition-transform duration-300 ltr:-scale-x-100 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1 motion-reduce:transition-none"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 8 8 12 12 16" />
              <line x1="16" y1="12" x2="8" y2="12" />
            </svg>
          </a>
          )}

          <InterestButton className="ms-auto rounded-xl bg-[linear-gradient(132deg,#b38600_0%,#d4af37_100%)] px-10 py-4 text-[16px] font-bold leading-6 text-[#001529] shadow-[0_4px_14px_rgba(179,134,0,0.25)] transition-[translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(179,134,0,0.35)] motion-reduce:transition-none" />
        </div>
      </div>

      <img
        src={assetPath("/services/agence-logo.png")}
        alt={t.logoAlt}
        width={201}
        height={303}
        className="h-[200px] w-auto shrink-0 object-contain md:h-[303px] md:w-[201px]"
      />
    </article>
  );
}
