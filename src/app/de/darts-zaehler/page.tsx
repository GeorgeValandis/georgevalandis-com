import DartsScorerPage, { dartsScorerMetadata } from '@/components/DartsScorerPage';

export const metadata = dartsScorerMetadata('de');

export default function DartsScorerRoute() {
  return <DartsScorerPage locale="de" />;
}
