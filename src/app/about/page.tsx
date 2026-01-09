import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Award, Gem, Handshake, HeartHandshake } from 'lucide-react';
import Link from 'next/link';

const aboutHeroImage = PlaceHolderImages.find((img) => img.id === 'about-hero');
const aboutContentImage = PlaceHolderImages.find((img) => img.id === 'about');

const coreValues = [
    {
        icon: <Gem className="h-8 w-8 text-primary" />,
        title: "Integrity",
        description: "We uphold the highest standards of integrity in all of our actions, building trust through transparency and honesty."
    },
    {
        icon: <Award className="h-8 w-8 text-primary" />,
        title: "Excellence",
        description: "We are committed to delivering exceptional quality and results, continuously striving to exceed expectations."
    },
    {
        icon: <Handshake className="h-8 w-8 text-primary" />,
        title: "Sustainability",
        description: "We focus on creating long-term, sustainable value for our clients, their stakeholders, and the communities they serve."
    },
    {
        icon: <HeartHandshake className="h-8 w-8 text-primary" />,
        title: "Client-Centered",
        description: "Our clients' success is our ultimate measure of success. We are dedicated to understanding and serving their unique needs."
    },
]

export default function AboutPage() {
  return (
    <div className="flex flex-col">
       <section className="relative h-[40vh] w-full flex items-center justify-center text-center text-white">
        {aboutHeroImage && (
          <Image
            src={aboutHeroImage.imageUrl}
            alt={aboutHeroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={aboutHeroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-primary/80" />
        <div className="relative z-10 px-4">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">About Sunbridge Consulting</h1>
          <p className="mt-2 text-lg md:text-xl max-w-2xl mx-auto">Your Partner in Financial Excellence and Sustainable Growth</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-4">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Who We Are</h2>
                    <p className="text-lg text-muted-foreground">
                        Sunbridge Consulting is a premier advisory firm dedicated to empowering businesses across Nigeria and the wider African continent. Founded by a team of seasoned financial experts with deep regional knowledge, we were born from a desire to bridge the gap between entrepreneurial ambition and financial resilience.
                    </p>
                    <p className="text-lg text-muted-foreground">
                        We understand the unique challenges and opportunities of the African market. Our mission is to equip SMEs, startups, and growing enterprises with the robust financial systems, regulatory know-how, and strategic funding insights necessary to thrive and scale sustainably.
                    </p>
                </div>
                 <div>
                    {aboutContentImage && (
                        <Image
                            src={aboutContentImage.imageUrl}
                            alt={aboutContentImage.description}
                            width={600}
                            height={400}
                            className="rounded-lg shadow-xl"
                            data-ai-hint={aboutContentImage.imageHint}
                        />
                    )}
                 </div>
            </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 text-center md:text-left">
                <div className="space-y-2">
                    <h3 className="font-headline text-3xl font-bold text-primary">Our Mission</h3>
                    <p className="text-lg">To be the leading catalyst for business success in Africa by providing world-class financial advisory, ensuring regulatory integrity, and unlocking pathways to sustainable growth.</p>
                </div>
                <div className="space-y-2">
                    <h3 className="font-headline text-3xl font-bold text-primary">Our Vision</h3>
                    <p className="text-lg">To build a prosperous African economic landscape, one resilient and thriving business at a time.</p>
                </div>
            </div>
        </div>
      </section>
      
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Our Core Values</h2>
            <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">The principles that guide every decision we make and every partnership we build.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value) => (
              <div key={value.title} className="bg-card p-6 rounded-lg shadow-sm text-center flex flex-col items-center">
                {value.icon}
                <h4 className="font-headline text-xl font-semibold mt-4">{value.title}</h4>
                <p className="text-muted-foreground mt-2 flex-grow">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
       <section className="bg-primary text-primary-foreground py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">Partner with a Team That Shares Your Vision</h2>
          <p className="mt-4 text-lg max-w-2xl mx-auto opacity-90">
            Let's build a stronger future for your business together.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
