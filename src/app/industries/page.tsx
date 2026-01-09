
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Building2, Factory, HeartHandshake, Laptop, Briefcase } from 'lucide-react';
import Link from 'next/link';

const industriesHeroImage = PlaceHolderImages.find((img) => img.id === 'industries-hero');

const industries = [
  {
    icon: <Laptop className="h-10 w-10 text-primary" />,
    name: 'Startups & Tech Companies',
    description: 'From SaaS to FinTech, we provide the financial discipline and funding strategy needed to fuel rapid growth and innovation.'
  },
  {
    icon: <Building2 className="h-10 w-10 text-primary" />,
    name: 'SMEs & Family Businesses',
    description: 'We help establish robust financial systems for sustainable growth, succession planning, and long-term value creation.'
  },
   {
    icon: <Briefcase className="h-10 w-10 text-primary" />,
    name: 'Professional Services',
    description: 'For firms in legal, marketing, and consulting, we optimize financial operations to improve profitability and scalability.'
  },
  {
    icon: <Factory className="h-10 w-10 text-primary" />,
    name: 'Manufacturing & Trade',
    description: 'We advise on supply chain finance, cost management, and regulatory compliance to enhance efficiency in production and trade.'
  },
  {
    icon: <HeartHandshake className="h-10 w-10 text-primary" />,
    name: 'NGOs & Social Enterprises',
    description: 'We support mission-driven organizations with fund management, grant compliance, and financial transparency to maximize their impact.'
  }
];

export default function IndustriesPage() {
  return (
    <div className="flex flex-col">
       <section className="relative h-[40vh] w-full flex items-center justify-center text-center text-white">
        {industriesHeroImage && (
          <Image
            src={industriesHeroImage.imageUrl}
            alt={industriesHeroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={industriesHeroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-primary/80" />
        <div className="relative z-10 px-4">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Industries We Serve</h1>
          <p className="mt-2 text-lg md:text-xl max-w-2xl mx-auto">Specialized expertise for the unique challenges of your sector.</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Cross-Sector Expertise</h2>
            <p className="text-lg text-muted-foreground mt-2 max-w-3xl mx-auto">
              While our principles of financial discipline are universal, we apply them with a nuanced understanding of the specific dynamics, regulations, and opportunities within your industry.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry) => (
              <div key={industry.name} className="bg-card p-8 rounded-lg shadow-sm flex flex-col items-start text-left">
                {industry.icon}
                <h3 className="font-headline text-xl font-semibold mt-4">{industry.name}</h3>
                <p className="text-muted-foreground mt-2 flex-grow">{industry.description}</p>
              </div>
            ))}
             <div className="bg-secondary p-8 rounded-lg shadow-sm flex flex-col items-start text-left justify-center">
                <h3 className="font-headline text-xl font-semibold">And More...</h3>
                <p className="text-muted-foreground mt-2">Our adaptable frameworks allow us to serve a wide range of other sectors. Contact us to discuss your specific needs.</p>
             </div>
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">Is Your Industry Here?</h2>
          <p className="mt-4 text-lg max-w-2xl mx-auto opacity-90">
            Even if you don't see your sector listed, our financial experts can help. Let's talk about the unique challenges your business faces.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
            <Link href="/contact">Book a Consultation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
