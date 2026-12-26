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
  };
}
