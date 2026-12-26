import ServicesPage from "@/components/pages/ServicesPage";
import { pageMetadata } from "@/lib/i18n/server";

export const metadata = pageMetadata("ar", "services", "/services");

export default function Page() {
  return <ServicesPage locale="ar" />;
}
