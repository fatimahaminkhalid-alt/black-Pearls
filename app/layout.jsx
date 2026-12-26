import "./globals.css";

// Pass-through root layout. Each language has its own <html> layout:
//   Arabic  → app/(ar)/layout.jsx     (URLs at the root: /about/)
//   English → app/(en)/en/layout.jsx  (URLs under /en: /en/about/)
export default function RootLayout({ children }) {
  return children;
}
