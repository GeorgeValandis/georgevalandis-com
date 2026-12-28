import DartsScorerPage, { dartsScorerMetadata } from '@/components/DartsScorerPage';

export const metadata = dartsScorerMetadata('en');

export default function DartsScorerRoute() {
  return <DartsScorerPage locale="en" />;
}
