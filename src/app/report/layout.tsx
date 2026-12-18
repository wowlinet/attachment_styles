import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Personal Attachment & Relationship Guide",
  description: "Get your personalized attachment-style relationship report: relationship patterns, emotional triggers, compatibility analysis, growth roadmap, and actionable advice.",
  openGraph: {
    title: "Personal Attachment & Relationship Guide | Attachment Style Quiz",
    description: "A personalized attachment analysis based on your assessment responses.",
    type: "website",
    locale: "en_US",
    siteName: "Attachment Styles Quiz"
  },
  twitter: {
    card: "summary_large_image",
    title: "Personal Attachment & Relationship Guide | Attachment Style Quiz",
    description: "A personalized attachment analysis based on your assessment responses.",
  }
};

export default function ReportLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
