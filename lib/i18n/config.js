// Locale settings shared by the pages and the client components.
// Arabic is the default and lives at the root ("/about"); English lives under "/en" ("/en/about").

export const LOCALES = ["ar", "en"];
export const DEFAULT_LOCALE = "ar";
export const LOCALE_DIR = { ar: "rtl", en: "ltr" };

const isExternal = (path) => /^(https?:|mailto:|tel:|#)/.test(path);

// "/contact" → "/en/contact" for English, unchanged for Arabic.
export function localizePath(locale, path = "/") {
  if (locale !== "en" || isExternal(path)) return path;
  return path === "/" ? "/en" : `/en${path}`;
}

// "/en/about" → "/about"; "/en" → "/"; Arabic paths are returned as-is.
// A trailing slash ("/en/about/", from the static export) is ignored.
export function stripLocale(pathname = "/") {
  if (pathname.length > 1 && pathname.endsWith("/")) pathname = pathname.slice(0, -1);
  if (pathname === "/en") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3);
  return pathname;
}

// The same page in the other language.
export function switchLocalePath(pathname, toLocale) {
  return localizePath(toLocale, stripLocale(pathname || "/"));
}
