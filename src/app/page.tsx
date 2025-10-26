import Image from 'next/image';
import Link from 'next/link';
import {
  HeartPulse,
  Music,
  BarChart3,
  ClipboardCheck,
  BookHeart,
  BrainCircuit,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AppLogo } from '@/components/layout/AppLogo';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { GetStartedButton } from '@/components/layout/GetStartedButton';

const features = [
  {
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
    title: 'AI Emotion Recognition',
    description: "Get instant, private analysis of your emotional state from a photo or live camera feed.",
  },
  {
    icon: <Music className="h-8 w-8 text-primary" />,
    title: 'Personalized Music',
    description: 'Receive soothing music suggestions tailored to your detected mood to help you relax and recenter.',
  },
  {
    icon: <BarChart3 className="h-8 w-8 text-primary" />,
    title: 'Mood Tracking',
    description: 'Visualize your emotional trends over time with a personal mood history chart.',
  },
  {
    icon: <ClipboardCheck className="h-8 w-8 text-primary" />,
    title: 'Depression Screening',
    description: 'An AI-powered tool to help screen for depressive tendencies based on your emotional data.',
  },
  {
    icon: <BookHeart className="h-8 w-8 text-primary" />,
    title: 'Mental Health Resources',
    description: 'Access a curated library of articles, tools, and contact information for professional help.',
  },
  {
    icon: <HeartPulse className="h-8 w-8 text-primary" />,
    title: 'Ethical & Private',
    description: 'Your data is processed securely, with a consent-first approach and anonymized logging.',
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-wellbeing');

  return (
    <div className="flex min-h-screen flex-col">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <AppLogo className="h-8 w-8" />
            <span className="text-xl font-bold tracking-tight">Mindful Mirror</span>
          </Link>
          <div className="hidden md:flex items-center gap-4">
            <Button variant="link" asChild><Link href="/about">About</Link></Button>
            <Button variant="link" asChild><Link href="/contact">Contact Us</Link></Button>
            <GetStartedButton />
          </div>
        </nav>
      </header>

      <main className="flex-grow">
        <section className="relative py-20 md:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="absolute inset-0 h-full w-full object-cover opacity-10"
                data-ai-hint={heroImage.imageHint}
                priority
              />
            )}
            <div className="relative z-10">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl font-headline">
                Reflect, Understand, and Nurture Your Mind
              </h1>
              <p className="mt-6 max-w-3xl mx-auto text-lg text-foreground/80">
                Mindful Mirror is your personal companion for emotional well-being. Use the power of AI to gain insight into your feelings, track your mood, and discover resources to support your mental health journey.
              </p>
              <div className="mt-10">
                <Button size="lg" asChild>
                  <Link href="/dashboard">Begin Your Reflection</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="py-20 md:py-24 bg-white dark:bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight font-headline">
                A Toolbox for Your Well-Being
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/70">
                Everything you need to start understanding and improving your mental wellness.
              </p>
            </div>
            <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title} className="flex flex-col items-center text-center p-6 bg-background/50">
                  <CardHeader className="p-0">
                    {feature.icon}
                    <CardTitle className="mt-4">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardDescription className="mt-2 flex-grow">
                    {feature.description}
                  </CardDescription>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 bg-background/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-foreground/60">
          <p className="font-bold">Disclaimer:</p>
          <p>
            Mindful Mirror is an emotional awareness tool and not a substitute for professional medical advice, diagnosis, or treatment. If you are experiencing a mental health crisis, please contact a healthcare professional or a crisis hotline immediately.
          </p>
          <p className="mt-4">&copy; {new Date().getFullYear()} Mindful Mirror. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
