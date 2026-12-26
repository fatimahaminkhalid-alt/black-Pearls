import Hero from "@/components/Hero";
import { About, Domains, Method, WhyUs, CallToAction } from "@/components/home/HomeSections";

export default function HomePage({ locale }) {
  return (
    <>
      <Hero />
      <About locale={locale} />
      <Domains locale={locale} />
      <Method />
      <WhyUs locale={locale} />
      <CallToAction locale={locale} />
    </>
  );
}
