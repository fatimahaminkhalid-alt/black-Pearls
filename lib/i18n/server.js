import { getDictionary } from "@/lib/i18n";
import { localizePath } from "@/lib/i18n/config";

// Metadata helpers. The site is exported as static files, so every page states its own
// language instead of reading it from the request.

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// "/about" → "/about/": the static export serves every page as a folder with index.html.
export const withSlash = (path) => (path.endsWith("/") ? path : `${path}/`);

// Site-wide defaults for one language (used by the two language layouts).
export function siteMetadata(locale) {
  const { site } = getDictionary(locale).meta;
  return {
    // Set NEXT_PUBLIC_SITE_URL in .env.production (e.g. https://blackpearls.sa) before building.
    metadataBase: new URL(SITE_URL),
    title: site.title,
    description: site.description,
    ...shareMetadata(locale, "/", site.title, site.description),
  };
}

// Share card (WhatsApp, LinkedIn, X…): title, description, page address and a 1200×630 picture
// per language (public/og-ar.jpg, public/og-en.jpg). Every page gets its own, so a shared link
// always shows that page's title in its own language.
export function shareMetadata(locale, path, title, description) {
  const { site } = getDictionary(locale).meta;
  const image = {
    url: `/og-${locale}.jpg`,
    width: 1200,
    height: 630,
    alt: site.title,
  };
  return {
    openGraph: {
      type: "website",
      siteName: locale === "en" ? "Black Pearls" : "اللؤلؤ الأسود",
      locale: locale === "en" ? "en_US" : "ar_SA",
      alternateLocale: locale === "en" ? ["ar_SA"] : ["en_US"],
      url: withSlash(localizePath(locale, path)),
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}

// Language links that tell search engines about the other version of a page.
export function languageAlternates(locale, path) {
  return {
    canonical: withSlash(localizePath(locale, path)),
    languages: { ar: withSlash(path), en: withSlash(localizePath("en", path)) },
  };
}

// Page <title>/<meta description> from lib/i18n/{ar,en}.js (meta.<page>).
export function pageMetadata(locale, page, path) {
  const meta = getDictionary(locale).meta[page];
  return {
    title: meta.title,
    description: meta.description,
    alternates: languageAlternates(locale, path),
    ...shareMetadata(locale, path, meta.title, meta.description),
  };
}