import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "Discover Our Products — mettā muse",
  description:
    "Shop the latest curated collection at mettā muse. Filter by occasion, fabric, and more.",
  openGraph: {
    title: "Discover Our Products — mettā muse",
    description: "Shop the latest curated collection at mettā muse.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
