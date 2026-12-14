import { getDictionary } from "@/lib/i18n";
import { assetPath } from "@/lib/assetPath";
import { PARTNER_ROWS } from "@/lib/partners";

// "شركاء النجاح": two rows of partner logos drifting in opposite directions (CSS only, see
// .bp-marquee in globals.css), with the same motion as the approved design in both languages.
// Each row is drawn twice so the loop is seamless; hovering pauses the row.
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
        {/* <p className="mt-3 text-[14px] leading-[1.8] text-[#5b6576] md:text-[16px]">{t.sub}</p> */}
      </div>

      <div className="mt-9 flex flex-col gap-2.5 md:mt-14 md:gap-4">
        {PARTNER_ROWS.map((row, r) => (
          <div key={r} className="bp-marquee">
            {/* the row twice in one track, exactly like the design: the track slides by half its width and loops */}
            <ul className={`bp-marquee__track ${r % 2 ? "bp-marquee__track--rev" : ""}`}>
              {[...row, ...row].map((p, i) => {
                const copy = i >= row.length; // second pass: hidden from screen readers
                return (
                  <li key={i} className="bp-partner" title={p[locale]} aria-hidden={copy ? "true" : undefined}>
                    {p.logo && p.withName ? (
                      // a mark with no lettering: show the name beside it
                      <span className="bp-partner__lockup">
                        <img src={assetPath(`/partners/${p.logo}.png`)} alt="" decoding="async" className="bp-partner__logo bp-partner__logo--mark" />
                        <span className="bp-partner__name">{p[locale]}</span>
                      </span>
                    ) : p.logo ? (
                      <img src={assetPath(`/partners/${p.logo}.png`)} alt={copy ? "" : p[locale]} decoding="async" className="bp-partner__logo" />
                    ) : (
                      <span className="bp-partner__name">{p[locale]}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}