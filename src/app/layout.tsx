import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingMobileCTA from "@/components/layout/FloatingMobileCTA";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const interTight = Inter_Tight({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Premier Heating & Air | Premium HVAC Services in Glenwood, GA",
    template: "%s | Premier Heating & Air",
  },
  description:
    "Premier Heating & Air offers reliable cooling, heating, and indoor air quality services for homes and businesses in Glenwood, GA and surrounding communities. Call (912) 523-6122 today!",
  keywords: [
    "HVAC Glenwood GA",
    "AC Repair Glenwood GA",
    "Heating Repair Glenwood GA",
    "HVAC Contractor Glenwood GA",
    "Air Conditioning Service Glenwood GA",
  ],
  openGraph: {
    title: "Premier Heating & Air | HVAC Services in Glenwood, GA",
    description:
      "Reliable HVAC Repair, Installation & Maintenance. Call (912) 523-6122 for fast, professional heating and cooling services in Georgia.",
    type: "website",
    locale: "en_US",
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
      className={`${inter.variable} ${interTight.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-brand-bg text-white antialiased flex flex-col font-sans">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <FloatingMobileCTA />
      </body>
    </html>
  );
}
