'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Smile, BarChart2, ClipboardCheck, BookHeart, Bot } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

const navItems = [
  { href: '/dashboard', label: 'Home', icon: Home },
  { href: '/dashboard/emotion-check', label: 'Emotion Check', icon: Smile },
  { href: '/dashboard/mood-history', label: 'Mood History', icon: BarChart2 },
  { href: '/dashboard/screening', label: 'Screening', icon: ClipboardCheck },
  { href: '/dashboard/resources', label: 'Resources', icon: BookHeart },
];

interface DashboardNavProps {
  isCollapsed: boolean;
}

export function DashboardNav({ isCollapsed }: DashboardNavProps) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col items-center gap-2 px-2 sm:py-5">
      {isCollapsed ? (
        navItems.map((item) => (
          <Tooltip key={item.href} delayDuration={0}>
            <TooltipTrigger asChild>
              <Link
                href={item.href}
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-lg transition-colors md:h-8 md:w-8',
                  pathname === item.href
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                )}
              >
                <item.icon className="h-5 w-5" />
                <span className="sr-only">{item.label}</span>
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right" className="flex items-center gap-4">
              {item.label}
            </TooltipContent>
          </Tooltip>
        ))
      ) : (
        navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 transition-all',
              pathname === item.href
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
            )}
          >
            <item.icon className="h-5 w-5" />
            <span className="whitespace-nowrap">{item.label}</span>
          </Link>
        ))
      )}
    </nav>
  );
}
