import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { MainLayout } from "@/components/layout/MainLayout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GameCardsPro - Digital Gift Cards & Gaming Store",
  description: "Your trusted digital marketplace for gaming gift cards, Steam wallet codes, PlayStation cards, Xbox gift cards, and more. Instant delivery, competitive prices, and 24/7 support.",
  keywords: ["gift cards", "Steam", "PlayStation", "Xbox", "Nintendo", "gaming", "digital codes", "game cards"],
  authors: [{ name: "GameCardsPro Team" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "GameCardsPro - Digital Gift Cards & Gaming Store",
    description: "Your trusted digital marketplace for gaming gift cards and digital products",
    url: "https://gamecardspro.com",
    siteName: "GameCardsPro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GameCardsPro - Digital Gift Cards & Gaming Store",
    description: "Your trusted digital marketplace for gaming gift cards and digital products",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}
