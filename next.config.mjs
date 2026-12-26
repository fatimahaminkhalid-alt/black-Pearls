/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // GitHub Pages serves this project from /black-Pearls instead of the domain root.
  basePath: "/black-Pearls",

  // Static export: `npm run build` writes the whole site as plain files to the `out` folder,
  // ready to upload to public_html on any host (no Node.js needed).
  output: "export",

  // Every page becomes a folder with index.html ("/about/index.html"), which Apache serves
  // for "/about/" without any rewrite rules.
  trailingSlash: true,

  // No image server on static hosting: images are served as-is.
  images: { unoptimized: true },
};

export default nextConfig;
