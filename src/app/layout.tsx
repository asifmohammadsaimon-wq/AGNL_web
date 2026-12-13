import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Outfit } from "next/font/google";
// Next.js handles CSS imports; suppress the editor-only missing declaration warning.
// @ts-ignore: CSS modules are supported by Next.js
import "./globals.css";
import { GTM } from "../components/GTM";
import { GlobalWhatsAppIcon } from "@/components/GlobalWhatsapp";
import ToastProvider from "@/components/ToastProvider";

// Load Outfit
const outfit = Outfit({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

// Load Geist fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
          text="Hello Agrigate, I visited your website and would like to know more about your services." />
                <GTM /> {/* GTM client component */}

        {children}
        </ToastProvider>

      </body>
    </html>
  );
}
