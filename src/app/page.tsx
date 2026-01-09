

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2, FileText, Briefcase, Rocket, Scale, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';

const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

const services = [
  {
    id: "financial-systems",
    title: 'Accounting & Financial Management',
    description: 'We build robust financial frameworks that provide clarity and drive decision-making.',
    icon: <FileText className="h-10 w-10 text-primary" />,
    image: PlaceHolderImages.find((img) => img.id === 'financial-systems'),
  },
  {
    id: "growth-support",
    title: 'Business & Growth Advisory',
    description: 'Develop sustainable growth strategies to scale your operations effectively.',
    icon: <Briefcase className="h-10 w-10 text-primary" />,
    image: PlaceHolderImages.find((img) => img.id === 'growth'),
  },
  {
    id: "funding",
    title: 'Investment Readiness & Access to Finance',
    description: 'Prepare your business for investment and connect with the right funding partners.',
    icon: <Rocket className="h-10 w-10 text-primary" />,
    image: PlaceHolderImages.find((img) => img.id === 'funding'),
  },
  {
    id: "compliance",
    title: 'Regulatory & Compliance Services',
    description: 'Navigate complex regulatory landscapes with confidence and ensure full compliance.',
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    image: PlaceHolderImages.find((img) => img.id === 'compliance'),
  },
  {
    id: "trade-and-economic-development",
    title: 'Trade & Economic Development Consulting',
    description: 'Unlock new opportunities with expert advice on trade and economic development.',
    icon: <Scale className="h-10 w-10 text-primary" />,
    image: PlaceHolderImages.find((img) => img.id === 'growth'), // Re-using growth image as a placeholder
  },
];


const whyChooseUsPoints = [
    'Deep Local and African Expertise',
    'Proven Compliance-Driven Approach',
    'Extensive Funding Readiness Experience',
    'Long-Term Partnership Mindset',
    'Customized Solutions for Your Business',
    'Commitment to Sustainable Growth'
]

const blogPosts = [
  {
    slug: 'demystifying-financial-statements-for-smes',
    title: 'Demystifying Financial Statements: A Guide for SME Owners in Nigeria',
    category: 'Financial Management',
    author: 'Daniel Chibuikem Anazia',
    date: 'July 26, 2024',
    excerpt: 'Understand the three core financial statements—Balance Sheet, Income Statement, and Cash Flow—and how they tell the story of your business health.',
    image: PlaceHolderImages.find((img) => img.id === 'financial-charts'),
  },
  {
    slug: 'navigating-the-regulatory-landscape-in-africa',
    title: 'Navigating the Regulatory Landscape: Compliance Essentials for African Startups',
    category: 'Compliance',
    author: 'Daniel Chibuikem Anazia',
    date: 'July 22, 2024',
    excerpt: 'From tax registration to corporate governance, here are the key regulatory hurdles every African startup must overcome to ensure long-term success.',
    image: PlaceHolderImages.find((img) => img.id === 'compliance'),
  },
  {
    slug: 'the-art-of-the-investor-pitch',
    title: 'The Art of the Investor Pitch: Securing Your First Round of Funding',
    category: 'Funding',
    author: 'Daniel Chibuikem Anazia',
    date: 'July 18, 2024',
    excerpt: 'Your pitch deck is more than just slides; it\'s your story. Learn how to craft a compelling narrative that resonates with investors and gets you funded.',
    image: PlaceHolderImages.find((img) => img.id === 'funding'),
  },
];


export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center text-center text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-primary/80" />
        <div className="relative z-10 flex flex-col items-center gap-6 px-4">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold max-w-4xl">
            Empowering MSMEs. Accelerating Sustainable Growth.
          </h1>
          <p className="max-w-2xl md:text-xl">
            We help businesses build strong financial systems, achieve compliance, access funding, and scale sustainably across Nigeria and Africa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
              <Link href="/contact">Book a Free Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary font-bold">
              <Link href="/services">Explore Our Services</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="what-we-do" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">What We Do</h2>
            <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">We provide a comprehensive suite of services to support your business at every stage.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {services.map((service) => (
              <Link key={service.id} href={`/services#${service.id}`} className="flex flex-col items-center text-center p-6 rounded-lg hover:bg-secondary transition-colors group">
                {service.icon}
                <h3 className="font-headline text-lg font-semibold mt-4">{service.title}</h3>
                <p className="text-muted-foreground text-sm mt-2 flex-grow">{service.description}</p>
                <div className="mt-4 text-primary font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More <ArrowRight className="inline-block h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      <section id="why-choose-us" className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="text-left">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Why Choose Sunbridge Consulting?</h2>
                    <p className="text-lg text-muted-foreground mt-4">
                        Partnering with us means more than just financial advice. It means gaining a dedicated ally committed to your success in the African market.
                    </p>
                    <ul className="mt-8 space-y-4">
                        {whyChooseUsPoints.map((point, index) => (
                           <li key={index} className="flex items-center gap-3">
                                <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0" />
                                <span className="text-lg font-medium">{point}</span>
                            </li>
                        ))}
                    </ul>
                     <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
                        <Link href="/about">Learn More About Us <ArrowRight className="ml-2 h-5 w-5" /></Link>
                    </Button>
                </div>
                 <div>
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
            </div>
        </div>
      </section>

      <section id="services-preview" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Our Core Services</h2>
            <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">Tailored solutions to power your business's financial health and growth trajectory.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.slice(0, 4).map((service) => (
              <Card key={service.title} className="overflow-hidden group">
                {service.image && (
                  <div className="overflow-hidden">
                     <Link href={`/services#${service.id}`}>
                      <Image
                        src={service.image.imageUrl}
                        alt={service.image.description}
                        width={600}
                        height={400}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        data-ai-hint={service.image.imageHint}
                      />
                    </Link>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{service.description}</CardDescription>
                  <Button asChild variant="link" className="p-0 mt-4 font-bold text-primary">
                    <Link href={`/services#${service.id}`}>Learn More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="blog-preview" className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Blog & Insights</h2>
            <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">Stay informed with our latest analysis and expert opinions.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Card key={post.slug} className="flex flex-col">
                 {post.image && (
                  <div className="overflow-hidden rounded-t-lg">
                     <Link href={`/blog/${post.slug}`}>
                      <Image
                        src={post.image.imageUrl}
                        alt={post.image.description}
                        width={600}
                        height={400}
                        className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                        data-ai-hint={post.image.imageHint}
                      />
                    </Link>
                  </div>
                )}
                <CardHeader>
                    <Badge variant="secondary" className="w-fit">{post.category}</Badge>
                    <CardTitle className="font-headline text-xl pt-2">{post.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>{post.excerpt}</CardDescription>
                </CardContent>
                <CardFooter className="flex justify-between items-center">
                    <div className="text-sm text-muted-foreground">
                        <p>{post.author}</p>
                        <p>{post.date}</p>
                    </div>
                     <Button asChild variant="link" className="p-0 font-bold text-primary">
                        <Link href={`/blog/${post.slug}`}>Read More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline" className="text-primary border-primary hover:bg-primary hover:text-primary-foreground">
              <Link href="/blog">
                <BookOpen className="mr-2 h-5 w-5" />
                View All Posts
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Ready to Elevate Your Business?</h2>
          <p className="mt-4 text-lg max-w-2xl mx-auto opacity-90">
            Let's discuss how Sunbridge Consulting can help you achieve your financial and strategic goals. Schedule your complimentary consultation today.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
            <Link href="/contact">Book a Free Consultation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
