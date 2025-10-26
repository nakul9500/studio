import { PageHeader } from '@/components/dashboard/PageHeader';
import { EmotionChecker } from '@/components/dashboard/EmotionChecker';

export default function EmotionCheckPage() {
  return (
    <>
      <PageHeader
        title="Emotion Check"
        description="Analyze your emotion from your camera or a photo. It's quick, private, and insightful."
      />
      <EmotionChecker />
    </>
  );
}
