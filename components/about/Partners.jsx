import { getDictionary } from "@/lib/i18n";
import { assetPath } from "@/lib/assetPath";
import { PARTNER_ROWS } from "@/lib/partners";

// "شركاء النجاح": two rows of partner logos drifting in opposite directions (CSS only, see
// .bp-marquee in globals.css). Each row is drawn twice so the loop is seamless; the second
// copy is hidden from screen readers. Hovering pauses the row; reduced motion shows a still grid.
export default function Partners({ locale = "ar" }) {
  const t = getDictionary(locale).about.partners;

  return (
    <section aria-labelledby="partners-title" className="overflow-hidden bg-white pb-24 pt-4 md:pb-28 md:pt-0">
      <div className="mx-auto max-w-[720px] px-6 text-center">
        <p className="inline-flex items-center gap-3 text-[12px] font-bold text-[#9e7412] md:text-[13px]">
          <span aria-hidden="true" className="h-0.5 w-8 bg-[#bb9a5a]" />
          {t.kicker}
          <span aria-hidden="true" className="h-0.5 w-8 bg-[#bb9a5a]" />
        </p>
        <h2
          id="partners-title"
          className="mt-3 font-[family-name:var(--font-alexandria)] text-[30px] font-semibold leading-[1.35] text-[#0a192f] md:mt-4 md:text-[40px]"
        >
          {t.title}
        </h2>
        <p className="mt-3 text-[14px] leading-[1.8] text-[#5b6576] md:text-[16px]">{t.sub}</p>
      </div>

      <div className="mt-9 flex flex-col gap-2.5 md:mt-14 md:gap-4">
        {PARTNER_ROWS.map((row, r) => (
          <div key={r} className="bp-marquee">
            <div className={`bp-marquee__track ${r % 2 ? "bp-marquee__track--rev" : ""}`}>
              {[0, 1].map((copy) => (
                <ul key={copy} className="bp-marquee__set" aria-hidden={copy === 1 ? "true" : undefined}>
                  {row.map((p) => (
                    <li key={p.en} className="bp-partner" title={p[locale]}>
                      {p.logo === "qutrub" ? (
                        <span className="bp-partner__lockup">
                          <img
                            src={assetPath(`/partners/${p.logo}.png`)}
                            alt=""
                            decoding="async"
                            className="bp-partner__logo"
                          />
                          <span className="bp-partner__name">{p[locale]}</span>
                        </span>
                      ) : p.logo ? (
                        <img
                          src={assetPath(`/partners/${p.logo}.png`)}
                          alt={copy === 0 ? p[locale] : ""}
                          decoding="async"
                          className="bp-partner__logo"
                        />
                      ) : (
                        <span className="bp-partner__name">{p[locale]}</span>
                      )}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
