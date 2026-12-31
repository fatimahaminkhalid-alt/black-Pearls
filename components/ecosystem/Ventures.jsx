import InterestButton from "@/components/contact/InterestButton";
import { getDictionary } from "@/lib/i18n";
import { assetPath } from "@/lib/assetPath";
import { VENTURES } from "@/lib/ventures";

// "مشاريعنا": the approved Black Pearls ventures, each with its current stage.
// "استكشف مشاريعنا" on the home page lands here (#ventures). Projects live in lib/ventures.js.
const STAGE_STYLE = {
  idea: "border-[#76849f]/40 bg-[#76849f]/10 text-[#c9d1df]",
  building: "border-[#5b8def]/40 bg-[#5b8def]/10 text-[#b9cdf7]",
  prelaunch: "border-[#b38600]/40 bg-[#b38600]/10 text-[#e8ca65]",
  live: "border-[#34d399]/40 bg-[#34d399]/10 text-[#a7f3d0]",
};

export default function Ventures({ locale }) {
  const t = getDictionary(locale).ecosystem.ventures;

  return (
    <section id="ventures" className="scroll-mt-24 bg-[#071a2e] px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-[1184px]">
        <header className="max-w-[760px]">
          <p className="text-[14px] font-medium leading-5 text-[#e8ca65]">{t.kicker}</p>
          <h2 className="mt-3 font-[family-name:var(--font-alexandria)] text-[32px] font-medium leading-[48px] tracking-[-0.015em] text-[#f7f5f0] md:text-[40px] md:leading-[52px]">
            {t.title}
          </h2>
          <p className="mt-3 text-[15px] leading-[26px] text-[#a6b0c3] md:text-[16px]">{t.sub}</p>
        </header>

        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {VENTURES.map((v) => {
            const item = t.items[v.id];
            return (
              <li
                key={v.id}
                data-reveal
                className="flex flex-col rounded-2xl border border-[#b38600]/20 bg-[#0b2340] p-7 shadow-[0_10px_30px_rgba(0,0,0,0.25)]"
              >
                <div className="flex items-start justify-between gap-4">
                  {v.logo ? (
                    <img src={assetPath(v.logo)} alt="" width={56} height={84} className="h-[72px] w-auto object-contain" />
                  ) : (
                    <span aria-hidden="true" className="size-[72px]" />
                  )}
                  <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[13px] leading-5 ${STAGE_STYLE[v.stage]}`}>
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
                    <span className="sr-only">{t.stageLabel}: </span>
                    {t.stages[v.stage]}
                  </span>
                </div>
                <h3 className="mt-6 text-[22px] font-bold leading-[30px] text-[#f7f5f0]">{item.name}</h3>
                <p className="mt-1 text-[14px] leading-[22px] text-[#e8ca65]/90">{item.tagline}</p>
                <p className="mt-4 flex-1 text-[15px] leading-[25px] text-[#a6b0c3]">{item.desc}</p>
                {(v.url || v.interest) && (
                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
                    {v.interest && (
                      <InterestButton className="rounded-xl bg-[linear-gradient(132deg,#b38600_0%,#d4af37_100%)] px-6 py-3 text-[15px] font-bold leading-6 text-[#001529] shadow-[0_4px_14px_rgba(179,134,0,0.25)] transition-[translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(179,134,0,0.35)] motion-reduce:transition-none" />
                    )}
                    {v.url && (
                      // the project's own site, in a new tab
                      <a
                        href={v.url}
                        target="_blank"
                        rel="noopener"
                        className="group inline-flex items-center gap-2 text-[15px] font-bold leading-6 text-[#e8ca65] transition-colors hover:text-[#ffdf98]"
                      >
                        {t.more}
                        <span className="sr-only"> {item.name}</span>
                        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[18px] transition-transform duration-300 ltr:-scale-x-100 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1 motion-reduce:transition-none" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="19" y1="12" x2="5" y2="12" />
                          <polyline points="12 19 5 12 12 5" />
                        </svg>
                      </a>
                    )}
                  </div>
                )}
              </li>
            );
          })}

          {/* placeholder until more projects are approved for publishing */}
          <li className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#76849f]/40 p-7 text-center">
            <p className="text-[17px] font-bold leading-7 text-[#c9d1df]">{t.soonTitle}</p>
            <p className="mt-2 max-w-[260px] text-[14px] leading-[22px] text-[#76849f]">{t.soonBody}</p>
          </li>
        </ul>
      </div>
    </section>
  );
}