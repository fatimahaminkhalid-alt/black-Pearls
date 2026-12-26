import ServicesHero from "@/components/services/ServicesHero";
import { ServicesExplorer } from "@/components/services/ServicesSections";
import { CallToAction } from "@/components/home/HomeSections";

export default function ServicesPage({ locale }) {
  return (
    <>
      <ServicesHero />
      <ServicesExplorer locale={locale} />
      <CallToAction locale={locale} />
    </>
  );
}
