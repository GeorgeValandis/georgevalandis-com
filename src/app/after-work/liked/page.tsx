import AfterWorkFeedbackPage from '@/components/AfterWorkFeedbackPage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Thanks for your feedback | After Work',
  description: 'Feedback on the George Valandis After Work newsletter.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/after-work/liked/' },
};

export default function AfterWorkLikedPage() {
  return <AfterWorkFeedbackPage vote="up" />;
}
