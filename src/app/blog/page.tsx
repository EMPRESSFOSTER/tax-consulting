
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { blogPosts } from '../../lib/blog-data';

const blogHeroImage = PlaceHolderImages.find((img) => img.id === 'blog-hero');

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
          <h1 className="font-headline text-4xl md:text-6xl font-bold uppercase tracking-tight">Blog & Insights</h1>
          <p className="mt-2 text-lg md:text-xl max-w-2xl mx-auto opacity-90 font-medium">Expert analysis on finance, growth, and compliance for African businesses.</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Card key={post.slug} className="flex flex-col border-none shadow-lg hover:shadow-xl transition-shadow duration-300 bg-secondary/30">
                 {post.image && (
                  <div className="overflow-hidden rounded-t-lg relative h-48">
                     <Link href={`/blog/${post.slug}`}>
                      <Image
                        src={post.image.imageUrl}
                        alt={post.image.description}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-500"
                        data-ai-hint={post.image.imageHint}
                      />
                    </Link>
                  </div>
                )}
                <CardHeader className="space-y-2">
                    <Badge className="w-fit bg-primary hover:bg-primary/90 text-white uppercase text-[10px] tracking-widest">{post.category}</Badge>
                    <CardTitle className="font-headline text-xl pt-1 leading-tight">{post.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription className="line-clamp-3 text-muted-foreground">{post.excerpt}</CardDescription>
                </CardContent>
                <CardFooter className="flex justify-between items-center border-t py-4 mt-2">
                    <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">
                        <p className="text-primary">{post.author}</p>
                        <p>{post.date}</p>
                    </div>
                     <Button asChild variant="link" className="p-0 font-bold text-primary group">
                        <Link href={`/blog/${post.slug}`} className="flex items-center">
                          READ MORE <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-16">
         <div className="container mx-auto px-4 text-center text-white">
            <h2 className="font-headline text-3xl font-bold mb-4 uppercase">Stay Informed</h2>
            <p className="max-w-2xl mx-auto mb-8 opacity-90">
               Join our mailing list to receive the latest financial insights and growth strategies directly in your inbox.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-2 max-w-md mx-auto">
               <input 
                  type="email" 
                  placeholder="Your Email Address" 
                  className="px-4 py-2 rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-accent w-full"
               />
               <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold uppercase transition-colors">
                  Subscribe
               </Button>
            </div>
         </div>
      </section>
    </div>
  );
}
