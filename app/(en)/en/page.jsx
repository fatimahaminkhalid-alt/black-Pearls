import HomePage from "@/components/pages/HomePage";
import { pageMetadata } from "@/lib/i18n/server";

export const metadata = pageMetadata("en", "home", "/");

export default function Page() {
  return <HomePage locale="en" />;
}
