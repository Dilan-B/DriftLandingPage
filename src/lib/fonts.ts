import localFont from "next/font/local";

// Self-hosted from the @fontsource-variable packages (OFL-1.1) instead of
// next/font/google. Google Fonts intermittently returns font URLs without a
// file extension, which crashes `next build` on a fresh machine (every
// Cloudflare build). Self-hosting makes builds offline and deterministic, and
// visitors' browsers never contact Google.
//
// The app's fonts: Onest for everything, Unbounded for the wordmark.

export const onest = localFont({
  src: "../../node_modules/@fontsource-variable/onest/files/onest-latin-wght-normal.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-onest",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const unbounded = localFont({
  src: "../../node_modules/@fontsource-variable/unbounded/files/unbounded-latin-wght-normal.woff2",
  weight: "200 900",
  style: "normal",
  variable: "--font-unbounded",
  display: "swap",
  fallback: ["sans-serif"],
});
