import AboutPage from "@/components/pages/AboutPage";
import { pageMetadata } from "@/lib/i18n/server";

export const metadata = pageMetadata("en", "about", "/about");

export default function Page() {
  return <AboutPage locale="en" />;
}
