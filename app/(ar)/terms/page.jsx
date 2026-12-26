import LegalPage, { legalMetadata } from "@/components/legal/LegalPage";

export const metadata = legalMetadata("terms", "ar");

export default function Page() {
  return <LegalPage slug="terms" locale="ar" />;
}
