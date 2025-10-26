'use client';

import Link from 'next/link';
import { useUser } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

export function GetStartedButton() {
  const { user, isUserLoading } = useUser();

  if (isUserLoading) {
    return (
      <Button disabled>
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        Loading...
      </Button>
    );
  }

  return (
    <Button asChild>
      <Link href={user ? '/dashboard' : '/login'}>
        {user ? 'Go to Dashboard' : 'Get Started'}
      </Link>
    </Button>
  );
}
