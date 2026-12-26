import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import { assetPath } from "@/lib/assetPath";

export const metadata = { title: "الصفحة غير موجودة | اللؤلؤ الأسود", robots: { index: false } };

// Exported as 404.html; public/.htaccess serves it for any address that does not exist.
export default function NotFound() {
  return (
    <SiteShell locale="ar">
      <section className="flex min-h-[80vh] flex-col items-center justify-center bg-[#0a192f] px-6 pt-28 text-center text-[#f6f3ee]">
        <p className="font-[family-name:var(--font-alexandria)] text-[72px] font-bold leading-none text-[#e8ca65] md:text-[96px]">404</p>
        <h1 className="mt-6 font-[family-name:var(--font-alexandria)] text-[26px] font-semibold md:text-[32px]">الصفحة غير موجودة</h1>
        <p className="mt-3 text-[15px] text-[#94a3b8]" dir="ltr" lang="en">
          Page not found
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-md bg-[#e8ca65] px-8 py-3 text-[15px] font-bold text-[#071a2e] transition-opacity hover:opacity-90">
            العودة للرئيسية
          </Link>
          <a href={assetPath("/en/")} lang="en" className="rounded-md border border-white/20 px-8 py-3 text-[15px] font-semibold text-[#f6f3ee] transition-colors hover:border-[#e8ca65]">
            English home
          </a>
        </div>
      </section>
    </SiteShell>
  );
}
