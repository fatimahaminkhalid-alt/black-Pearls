import SiteShell from "@/components/SiteShell";
import { siteMetadata } from "@/lib/i18n/server";

export const metadata = siteMetadata("ar");

export default function ArabicLayout({ children }) {
  return <SiteShell locale="ar">{children}</SiteShell>;
}
