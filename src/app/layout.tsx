import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
  weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
  weight: ["400", "500"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
  weight: ["400"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "DevOnCrocs — Web Engineering & AI Automations (2008–Present)",
  description:
    "Eighteen years moving from Brand Identity and UI/UX to WordPress, Next.js, and AI-assisted systems including AI Voice Receptionists and Missed-Call Text-Back.",
  openGraph: {
    title: "DevOnCrocs — Web Engineering & AI Automations",
    description:
      "Websites engineered to convert, paired with 24/7 AI Voice Receptionists, Missed-Call Text-Back, and operational workflows.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
