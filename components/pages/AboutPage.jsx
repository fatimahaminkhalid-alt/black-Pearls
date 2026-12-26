import AboutHero from "@/components/about/AboutHero";
import { AboutIntro, VisionMission, Philosophy } from "@/components/about/AboutSections";
import Partners from "@/components/about/Partners";
import { CallToAction } from "@/components/home/HomeSections";

export default function AboutPage({ locale }) {
  return (
    <>
      <AboutHero />
      <AboutIntro locale={locale} />
      <Partners locale={locale} />
      <VisionMission locale={locale} />
      <Philosophy locale={locale} />
      <CallToAction locale={locale} />
    </>
  );
}
