import type { Metadata } from "next";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://attachmentstyles.io'),
  title: {
    default: "Attachment Style Quiz – Free Online Test, No Email Needed",
    template: "%s | Attachment Style Quiz"
  },
  description: "Discover your attachment style with our free quiz. Quick, detailed, and no email required. Learn about anxious, avoidant, secure, and disorganized attachment styles.",
  keywords: ["attachment styles", "attachment theory", "relationship quiz", "attachment style test", "secure attachment", "anxious attachment", "avoidant attachment"],
  authors: [{ name: "AttachmentStyles.io" }],
  openGraph: {
    title: "Free Attachment Styles Quiz Online",
    description: "Discover your attachment style and improve your relationships with our comprehensive free quiz.",
    type: "website",
    locale: "en_US",
    siteName: "AttachmentStyles.io",
    images: [
      {
        url: "/og.png",
        width: 1731,
        height: 909,
        alt: "AttachmentStyles.io personalized relationship report",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Attachment Styles Quiz Online",
    description: "Discover your attachment style and improve your relationships with our comprehensive free quiz.",
    images: ["/og.png"],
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
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID;

  return (
    <html lang="en">
      <head>
        <StructuredData />
      </head>
      <body className="antialiased flex flex-col min-h-screen">
        <Navigation />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        {gaId && <GoogleAnalytics gaId={gaId} />}
        {clarityId && (
          <Script
            id="microsoft-clarity"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                })(window, document, "clarity", "script", "${clarityId}");
              `,
            }}
          />
        )}
      </body>
    </html>
  );
}
