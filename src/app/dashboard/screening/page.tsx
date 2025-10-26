import { PageHeader } from '@/components/dashboard/PageHeader';
import { DepressionScreener } from '@/components/dashboard/DepressionScreener';

export default function ScreeningPage() {
  return (
    <>
      <PageHeader
        title="Well-being Screener"
        description="A confidential tool to help you reflect on your recent emotional state."
      />
      <DepressionScreener />
    </>
  );
}
