import SiteShell from "@/components/SiteShell";
import { siteMetadata } from "@/lib/i18n/server";

export const metadata = siteMetadata("en");

export default function EnglishLayout({ children }) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
