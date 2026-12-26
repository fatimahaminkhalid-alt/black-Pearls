import EcosystemPage from "@/components/pages/EcosystemPage";
import { pageMetadata } from "@/lib/i18n/server";

export const metadata = pageMetadata("ar", "ecosystem", "/ecosystem");

export default function Page() {
  return <EcosystemPage locale="ar" />;
}
