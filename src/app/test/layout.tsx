import { Metadata } from 'next';
import { QuizStructuredData } from '@/components/StructuredData';

export const metadata: Metadata = {
  title: 'Take the Attachment Styles Quiz | Free Online Test',
  description: 'Take our free attachment styles quiz to discover whether you have a secure, anxious, avoidant, or fearful attachment style. Get instant results and personalized insights.',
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
