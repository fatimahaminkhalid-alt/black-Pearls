import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import { I18nProvider } from "@/components/I18nProvider";
import { LOCALE_DIR } from "@/lib/i18n/config";
import { alexandria, inter } from "@/lib/fonts";

// The <html> document for one language. Used by the Arabic layout (app/(ar)/layout.jsx),
// the English layout (app/(en)/en/layout.jsx) and the 404 page.
export default function SiteShell({ locale, children }) {
  return (
    // suppressHydrationWarning: the inline script below adds a "js" class before React hydrates.
    <html lang={locale} dir={LOCALE_DIR[locale]} className={`${alexandria.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Lets the hero hide its items until the entrance timeline starts (no flash, no-JS safe). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <I18nProvider locale={locale}>
          <Motion />
          <Header locale={locale} />
          <main>{children}</main>
          <Footer locale={locale} />
        </I18nProvider>
      </body>
    </html>
  );
}
