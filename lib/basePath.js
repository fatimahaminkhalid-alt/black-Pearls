const BASE_PATH = "/black-Pearls";

export function withBase(path) {
  return path.startsWith("/") ? `${BASE_PATH}${path}` : path;
}
