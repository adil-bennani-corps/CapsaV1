import { DM_Sans, Space_Grotesk } from "next/font/google";

export const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
  weight: ["400", "500", "700"],
});

// Space Grotesk as production-ready stand-in for Aeonik (geometric bold sans).
// Replace with next/font/local pointing to Aeonik files when available.
export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
});
