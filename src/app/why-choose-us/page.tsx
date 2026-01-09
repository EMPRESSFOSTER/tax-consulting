import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Map, ShieldCheck, Handshake, TrendingUp, Target } from 'lucide-react';
import Link from 'next/link';

const whyChooseUsHeroImage = PlaceHolderImages.find((img) => img.id === 'why-choose-us-hero');

const reasons = [
  {
    icon: <Map className="h-12 w-12 text-primary" />,
    title: 'Local African Expertise',
    description: 'We are on the ground, with an intrinsic understanding of the cultural, economic, and regulatory nuances of operating in Nigeria and across Africa. Our advice isn\'t theoretical; it\'s practical and born from experience.'
  },
  {
    icon: <ShieldCheck className="h-12 w-12 text-primary" />,
    title: 'Compliance-Driven Approach',
    description: 'We believe that strong compliance is not a burden, but a competitive advantage. We build governance and compliance into the DNA of your financial systems, de-risking your operations and making you more attractive to investors.'
  },
  {
    icon: <Target className="h-12 w-12 text-primary" />,
    title: 'Funding Readiness Experience',
    description: 'We know what investors look for because we\'ve been on both sides of the table. We prepare you meticulously, ensuring your financials, narrative, and strategy are perfectly aligned to attract capital.'
  },
  {
    icon: <Handshake className="h-12 w-12 text-primary" />,
    title: 'Long-Term Partnership Mindset',
    description: 'We are not transactional consultants. We invest in long-term relationships, acting as a true extension of your team. Your growth is our goal, and we are committed to supporting you through every stage of your journey.'
  }
];

export default function WhyChooseUsPage() {
  return (
    <div className="flex flex-col">
       <section className="relative h-[40vh] w-full flex items-center justify-center text-center text-white">
        {whyChooseUsHeroImage && (
          <Image
            src={whyChooseUsHeroImage.imageUrl}
            alt={whyChooseUsHeroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={whyChooseUsHeroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-primary/80" />
        <div className="relative z-10 px-4">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Why Choose Sunbridge?</h1>
          <p className="mt-2 text-lg md:text-xl max-w-2xl mx-auto">The Partner You Need for the African Market</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Your Strategic Advantage</h2>
            <p className="text-lg text-muted-foreground mt-2 max-w-3xl mx-auto">
              Choosing a consulting partner is a critical decision. At Sunbridge, we offer more than just services; we offer a strategic partnership designed for the unique landscape of African business.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {reasons.map((reason) => (
              <div key={reason.title} className="flex gap-6 items-start">
                <div className="flex-shrink-0 mt-1">
                  {reason.icon}
                </div>
                <div>
                  <h3 className="font-headline text-xl font-semibold">{reason.title}</h3>
                  <p className="text-muted-foreground mt-2">{reason.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
             <div className="order-2 md:order-1">
                {PlaceHolderImages.find(img => img.id === 'about') && (
                    <Image
                        src={PlaceHolderImages.find(img => img.id === 'about')!.imageUrl}
                        alt={PlaceHolderImages.find(img => img.id === 'about')!.description}
                        width={600}
                        height={400}
                        className="rounded-lg shadow-xl"
                        data-ai-hint={PlaceHolderImages.find(img => img.id === 'about')!.imageHint}
                    />
                )}
             </div>
             <div className="space-y-4 order-1 md:order-2">
                <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Our Promise to You</h2>
                <p className="text-lg text-muted-foreground">
                    At Sunbridge Consulting, we promise to deliver tangible value. We commit to providing you with actionable insights, robust systems, and unwavering support. We measure our success by your success, and we are dedicated to helping you build a resilient, compliant, and high-growth business that makes a lasting impact.
                </p>
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
                    <Link href="/services">Discover Our Services</Link>
                </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">Ready to Experience the Sunbridge Difference?</h2>
          <p className="mt-4 text-lg max-w-2xl mx-auto opacity-90">
            Let us show you how our expertise can become your greatest asset.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
            <Link href="/contact">Start the Conversation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
