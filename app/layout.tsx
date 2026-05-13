import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import React from "react";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Manikandan R | Creative Digital Marketing Strategist",
  description: "Ultra-premium futuristic personal branding website for Manikandan R, a digital marketing expert specializing in social media marketing, local SEO, and Google Ads.",
  keywords: ["Digital Marketing Expert", "Social Media Marketing", "Local SEO Specialist", "Google Ads Expert", "Creative Branding", "Digital Marketing Strategist"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${poppins.variable} antialiased bg-brand-black text-white font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
