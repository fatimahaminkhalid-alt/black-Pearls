import Link from "next/link";
import { localizePath } from "@/lib/i18n/config";
import { getLegal, LEGAL_PAGES } from "@/lib/legal/content";
import LegalHero from "@/components/legal/LegalHero";
import LegalText, { Field } from "@/components/legal/LegalText";
import { languageAlternates, shareMetadata } from "@/lib/i18n/server";

// Shared layout of the four legal pages: hero, switcher between the pages,
// a sticky table of contents (desktop) and the numbered sections.
export default function LegalPage({ slug, locale = "ar" }) {
  const { ui, pages } = getLegal(locale);
  const page = pages[slug];
  const num = (i) => String(i + 1).padStart(2, "0");

  return (
    <>
      <LegalHero kicker={ui.kicker} title={page.title} lead={page.lead}>
        {ui.effective} <Field name="effectiveDate" locale={locale} />
      </LegalHero>

      <section className="bg-[#f7f5f0] px-6 pb-24 md:pb-32">
        {/* switch between the four legal pages */}
        <nav aria-label={ui.pagesNav} className="relative z-10 mx-auto -mt-8 max-w-[1100px]">
          <ul className="bp-legal-tabs">
            {LEGAL_PAGES.map((s) => (
              <li key={s}>
                <Link href={localizePath(locale, `/${s}`)} aria-current={s === slug ? "page" : undefined}>
                  {pages[s].label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mx-auto mt-16 grid max-w-[1100px] gap-14 md:mt-20 md:grid-cols-[230px_1fr] md:gap-20">
          {/* table of contents */}
          <aside className="hidden md:block">
            <div className="sticky top-10">
              <p className="text-[12px] font-bold tracking-[0.04em] text-[#805b13]">{ui.toc}</p>
              <ol className="mt-5 space-y-1 border-s border-[#111827]/10">
                {page.sections.map((s, i) => (
                  <li key={s.title}>
                    <a href={`#section-${i + 1}`} className="bp-legal-toc">
                      <span className="font-[family-name:var(--font-alexandria)] text-[#805b13]">{num(i)}</span>
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <article className="min-w-0">
            {page.sections.map((s, i) => (
              <section
                key={s.title}
                id={`section-${i + 1}`}
                className="scroll-mt-10 border-t border-[#111827]/10 py-10 first:border-t-0 first:pt-0 md:py-12"
              >
                <p className="font-[family-name:var(--font-alexandria)] text-[14px] font-medium text-[#805b13]">{num(i)}</p>
                <h2 className="mt-2 font-[family-name:var(--font-alexandria)] text-[24px] font-bold leading-[1.4] text-[#0b1f3a] md:text-[28px]">
                  {s.title}
                </h2>
                <p className="mt-5 text-[16px] leading-[2] text-[#374151] md:text-[17px]">
                  <LegalText text={s.body} locale={locale} />
                </p>
              </section>
            ))}

            <div data-reveal className="mt-6 flex flex-col items-start gap-6 rounded-2xl bg-[#0b1f3a] p-8 text-[#f7f5f0] md:flex-row md:items-center md:justify-between md:p-10">
              <div>
                <p className="font-[family-name:var(--font-alexandria)] text-[20px] font-bold">{ui.askTitle}</p>
                <p className="mt-2 text-[14px] leading-[1.8] text-[#94a3b8]">{ui.askBody}</p>
              </div>
              <Link
                href={localizePath(locale, "/contact")}
                className="shrink-0 rounded-md bg-[#e8ca65] px-8 py-3 text-[15px] font-bold text-[#071a2e] transition-opacity hover:opacity-90"
              >
                {ui.askCta}
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}

// <title>, description and language alternates for a legal page.
export function legalMetadata(slug, locale) {
  const page = getLegal(locale).pages[slug];
  const path = `/${slug}`;
  const brand = locale === "en" ? "Black Pearls" : "اللؤلؤ الأسود";
  const title = `${page.title} | ${brand}`;
  return {
    title,
    description: page.description,
    alternates: languageAlternates(locale, path),
    ...shareMetadata(locale, path, title, page.description),
  };
}
