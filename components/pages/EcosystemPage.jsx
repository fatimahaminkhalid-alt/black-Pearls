import EcosystemHero from "@/components/ecosystem/EcosystemHero";
import Ventures from "@/components/ecosystem/Ventures";
import NetworkMap from "@/components/ecosystem/NetworkMap";
import Pipeline from "@/components/ecosystem/Pipeline";
import Convergence from "@/components/ecosystem/Convergence";
import { CallToAction } from "@/components/home/HomeSections";

export default function EcosystemPage({ locale }) {
  return (
    <>
      <EcosystemHero />
      <Ventures locale={locale} />
      <NetworkMap />
      <Pipeline />
      <Convergence />
      <CallToAction locale={locale} />
    </>
  );
}
