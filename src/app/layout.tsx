import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleAnalytics } from '@next/third-parties/google';
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://yourdomain.com'),
  title: {
    default: "Free Attachment Styles Quiz Online | Discover Your Attachment Style",
    template: "%s | Attachment Styles Quiz"
  },
  description: "Take our free online attachment styles quiz to discover your attachment style. Learn about secure, anxious, avoidant, and fearful attachment patterns in relationships.",
  keywords: ["attachment styles", "attachment theory", "relationship quiz", "attachment style test", "secure attachment", "anxious attachment", "avoidant attachment"],
  authors: [{ name: "Attachment Styles Quiz" }],
  openGraph: {
    title: "Free Attachment Styles Quiz Online",
    description: "Discover your attachment style and improve your relationships with our comprehensive free quiz.",
    type: "website",
    locale: "en_US",
    siteName: "Attachment Styles Quiz"
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Attachment Styles Quiz Online",
    description: "Discover your attachment style and improve your relationships with our comprehensive free quiz.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en">
      <head>
        <StructuredData />
      </head>
      <body className={`${inter.variable} antialiased flex flex-col min-h-screen`}>
        <Navigation />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        {gaId && <GoogleAnalytics gaId={gaId} />}
      </body>
    </html>
  );
}
