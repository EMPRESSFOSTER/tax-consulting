import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle2, Linkedin, User } from 'lucide-react';
import Link from 'next/link';

const founderImage = PlaceHolderImages.find((img) => img.id === 'founder');

const areasOfExpertise = [
    'MSME Accounting & Financial Management',
    'Virtual CFO & Outsourced Finance Services',
    'Investment Readiness & Access to Finance',
    'Regulatory & Tax Compliance (Nigeria)',
    'Youth Employment & Skills Development',
    'Trade, Export & Subnational Economic Development'
];

const thoughtLeadership = [
    'MSME growth and sustainability in emerging markets',
    'Financial literacy and business systems',
    'Nigeria–U.S. trade and private sector development',
    'Youth employment and skills-based entrepreneurship'
];

const whyWorkWithDaniel = [
    'Practitioner-led advisory (not theory-driven)',
    'Strong understanding of Nigerian MSME realities',
    'Experience engaging both private sector and development partners',
    'Trusted advisor to entrepreneurs, NGOs, and institutions'
];

const teamStructure = [
    'Founder & Principal Advisor',
    'Finance & Accounting Associates',
    'Compliance & Regulatory Support',
    'Research & Strategy Associates',
    'Project & Programs Support',
    'Media Associates'
];

export default function FounderPage() {
  return (
    <div className="flex flex-col bg-background">
      
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 items-start">
            
            {/* Left Sidebar */}
            <div className="md:col-span-1 space-y-8 sticky top-24">
              <div className="flex flex-col items-center text-center">
                {founderImage ? (
                  <Image
                    src={founderImage.imageUrl}
                    alt={founderImage.description}
                    width={200}
                    height={200}
                    className="rounded-full shadow-lg"
                    data-ai-hint={founderImage.imageHint}
                  />
                ) : (
                  <div className="w-48 h-48 rounded-full bg-muted flex items-center justify-center">
                    <User className="w-24 h-24 text-muted-foreground" />
                  </div>
                )}
                <h1 className="font-headline text-3xl font-bold mt-6">Daniel Chibuikem Anazia</h1>
                <p className="text-muted-foreground font-medium mt-1">Founder &amp; Principal Advisor</p>
                <Button asChild variant="outline" className="mt-4">
                  <Link href="https://www.linkedin.com/in/daniel-anazia-chibuikem-9a07a1139/" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="mr-2 h-4 w-4" /> LinkedIn Profile
                  </Link>
                </Button>
              </div>
              
              <div className="bg-card p-6 rounded-lg shadow-sm">
                <h3 className="font-headline text-xl font-semibold mb-4 text-primary">Credentials &amp; Recognition</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" /><span><strong>Mandela Washington Fellow (2025)</strong> – Leadership in Business Track</span></li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" /><span><strong>YALI West Africa</strong> Regional Leadership Center Alumni (Cohort 11)</span></li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" /><span>Coordinator, <strong>YALI Network Delta</strong></span></li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" /><span>Founder, <strong>Sunbridge Consulting</strong></span></li>
                </ul>
              </div>

            </div>

            {/* Main Content */}
            <div className="md:col-span-2 space-y-12">
              
              <div>
                <h2 className="font-headline text-2xl md:text-3xl font-bold text-primary border-b pb-2 mb-4">Professional Summary</h2>
                <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                    <p>
                        Daniel Chibuikem Anazia is a development practitioner, accountant, and business advisor
                        working at the intersection of MSME growth, financial systems strengthening, and
                        economic development. He is the Founder of Sunbridge Consulting, an MSME-focused
                        advisory firm providing accounting, finance, compliance, investment readiness, and trade
                        advisory services to enterprises, institutions, and development partners.
                    </p>
                    <p>
                        Daniel brings hands-on experience supporting small and growing businesses to build
                        sustainable business structures, improve compliance, access funding, and scale responsibly
                        within complex regulatory and economic environments.
                    </p>
                </div>
              </div>

              <div>
                <h3 className="font-headline text-2xl md:text-3xl font-bold text-primary border-b pb-2 mb-4">Areas of Expertise</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                  {areasOfExpertise.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-headline text-2xl md:text-3xl font-bold text-primary border-b pb-2 mb-4">Why Work With Daniel?</h3>
                <ul className="space-y-3">
                  {whyWorkWithDaniel.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 p-3 bg-secondary rounded-md">
                      <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-headline text-2xl md:text-3xl font-bold text-primary border-b pb-2 mb-4">Thought Leadership &amp; Public Engagement</h3>
                <p className="text-muted-foreground mb-4">Daniel regularly writes and speaks on:</p>
                 <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                  {thoughtLeadership.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-muted-foreground">
                    This thought leadership is published through Sunbridge Consulting’s Insights platform and
                    shared with entrepreneurs, development actors, and policy stakeholders.
                </p>
              </div>

               <div className="bg-primary text-primary-foreground p-8 rounded-lg text-center">
                    <h2 className="font-headline text-3xl font-bold">Ready to Elevate Your Business?</h2>
                    <p className="mt-2 text-lg opacity-90">
                        Schedule a one-on-one strategy session with Daniel to discuss your unique challenges and opportunities.
                    </p>
                    <Button asChild size="lg" className="mt-6 bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
                        <Link href="/contact">Book a Strategy Session with Daniel Anazia</Link>
                    </Button>
                </div>


              <div>
                <h3 className="font-headline text-2xl md:text-3xl font-bold text-primary border-b pb-2 mb-4">Team &amp; Advisory Network</h3>
                <p className="text-muted-foreground mb-4">
                  Sunbridge Consulting operates with a lean core team supported by a network of associates
                  and advisors across accounting, finance, compliance, development, and trade.
                </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {teamStructure.map((role, index) => (
                    <div key={index} className="bg-card p-4 rounded-md shadow-sm">
                      <p className="font-semibold">{role}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
