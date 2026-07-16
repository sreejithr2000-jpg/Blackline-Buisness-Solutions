// Self-hosted fonts via next/font.
//
// Why this exists: the previous build loaded fonts through CSS `@import` from
// fonts.cdnfonts.com and fonts.googleapis.com. Those are render-blocking, and
// cdnfonts.com in particular is unreliable/throttled from some Gulf ISPs
// (notably Oman), which left visitors on a blank page. next/font downloads
// every font at BUILD time and serves it from our own origin (Vercel edge),
// so there is no third-party font request at runtime.

import localFont from "next/font/local";
import { Montserrat } from "next/font/google";

// Metropolis — brand display font. Files live in /public/fonts (see git).
export const metropolis = localFont({
  src: [
    { path: "../public/fonts/Metropolis-Regular.woff", weight: "400", style: "normal" },
    { path: "../public/fonts/Metropolis-Medium.woff", weight: "500", style: "normal" },
    { path: "../public/fonts/Metropolis-SemiBold.woff", weight: "600", style: "normal" },
    { path: "../public/fonts/Metropolis-Bold.woff", weight: "700", style: "normal" },
    { path: "../public/fonts/Metropolis-ExtraBold.woff", weight: "800", style: "normal" },
  ],
  variable: "--font-metropolis",
  display: "swap",
  fallback: ["Montserrat", "system-ui", "sans-serif"],
});

// Montserrat — fallback / secondary. Self-hosted by next/font at build time.
export const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});
