import Link from 'next/link';
import { AppLogo } from '@/components/layout/AppLogo';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
       <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <AppLogo className="h-8 w-8" />
            <span className="text-xl font-bold tracking-tight">Mindful Mirror</span>
          </Link>
          <Button asChild>
            <Link href="/login">Get Started</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <PageHeader
          title="About Mindful Mirror"
          description="Our mission is to provide accessible tools for emotional awareness and mental well-being."
        />
        <Card>
          <CardHeader>
            <CardTitle>Our Story</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              Mindful Mirror was born from the idea that technology, when thoughtfully applied, can be a powerful ally in our mental health journeys. In a world that's always on, we wanted to create a private, personal space for individuals to pause, reflect, and understand their emotional landscape.
            </p>
            <p>
              We believe that the first step towards managing our emotions is recognizing them. Using cutting-edge AI, Mindful Mirror offers a unique way to see yourself, providing insights that can lead to greater self-awareness and a more balanced life.
            </p>
            <p>
              Our team is passionate about mental wellness and dedicated to creating ethical, user-centric technology. Your privacy and security are our top priorities. We are not a replacement for professional help, but a companion for your journey inward.
            </p>
          </CardContent>
        </Card>
      </main>
      <footer className="py-8 bg-background/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-foreground/60">
          <p>&copy; {new Date().getFullYear()} Mindful Mirror. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
