import { Metadata } from 'next';
import { QuizStructuredData } from '@/components/StructuredData';

export const metadata: Metadata = {
  title: 'What Is My Attachment Style? Free Quiz Online – No Email Needed',
  description: 'Take the attachment style quiz online for free. Find out if you’re anxious, avoidant, secure, or disorganized. Instant results, no email sign-up required.',
  openGraph: {
    title: 'Take the Attachment Styles Quiz',
    description: 'Discover your attachment style with our free online quiz. Get instant results and insights.',
    type: 'website',
  },
};

export default function TestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <QuizStructuredData />
      {children}
    </>
  );
}
