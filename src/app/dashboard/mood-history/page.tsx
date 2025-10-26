import { PageHeader } from '@/components/dashboard/PageHeader';
import { MoodHistory } from '@/components/dashboard/MoodHistory';

export default function MoodHistoryPage() {
  return (
    <>
      <PageHeader
        title="Your Mood History"
        description="Reflect on your emotional journey. Understanding patterns is the first step toward well-being."
      />
      <MoodHistory />
    </>
  );
}
