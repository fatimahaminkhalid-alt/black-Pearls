import EcosystemPage from "@/components/pages/EcosystemPage";
import { pageMetadata } from "@/lib/i18n/server";

export const metadata = pageMetadata("en", "ecosystem", "/ecosystem");

export default function Page() {
  return <EcosystemPage locale="en" />;
}
