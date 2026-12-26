import AboutPage from "@/components/pages/AboutPage";
import { pageMetadata } from "@/lib/i18n/server";

export const metadata = pageMetadata("ar", "about", "/about");

export default function Page() {
  return <AboutPage locale="ar" />;
}
