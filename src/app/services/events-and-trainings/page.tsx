

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Calendar, Users, Briefcase, Handshake } from 'lucide-react';
import Link from 'next/link';

const eventsHeroImage = PlaceHolderImages.find((img) => img.id === 'events-hero');

const upcomingEvents = [
  {
    title: 'SME Financial Bootcamp',
    date: 'August 15-17, 2024',
    description: 'An intensive 3-day workshop covering financial modeling, bookkeeping, and funding readiness for small and medium enterprises.',
    type: 'Workshop',
  },
  {
    title: 'Startup Pitch Perfect',
    date: 'September 5, 2024',
    description: 'A one-day event to hone your investor pitch, with live feedback from venture capitalists and angel investors.',
    type: 'Bootcamp',
  }
]

const learningSeries = [
    {
        title: 'Intro to Corporate Governance',
        description: 'Learn the fundamentals of effective corporate governance to build a sustainable and ethical business.',
        icon: <Briefcase className="h-8 w-8 text-primary" />,
    },
    {
        title: 'Mastering Financial Statements',
        description: 'A deep dive into reading and understanding balance sheets, income statements, and cash flow statements.',
        icon: <Calendar className="h-8 w-8 text-primary" />,
    },
    {
        title: 'Digital Tools for Financial Management',
        description: 'Explore the latest software and tools to automate and streamline your financial operations.',
        icon: <Users className="h-8 w-8 text-primary" />,
    }
]

export default function EventsAndTrainingsPage() {
  return (
    <div className="flex flex-col">
      <section className="relative h-[40vh] w-full flex items-center justify-center text-center text-white">
        {eventsHeroImage && (
          <Image
            src={eventsHeroImage.imageUrl}
            alt={eventsHeroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={eventsHeroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-primary/80" />
        <div className="relative z-10 px-4">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Events & Trainings</h1>
          <p className="mt-2 text-lg md:text-xl max-w-2xl mx-auto">Empowering businesses and individuals through knowledge.</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Upcoming Workshops & Bootcamps</h2>
            <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
              Join our expert-led sessions designed to provide practical skills and actionable insights.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {upcomingEvents.map((event) => (
              <div key={event.title} className="bg-card p-6 rounded-lg shadow-sm border border-border">
                <span className="text-sm font-semibold bg-primary/10 text-primary px-3 py-1 rounded-full">{event.type}</span>
                <h3 className="font-headline text-2xl font-semibold mt-4">{event.title}</h3>
                <p className="text-muted-foreground mt-2 font-medium">{event.date}</p>
                <p className="text-muted-foreground mt-2">{event.description}</p>
                <Button asChild className="mt-4">
                  <Link href="/contact">Register Now</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Sunbridge Learning Series</h2>
            <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
              On-demand virtual sessions covering key topics in finance, compliance, and growth.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {learningSeries.map((series) => (
              <div key={series.title} className="bg-card p-6 rounded-lg shadow-sm text-center flex flex-col items-center">
                {series.icon}
                <h4 className="font-headline text-xl font-semibold mt-4">{series.title}</h4>
                <p className="text-muted-foreground mt-2 flex-grow">{series.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-4">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Financial Literacy Programs</h2>
                    <p className="text-lg text-muted-foreground">
                        We are committed to improving financial literacy across communities. Our programs are designed for students, young professionals, and aspiring entrepreneurs to build a strong financial foundation for their future.
                    </p>
                     <Button asChild variant="outline">
                        <Link href="/contact">Learn About Our Initiatives</Link>
                    </Button>
                </div>
                <div>
                   {PlaceHolderImages.find(img => img.id === 'financial-literacy') && (
                        <Image
                            src={PlaceHolderImages.find(img => img.id === 'financial-literacy')!.imageUrl}
                            alt={PlaceHolderImages.find(img => img.id === 'financial-literacy')!.description}
                            width={600}
                            height={400}
                            className="rounded-lg shadow-xl"
                            data-ai-hint={PlaceHolderImages.find(img => img.id === 'financial-literacy')!.imageHint}
                        />
                    )}
                </div>
            </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-center mb-4">
              <Handshake className="h-12 w-12 text-primary" />
            </div>
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Conferences & Partner Events</h2>
            <p className="text-lg text-muted-foreground mt-4">
              We actively participate in and sponsor key industry events across Africa. Find us at upcoming conferences to connect with our team and learn more about trends shaping the future of business and finance.
            </p>
            <Button asChild className="mt-6">
                <Link href="/contact">Partner With Us</Link>
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
}
