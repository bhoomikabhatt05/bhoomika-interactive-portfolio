import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import CosmicBackground from "@/components/CosmicBackground";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bhoomika-portfolio-gold.vercel.app"),
  title: {
    default: "Bhoomika Bhatt — Computer Science Engineer · iOS & UI/UX",
    template: "%s — Bhoomika Bhatt",
  },
  description:
    "Portfolio of Bhoomika Bhatt — a Computer Science Engineer focused on iOS development, UI/UX, and software engineering, building reliable, user-focused applications.",
  keywords: [
    "Bhoomika Bhatt",
    "iOS Developer",
    "Software Engineer",
    "UI/UX",
    "Swift",
    "SwiftUI",
    "UIKit",
    "Core ML",
    "Computer Science",
    "Portfolio",
  ],
  authors: [{ name: "Bhoomika Bhatt" }],
  creator: "Bhoomika Bhatt",
  openGraph: {
    title: "Bhoomika Bhatt — Computer Science Engineer · iOS & UI/UX",
    description:
      "Portfolio of Bhoomika Bhatt — building reliable, user-focused iOS applications and thoughtful digital experiences.",
    url: "https://bhoomika-portfolio-gold.vercel.app",
    type: "website",
    locale: "en_US",
    siteName: "Bhoomika Bhatt Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhoomika Bhatt — Computer Science Engineer · iOS & UI/UX",
    description:
      "Portfolio of Bhoomika Bhatt — building reliable, user-focused iOS applications and thoughtful digital experiences.",
  },
  robots: { index: true, follow: true },
  formatDetection: { email: false, address: false, telephone: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased scroll-smooth`}
    >
      <body className="min-h-dvh flex flex-col bg-bg-primary text-text-primary">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <CosmicBackground />
        <div className="relative z-10 flex flex-col flex-1">{children}</div>
      </body>
    </html>
  );
}