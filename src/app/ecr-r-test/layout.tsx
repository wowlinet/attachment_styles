import { Metadata } from 'next';
import { QuizStructuredData } from '@/components/StructuredData';

export const metadata: Metadata = {
  title: 'ECR-R Attachment Assessment - Free 36-Item Adult Attachment Test',
  description: 'Take the ECR-R (Experiences in Close Relationships-Revised) assessment online for free. Comprehensive 36-question test measuring adult attachment anxiety and avoidance patterns in relationships.',
  openGraph: {
    title: 'ECR-R Adult Attachment Assessment',
    description: 'Discover your attachment patterns with the scientifically validated ECR-R assessment. Get detailed insights into your relationship anxiety and avoidance levels.',
    type: 'website',
  },
};

export default function ECRRTestLayout({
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