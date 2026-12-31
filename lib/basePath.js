// Sub-folder the site is served from: "" on blackpearls.sa, "/black-Pearls" on the GitHub
// Pages preview. Set once in NEXT_PUBLIC_BASE_PATH (see next.config.mjs and the Pages workflow).
// <Link> adds it by itself; plain <img>, <video>, <a> and fetch() paths go through withBase().
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBase(path) {
  return path.startsWith("/") ? `${BASE_PATH}${path}` : path;
}