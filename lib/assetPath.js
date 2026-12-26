export function assetPath(path) {
  return path.startsWith("/") ? `/black-Pearls${path}` : path;
}
