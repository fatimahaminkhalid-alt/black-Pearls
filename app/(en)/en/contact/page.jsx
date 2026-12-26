import ContactPage from "@/components/pages/ContactPage";
import { pageMetadata } from "@/lib/i18n/server";

export const metadata = pageMetadata("en", "contact", "/contact");

export default function Page() {
  return <ContactPage locale="en" />;
}
