import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "DevOnCrocs | AI-Forward Web Developer & Automation Studio",
  description:
    "18+ years of web craft (2008–Present): from Brand Identity and UI/UX to WordPress, Next.js, and practical AI automations including AI Voice Receptionists and Missed-Call Text-Back.",
  keywords: [
    "AI-Forward Web Developer",
    "Next.js Developer",
    "AI Voice Receptionist",
    "Missed-Call Text-Back",
    "Workflow Automation",
    "UI/UX Designer",
    "Brand Identity",
    "WordPress",
    "Vibe Coding",
  ],
  openGraph: {
    title: "DevOnCrocs | AI-Forward Web Developer & Automation Studio",
    description:
      "Websites engineered for conversion and paired with 24/7 AI automations. Built on 18+ years of brand, UI/UX, and full-stack experience.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] antialiased">
        {children}
      </body>
    </html>
  );
}
