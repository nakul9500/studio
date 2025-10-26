'use client';

import Link from 'next/link';
import { ArrowRight, Smile, BarChart2, ClipboardCheck, BookHeart } from 'lucide-react';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { Button } from '@/components/ui/button';
import { useUser } from '@/firebase';

const quickLinks = [
  {
    href: '/dashboard/emotion-check',
    title: 'Emotion Check',
    description: 'Analyze your current emotion.',
    icon: Smile,
  },
  {
    href: '/dashboard/mood-history',
    title: 'Mood History',
    description: 'View your emotional trends.',
    icon: BarChart2,
  },
  {
    href: '/dashboard/screening',
    title: 'Well-being Screener',
    description: 'Check in with your mental state.',
    icon: ClipboardCheck,
  },
  {
    href: '/dashboard/resources',
    title: 'Health Resources',
    description: 'Find articles and support.',
    icon: BookHeart,
  },
];

export default function DashboardPage() {
  const { user } = useUser();

  const getDisplayName = () => {
    if (!user) return 'there';
    if (user.isAnonymous) return 'Guest';
    return user.displayName || user.email || 'there';
  }

  return (
    <>
      <PageHeader
        title={`Welcome Back, ${getDisplayName()}`}
        description="Here's your personal space for mental well-being. What would you like to do today?"
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {quickLinks.map((link) => (
          <Card key={link.href} className="flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <link.icon className="h-6 w-6 text-primary" />
                {link.title}
              </CardTitle>
              <CardDescription>{link.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow" />
            <CardFooter>
              <Button asChild variant="secondary" className="w-full">
                <Link href={link.href}>
                  Go <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </>
  );
}
