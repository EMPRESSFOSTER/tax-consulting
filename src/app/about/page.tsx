import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Award, Gem, Handshake, HeartHandshake, Map, ShieldCheck, Target, User, Linkedin } from 'lucide-react';
import Link from 'next/link';

const aboutHeroImage = PlaceHolderImages.find((img) => img.id === 'about-hero');
const aboutContentImage = PlaceHolderImages.find((img) => img.id === 'about');
const founderImage = PlaceHolderImages.find((img) => img.id === 'founder');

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

      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Meet Our Founder</h2>
            <p className="text-lg text-muted-foreground mt-2 max-w-3xl mx-auto">
              Sunbridge is led by a commitment to practical, experience-driven advisory.
            </p>
          </div>
          <div className="max-w-4xl mx-auto bg-card rounded-lg shadow-xl p-8 grid md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-1 flex flex-col items-center text-center">
              {founderImage ? (
                <Image
                  src={founderImage.imageUrl}
                  alt={founderImage.description}
                  width={200}
                  height={200}
                  className="rounded-full"
                  data-ai-hint={founderImage.imageHint}
                />
              ) : (
                <div className="w-48 h-48 rounded-full bg-muted flex items-center justify-center">
                  <User className="w-24 h-24 text-muted-foreground" />
                </div>
              )}
              <h3 className="font-headline text-2xl font-bold mt-4">Daniel Chibuikem Anazia</h3>
              <p className="text-muted-foreground font-medium">Founder &amp; Principal Advisor</p>
              <Button asChild variant="link">
                <Link href="https://www.linkedin.com/in/daniel-anazia-chibuikem-9a07a1139/" target="_blank" rel="noopener noreferrer" className="mt-2 text-primary hover:underline">
                    <Linkedin className="inline-block h-5 w-5 mr-2" /> LinkedIn Profile
                </Link>
              </Button>
            </div>
            <div className="md:col-span-2">
              <p className="text-lg text-muted-foreground">
                Daniel Chibuikem Anazia is a development practitioner, accountant, and business advisor working at the intersection of MSME growth, financial systems strengthening, and economic development. He brings hands-on experience supporting small and growing businesses to build sustainable business structures and scale responsibly.
              </p>
              <Button asChild size="lg" className="mt-6">
                <Link href="/about/founder">Learn More About Daniel</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Why Choose Sunbridge?</h2>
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
