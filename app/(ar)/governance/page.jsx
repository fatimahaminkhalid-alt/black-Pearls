import LegalPage, { legalMetadata } from "@/components/legal/LegalPage";

export const metadata = legalMetadata("governance", "ar");

export default function Page() {
  return <LegalPage slug="governance" locale="ar" />;
}
