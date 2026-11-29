"use client";

import { useEffect, useRef } from "react";
import { playHeroEntrance } from "@/lib/heroEntrance";

// Compact hero for the legal pages, with the same entrance timeline as the other heroes.
export default function LegalHero({ title, lead }) {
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

      <h1
        data-enter="line1"
        className="font-[family-name:var(--font-alexandria)] text-[34px] font-bold leading-[1.3] tracking-[-0.02em] text-[#f6f3ee] md:text-[52px]"
      >
        {title}
      </h1>

      <p data-enter="line2" className="mt-5 max-w-[640px] text-[15px] leading-[1.8] text-[#a0a0a0] md:text-[17px]">
        {lead}
      </p>
    </section>
  );
}