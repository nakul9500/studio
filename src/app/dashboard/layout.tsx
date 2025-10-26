'use client';

import * as React from 'react';
import Link from 'next/link';
import { PanelLeft, Search } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { TooltipProvider } from '@/components/ui/tooltip';
import { AppLogo } from '@/components/layout/AppLogo';
import { UserNav } from '@/components/dashboard/UserNav';
import { DashboardNav } from '@/components/dashboard/DashboardNav';
import { useUser } from '@/firebase';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isCollapsed, setIsCollapsed] = React.useState(false);
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  React.useEffect(() => {
    if (!isUserLoading && !user) {
      router.replace('/login');
    }
  }, [isUserLoading, user, router]);

  if (isUserLoading || !user) {
    return (
      <div className="flex min-h-screen w-full flex-col">
        <div className="flex flex-1">
          <aside className="hidden w-60 flex-col border-r bg-background p-4 sm:flex">
            <Skeleton className="h-16 w-full" />
            <div className="mt-4 space-y-2">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
            </div>
          </aside>
          <main className="flex-1 p-6">
            <header className="mb-6 flex items-center justify-between">
              <Skeleton className="h-10 w-48" />
              <Skeleton className="h-10 w-10 rounded-full" />
            </header>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Skeleton className="h-48 w-full" />
              <Skeleton className="h-48 w-full" />
              <Skeleton className="h-48 w-full" />
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <TooltipProvider>
      <div className="flex min-h-screen w-full flex-col bg-muted/40">
        <aside className={cn(
          "fixed inset-y-0 left-0 z-10 hidden flex-col border-r bg-background transition-all duration-300 sm:flex",
          isCollapsed ? "w-14" : "w-60"
        )}>
          <div className={cn(
            "flex items-center border-b px-4 h-16 shrink-0",
            isCollapsed ? 'justify-center' : 'justify-between'
          )}>
            {!isCollapsed && (
              <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
                <AppLogo className="h-6 w-6" />
                <span className="whitespace-nowrap">Mindful Mirror</span>
              </Link>
            )}
            <Button variant="ghost" size="icon" onClick={() => setIsCollapsed(!isCollapsed)} className={cn(isCollapsed && 'mx-auto')}>
              <PanelLeft className="h-5 w-5" />
              <span className="sr-only">Toggle Sidebar</span>
            </Button>
          </div>
          <DashboardNav isCollapsed={isCollapsed} />
        </aside>
        <div className={cn(
          "flex flex-col sm:gap-4 sm:py-4 transition-all duration-300",
          isCollapsed ? "sm:pl-14" : "sm:pl-60"
        )}>
          <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
            <Sheet>
              <SheetTrigger asChild>
                <Button size="icon" variant="outline" className="sm:hidden">
                  <PanelLeft className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="sm:max-w-xs">
                 <div className="flex h-[60px] items-center border-b px-6">
                  <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
                    <AppLogo className="h-6 w-6" />
                    <span>Mindful Mirror</span>
                  </Link>
                </div>
                <div className="overflow-y-auto py-2">
                 <DashboardNav isCollapsed={false} />
                </div>
              </SheetContent>
            </Sheet>
            <div className="relative ml-auto flex-1 md:grow-0">
              {/* This could be a search bar in the future */}
            </div>
            <UserNav />
          </header>
          <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
            {children}
          </main>
        </div>
      </div>
    </TooltipProvider>
  );
}
