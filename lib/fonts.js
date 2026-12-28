import localFont from "next/font/local";

export const alexandria = localFont({
  src: [
    { path: "../public/fonts/afb88378e209fc3f-s.p.woff2", weight: "300 900" },
    { path: "../public/fonts/f25f4c1746ba4e6c-s.woff2", weight: "300 900" },
    { path: "../public/fonts/088339d3916a15b5-s.woff2", weight: "300 900" },
    { path: "../public/fonts/56a56a7c8799f891-s.p.woff2", weight: "300 900" },
  ],
  variable: "--font-alexandria",
  display: "swap",
});

export const inter = localFont({
  src: [
    { path: "../public/fonts/ab9845246b4c52db-s.woff2", weight: "300 700" },
    { path: "../public/fonts/cf0b9ca3797ca3ed-s.woff2", weight: "300 700" },
    { path: "../public/fonts/247f518b374dfebf-s.woff2", weight: "300 700" },
    { path: "../public/fonts/df744196b66eb53f-s.woff2", weight: "300 700" },
    { path: "../public/fonts/67d05234e2c78330-s.woff2", weight: "300 700" },
    { path: "../public/fonts/5d8150c9c1980af3-s.woff2", weight: "300 700" },
    { path: "../public/fonts/586e57b3d60ee73a-s.p.woff2", weight: "300 700" },
  ],
  variable: "--font-inter",
  display: "swap",
});
