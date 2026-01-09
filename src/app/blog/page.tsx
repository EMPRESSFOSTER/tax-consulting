
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const blogHeroImage = PlaceHolderImages.find((img) => img.id === 'blog-hero');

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
   {
    slug: 'scaling-sustainably-beyond-product-market-fit',
    title: 'Scaling Sustainably: Growth Strategies Beyond Product-Market Fit',
    category: 'Business Growth',
    author: 'Daniel Chibuikem Anazia',
    date: 'July 15, 2024',
    excerpt: 'You\'ve found your niche, now what? We explore key strategies for scaling your operations, team, and culture without losing your footing.',
    image: PlaceHolderImages.find((img) => img.id === 'growth'),
  }
];

export default function BlogPage() {
  return (
    <div className="flex flex-col">
       <section className="relative h-[40vh] w-full flex items-center justify-center text-center text-white">
        {blogHeroImage && (
          <Image
            src={blogHeroImage.imageUrl}
            alt={blogHeroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={blogHeroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-primary/80" />
        <div className="relative z-10 px-4">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Blog & Insights</h1>
          <p className="mt-2 text-lg md:text-xl max-w-2xl mx-auto">Expert analysis on finance, growth, and compliance for African businesses.</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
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
        </div>
      </section>
    </div>
  );
}
