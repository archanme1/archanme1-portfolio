import type { Metadata, Viewport } from "next";
import { Anton, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex", display: "swap" });

const title = "Archan Bhatta — After Hours: Digital Field Journal";
const description =
  "Residential HVAC professional and TSSA-certified Gas Technician 2 in Ontario, Canada, with a background in software development.";

export const metadata: Metadata = {
  metadataBase: profile.siteUrl ? new URL(profile.siteUrl) : undefined,
  title,
  description,
  alternates: profile.siteUrl ? { canonical: "/" } : undefined,
  authors: [{ name: profile.name, url: profile.linkedin }],
  openGraph: { type: "website", title, description, siteName: "After Hours — Archan Bhatta", locale: "en_CA" },
  twitter: { card: "summary_large_image", title, description },
  applicationName: "Archan Bhatta",
};

export const viewport: Viewport = { themeColor: "#15191B", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${manrope.variable} ${plex.variable}`}>
      <body>{children}</body>
    </html>
  );
}
