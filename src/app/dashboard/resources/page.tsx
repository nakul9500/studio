import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';

type Resource = {
  id: string;
  title: string;
  description: string;
  link: string;
  linkText: string;
  imageId: string;
};

const resources: Resource[] = [
  {
    id: 'breathing',
    title: 'Mindful Breathing Exercises',
    description: 'Learn simple breathing techniques to calm your mind and reduce stress in minutes. A great first step for anyone feeling overwhelmed.',
    link: '#',
    linkText: 'Learn Techniques',
    imageId: 'resource-breathing',
  },
  {
    id: 'mindfulness',
    title: 'Introduction to Mindfulness',
    description: 'Discover the practice of mindfulness and how it can help you stay present and reduce anxiety. Includes guided meditations.',
    link: '#',
    linkText: 'Start Practicing',
    imageId: 'resource-mindfulness',
  },
  {
    id: 'journaling',
    title: 'The Power of Journaling',
    description: 'Explore how writing down your thoughts and feelings can provide clarity and serve as a powerful tool for self-reflection.',
    link: '#',
    linkText: 'Get Writing Prompts',
    imageId: 'resource-journaling',
  },
  {
    id: 'community',
    title: 'Find a Support Group',
    description: 'Connect with others who have similar experiences. Peer support can be a valuable part of your mental wellness journey.',
    link: '#',
    linkText: 'Search for Groups',
    imageId: 'resource-community',
  },
  {
    id: 'professional',
    title: 'Talk to a Professional',
    description: "Find licensed therapists and counselors in your area. Taking the step to seek professional help is a sign of strength.",
    link: '#',
    linkText: 'Find a Therapist',
    imageId: 'resource-professional',
  },
  {
    id: 'hotline',
    title: 'Crisis Hotlines & Support',
    description: 'If you are in crisis or need immediate support, these resources are available 24/7 to help you. You are not alone.',
    link: '#',
    linkText: 'Get Immediate Help',
    imageId: 'resource-hotline',
  },
];

const getImage = (id: string): ImagePlaceholder | undefined => PlaceHolderImages.find(p => p.id === id);

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        title="Mental Health Resources"
        description="A curated list of tools, articles, and support networks to help you on your journey."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {resources.map((resource) => {
          const image = getImage(resource.imageId);
          return (
            <Card key={resource.id} className="flex flex-col overflow-hidden">
              <CardHeader className="p-0">
                {image && (
                  <div className="aspect-video relative">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                )}
                 <div className="p-6 pb-0">
                  <CardTitle>{resource.title}</CardTitle>
                  <CardDescription className="pt-2">{resource.description}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-grow" />
              <CardFooter className="p-6 pt-0">
                <Button asChild className="w-full">
                  <a href={resource.link} target="_blank" rel="noopener noreferrer">
                    {resource.linkText} <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </>
  );
}
