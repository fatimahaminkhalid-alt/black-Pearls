"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { playHeroEntrance } from "@/lib/heroEntrance";
import { useI18n } from "@/components/I18nProvider";
import { assetPath } from "@/lib/assetPath";

// Hero laid out on one 1440×1280 frame that scales with the viewport width (--u = 1/1440 of it).
// Entrance motion is a single Web Animations timeline (lib/heroEntrance.js).
export default function Hero() {
  const { t: dict, href } = useI18n();
  const t = dict.hero;
  const heroRef = useRef(null);
  const videoRef = useRef(null);
  // The background film can be stopped with the button in the corner. It stays still for
  // visitors who ask their device for reduced motion, and the choice holds for the visit.
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const stopEntrance = playHeroEntrance(heroRef.current);

    const video = videoRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stoppedByVisitor = false;
    try {
      stoppedByVisitor = sessionStorage.getItem("bp-hero-paused") === "1";
    } catch {}
    let tween;
    if ((reduce.matches || stoppedByVisitor) && video) {
      video.pause();
      setPaused(true);
    } else if (video) {
      video.play().catch(() => setPaused(true));
      // Arch-shaped opening: the skyline grows out of an arch, like the reel's transition.
      tween = gsap.fromTo(
        video,
        { clipPath: "inset(38% 26% 0% 26% round 999px 999px 0px 0px)" },
        { clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)", duration: 2, ease: "power3.inOut" }
      );
    }

    return () => {
      stopEntrance();
      if (tween) tween.kill();
    };
  }, []);

  function toggleVideo() {
    const video = videoRef.current;
    if (!video) return;
    const next = !paused;
    if (next) video.pause();
    else video.play().catch(() => {});
    setPaused(next);
    try {
      sessionStorage.setItem("bp-hero-paused", next ? "1" : "0");
    } catch {}
  }

  return (
    <section ref={heroRef} data-hero className="bp-hero">
      {/* silent 5-second loop: 1.6 MB on computers, 0.7 MB on phones; the poster shows at once */}
      <video
        ref={videoRef}
        data-hero-video
        className="bp-hero__video"
        poster={assetPath("/hero-poster.jpg")}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src={assetPath("/hero-bg.mp4")} type="video/mp4" media="(min-width: 821px)" />
        <source src={assetPath("/hero-bg-sm.mp4")} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggleVideo}
        aria-pressed={paused}
        aria-label={paused ? t.videoPlay : t.videoPause}
        title={paused ? t.videoPlay : t.videoPause}
        className="bp-hero__toggle"
      >
        {paused ? (
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
            <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        )}
      </button>
      <div className="bp-hero__shade" aria-hidden="true" />

      <h1 className="bp-title">
        <span className="bp-kicker" data-enter="kicker">{t.kicker}</span>
        <span className="bp-line bp-line--1" data-enter="line1">{t.line1}</span>
        <span className="bp-line bp-line--2" data-enter="line2">{t.line2}</span>
      </h1>

      <p className="bp-sub" data-enter="sub">
        {t.sub}
      </p>

      <div className="bp-ctas">
        <Link href={`${href("/contact")}?type=partnership#contact-form`} className="bp-pill bp-pill--light bp-cta-primary" data-enter="primary">
          {t.primary}
        </Link>
        <Link href={`${href("/ecosystem")}#ventures`} className="bp-pill bp-pill--glass bp-cta-secondary" data-enter="secondary">
          <svg viewBox="0 0 16 18" aria-hidden="true" className="ltr:-scale-x-100">
            <path d="M13 2.6v12.8L2.4 9Z" fill="currentColor" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round" />
          </svg>
          {t.secondary}
        </Link>
      </div>

      <div className="bp-stats" data-enter="stats">
        <div className="bp-stat">
          <p className="bp-stat__label-lg">{t.stats.joint}</p>
        </div>
        <div className="bp-stat">
          <p className="bp-stat__num">{t.stats.domainsNum}</p>
          <p className="bp-stat__label">{t.stats.domains}</p>
        </div>
        <div className="bp-stat">
          <p className="bp-stat__vision">{t.stats.vision}</p>
          <p className="bp-stat__label">{t.stats.visionLabel}</p>
        </div>
      </div>
    </section>
  );
}