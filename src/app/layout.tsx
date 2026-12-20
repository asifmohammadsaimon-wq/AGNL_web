import type { Metadata } from "next";
import localFont from "next/font/local";
// Next.js handles CSS imports; suppress the editor-only missing declaration warning.
// @ts-ignore: CSS modules are supported by Next.js
import "./globals.css";
import { GTM } from "../components/GTM";
import { GlobalWhatsAppIcon } from "@/components/GlobalWhatsapp";
import ToastProvider from "@/components/ToastProvider";

// Keep the existing typefaces without fetching fonts during dev or build.
const outfit = localFont({
  src: "../assets/Outfit-Variable.ttf",
  weight: "300 700",
  display: "swap",
});

const geistSans = localFont({
  src: "../assets/Geist-Variable.ttf",
  weight: "100 900",
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = localFont({
  src: "../assets/GeistMono-Variable.ttf",
  weight: "100 900",
  variable: "--font-geist-mono",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["monospace"],
});

export const metadata: Metadata = {
  title: "Agrigate Network Limited",
  description: "Agrigate Network Limited is a technology-driven company dedicated to revolutionizing the agricultural sector through innovative solutions and sustainable practices.",
};
const phone = process.env.NEXT_PUBLIC_WHATSAPP || "+8801324741620";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${outfit.className}`}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ToastProvider>

        <GlobalWhatsAppIcon phone={phone}
          text="Hello Agrigate, I visited your website and would like to know more about your services." />
                <GTM /> {/* GTM client component */}

        {children}
        </ToastProvider>
      </body>
    </html>
  );
}
