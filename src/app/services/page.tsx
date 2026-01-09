import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

const servicesHeroImage = PlaceHolderImages.find((img) => img.id === 'services-hero');

const services = [
  {
    id: "financial-systems",
    title: 'Accounting & Financial Management',
    description: 'We help you build a robust financial backbone for your business. From bookkeeping and accounting systems to financial reporting and strategic forecasting, we provide the tools and insights you need for informed decision-making and operational excellence.',
    benefits: [
      'Gain full clarity on your financial health.',
      'Make data-driven strategic decisions.',
      'Improve cash flow management and profitability.',
      'Establish scalable systems that grow with you.'
    ],
    forWhom: 'Startups, SMEs, and established companies seeking to professionalize their financial operations and unlock efficiency.',
    image: PlaceHolderImages.find((img) => img.id === 'financial-systems'),
  },
  {
    id: "growth-support",
    title: 'Business & Growth Advisory',
    description: 'Growth is more than just increasing revenue. We partner with you to develop sustainable scaling strategies, covering market entry, operational efficiency, team structuring, and performance management to ensure your growth is both rapid and resilient.',
    benefits: [
      'Scale your operations without sacrificing quality.',
      'Identify and enter new markets successfully.',
      'Optimize processes for long-term profitability.',
      'Build a high-performing team to drive your vision.'
    ],
    forWhom: 'Ambitious companies that have achieved product-market fit and are ready to scale their operations, teams, and market presence.',
    image: PlaceHolderImages.find((img) => img.id === 'growth'),
  },
  {
    id: "funding",
    title: 'Investment Readiness & Access to Finance',
    description: 'Securing capital is critical for growth. We prepare your business for the rigors of fundraising by developing compelling business plans, creating robust financial models, and perfecting your investor pitch. We connect you with our network of local and international investors.',
    benefits: [
      'Increase your chances of securing funding.',
      'Attract the right type of investors for your stage.',
      'Negotiate better terms and valuation.',
      'Achieve a state of "funding readiness" at all times.'
    ],
    forWhom: 'Startups and scale-ups preparing for pre-seed, seed, or Series A/B funding rounds, and established businesses seeking growth capital or debt financing.',
    image: PlaceHolderImages.find((img) => img.id === 'funding'),
  },
  {
    id: "compliance",
    title: 'Regulatory & Compliance Services',
    description: 'The regulatory landscape in Africa can be complex. Our experts guide you through tax compliance, corporate governance, and industry-specific regulations to ensure your business operates with full integrity and avoids costly penalties.',
    benefits: [
      'Mitigate risks of non-compliance.',
      'Enhance your company\'s reputation and trustworthiness.',
      'Stay ahead of changing regulations.',
      'Build a strong foundation for investor confidence.'
    ],
    forWhom: 'Businesses of all sizes operating in or expanding to Nigeria and other African markets, ensuring they meet all legal and statutory requirements.',
    image: PlaceHolderImages.find((img) => img.id === 'compliance'),
  },
  {
    id: "trade-and-economic-development",
    title: 'Trade & Economic Development Consulting',
    description: 'We advise on trade policies, market access, and economic development strategies to help businesses and governments unlock new opportunities and foster sustainable growth in the African context.',
    benefits: [
        'Navigate international trade complexities.',
        'Access new markets and supply chains.',
        'Contribute to and benefit from economic growth.',
        'Foster public-private partnerships for development.'
    ],
    forWhom: 'Corporations, governments, and developmental organizations looking to enhance trade, investment, and economic impact in Africa.',
    image: PlaceHolderImages.find((img) => img.id === 'growth'), // Re-using image
  },
];

const ServiceSection = ({ service, reverse = false }: { service: typeof services[0], reverse?: boolean }) => (
    <section id={service.id} className="py-12 md:py-20 scroll-mt-20">
        <div className="container mx-auto px-4">
            <div className={`grid md:grid-cols-2 gap-12 items-center ${reverse ? 'md:grid-flow-col-dense' : ''}`}>
                <div className={`space-y-4 ${reverse ? 'md:col-start-2' : ''}`}>
                    <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">{service.title}</h2>
                    <p className="text-lg text-muted-foreground">{service.description}</p>
                    <div className="pt-4">
                        <h4 className="font-semibold text-lg mb-3">Key Benefits:</h4>
                        <ul className="space-y-3">
                           {service.benefits.map((benefit, index) => (
                             <li key={index} className="flex items-start gap-3">
                                <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                                <span>{benefit}</span>
                             </li>
                           ))}
                        </ul>
                    </div>
                     <div className="pt-4">
                        <h4 className="font-semibold text-lg mb-2">Who It Is For:</h4>
                        <p className="text-muted-foreground">{service.forWhom}</p>
                    </div>
                </div>
                 <div className={`${reverse ? 'md:col-start-1' : ''}`}>
                    {service.image && (
                        <Image
                            src={service.image.imageUrl}
                            alt={service.image.description}
                            width={600}
                            height={400}
                            className="rounded-lg shadow-xl"
                            data-ai-hint={service.image.imageHint}
                        />
                    )}
                 </div>
            </div>
        </div>
    </section>
);


export default function ServicesPage() {
  return (
    <div className="flex flex-col">
       <section className="relative h-[40vh] w-full flex items-center justify-center text-center text-white">
        {servicesHeroImage && (
          <Image
            src={servicesHeroImage.imageUrl}
            alt={servicesHeroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={servicesHeroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-primary/80" />
        <div className="relative z-10 px-4">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Our Services</h1>
          <p className="mt-2 text-lg md:text-xl max-w-2xl mx-auto">Comprehensive solutions to build, manage, and grow your business.</p>
        </div>
      </section>

      <div className="divide-y divide-border">
        {services.map((service, index) => (
            <ServiceSection key={service.id} service={service} reverse={index % 2 !== 0} />
        ))}
      </div>

       <section className="bg-primary text-primary-foreground py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">Find the Right Solution for Your Business</h2>
          <p className="mt-4 text-lg max-w-2xl mx-auto opacity-90">
            Every business is unique. Let's create a customized advisory plan that fits your specific needs and goals.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
            <Link href="/contact">Schedule a Consultation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
