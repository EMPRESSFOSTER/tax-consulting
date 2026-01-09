
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Briefcase, Users, Handshake, TrendingUp, MapPin, BarChart2 } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const projectsHeroImage = PlaceHolderImages.find((img) => img.id === 'projects-hero');

const impactProjects = [
  {
    id: 'msme-trainings',
    title: 'MSME Trainings & Workshops',
    category: 'MSME Empowerment',
    description: 'We conducted a series of financial literacy and business management workshops for over 200 MSMEs.',
    location: 'Lagos, Nigeria',
    outcomes: [
      '85% of participants implemented formal bookkeeping systems.',
      '40% reported increased revenue within 6 months.',
      'Enabled 15 businesses to secure their first loan.',
    ],
    image: PlaceHolderImages.find((img) => img.id === 'financial-literacy'),
    icon: <Briefcase className="h-10 w-10 text-primary" />
  },
  {
    id: 'youth-employment',
    title: 'Youth Employment & Skills Initiatives',
    category: 'Skills Development',
    description: 'Partnered with tech hubs to deliver a digital skills program for unemployed youth.',
    location: 'Accra, Ghana',
    outcomes: [
      'Trained 500+ youths in web development and digital marketing.',
      'Achieved a 65% job placement rate post-program.',
      'Fostered the launch of 10 new youth-led startups.',
    ],
    image: PlaceHolderImages.find((img) => img.id === 'impact-project-1'),
    icon: <Users className="h-10 w-10 text-primary" />
  },
  {
    id: 'ngo-capacity-building',
    title: 'Development & NGO Capacity Building',
    category: 'NGO Support',
    description: 'Provided strategic financial management and grant compliance support to a portfolio of 15 local NGOs.',
    location: 'Kigali, Rwanda',
    outcomes: [
      'Improved financial reporting and transparency for all partner NGOs.',
      'Helped secure over $1.2M in follow-on funding.',
      'Strengthened governance structures for long-term sustainability.',
    ],
    image: PlaceHolderImages.find((img) => img.id === 'impact-project-2'),
    icon: <Handshake className="h-10 w-10 text-primary" />
  },
  {
    id: 'trade-investment',
    title: 'Trade & Investment Engagements',
    category: 'Economic Development',
    description: 'Advised a regional trade body on policies to improve cross-border trade for agricultural products.',
    location: 'East African Community',
    outcomes: [
      'Contributed to a 20% reduction in customs processing times.',
      'Facilitated three major investment deals in the agri-tech sector.',
      'Published a widely-cited policy paper on regional trade.',
    ],
    image: PlaceHolderImages.find((img) => img.id === 'impact-project-3'),
    icon: <TrendingUp className="h-10 w-10 text-primary" />
  }
];


export default function ProjectsAndImpactPage() {
  return (
    <div className="flex flex-col">
       <section className="relative h-[40vh] w-full flex items-center justify-center text-center text-white">
        {projectsHeroImage && (
          <Image
            src={projectsHeroImage.imageUrl}
            alt={projectsHeroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={projectsHeroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-primary/80" />
        <div className="relative z-10 px-4">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Projects & Impact</h1>
          <p className="mt-2 text-lg md:text-xl max-w-2xl mx-auto">Driving sustainable growth and development across Africa.</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Our Footprint</h2>
            <p className="text-lg text-muted-foreground mt-2 max-w-3xl mx-auto">
              We are proud to partner with businesses, governments, and developmental organizations to create lasting positive change. Here are some examples of our work.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {impactProjects.map((project) => (
              <Card key={project.id} className="flex flex-col">
                {project.image && (
                  <div className="overflow-hidden rounded-t-lg">
                    <Image
                      src={project.image.imageUrl}
                      alt={project.image.description}
                      width={600}
                      height={400}
                      className="w-full h-56 object-cover"
                      data-ai-hint={project.image.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="font-headline text-2xl text-primary">{project.title}</CardTitle>
                  <div className="flex items-center gap-4 pt-2 text-muted-foreground">
                    <div className="flex items-center gap-2">
                       <Badge variant="secondary">{project.category}</Badge>
                    </div>
                     <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{project.location}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col">
                  <p className="text-muted-foreground mb-4">{project.description}</p>
                  <div className="mt-auto">
                    <h4 className="font-semibold mb-2 flex items-center gap-2"><BarChart2 className="h-5 w-5 text-accent" />Key Outcomes</h4>
                    <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                      {project.outcomes.map((outcome, index) => (
                        <li key={index}>{outcome}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">Partner With Us for Greater Impact</h2>
          <p className="mt-4 text-lg max-w-2xl mx-auto opacity-90">
            Whether you're a corporate, an NGO, or a government entity, let's collaborate to create sustainable solutions for Africa's biggest challenges.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
