import ContactPage from "@/components/pages/ContactPage";
import { pageMetadata } from "@/lib/i18n/server";

export const metadata = pageMetadata("ar", "contact", "/contact");

export default function Page() {
  return <ContactPage locale="ar" />;
}
