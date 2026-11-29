"use client";

import { useEffect, useRef } from "react";
import { playHeroEntrance } from "@/lib/heroEntrance";

// Compact hero for the legal pages, with the same entrance timeline as the other heroes.
export default function LegalHero({ kicker, title, lead, children }) {
  const heroRef = useRef(null);
  useEffect(() => playHeroEntrance(heroRef.current), []);

  return (
    <section
      ref={heroRef}
      data-hero
      className="relative isolate flex min-h-[460px] flex-col items-center overflow-hidden bg-[#0a192f] px-6 pb-24 pt-[160px] text-center md:h-[560px] md:pb-0 md:pt-[220px]"
    >
      {/* data-hero-video gets the slow scroll zoom from Motion.jsx */}
      <img
        data-hero-video
        src="/about-hero.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_30%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(7,19,34,0.9)_0%,rgba(10,25,47,0.88)_60%,rgba(10,25,47,0.97)_100%)]"
      />

      <p
        data-enter="kicker"
        className="inline-flex items-center gap-2 rounded-full border border-[#bb9a5a]/30 bg-[#bb9a5a]/10 px-4 py-1.5 text-[12px] leading-4 tracking-[0.04em] text-[#e8ca65]"
      >
        <span aria-hidden="true" className="size-1.5 rounded-full bg-[#e8ca65]" />
        {kicker}
      </p>

      <h1
        data-enter="line1"
        className="mt-7 font-[family-name:var(--font-alexandria)] text-[34px] font-bold leading-[1.3] tracking-[-0.02em] text-[#f6f3ee] md:text-[52px]"
      >
        {title}
      </h1>

      <p data-enter="line2" className="mt-5 max-w-[640px] text-[15px] leading-[1.8] text-[#a0a0a0] md:text-[17px]">
        {lead}
      </p>

      <div data-enter="sub" className="mt-6 text-[13px] text-[#94a3b8]">
        {children}
      </div>
    </section>
  );
}