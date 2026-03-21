
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowLeft, Calendar, User, Clock } from 'lucide-react';
import { notFound } from 'next/navigation';
import { blogPosts } from '@/lib/blog-data';
import { DownloadBriefForm } from '@/components/DownloadBriefForm';

// Force dynamic rendering if static params miss something
export const dynamicParams = true;

export async function generateStaticParams() {
  try {
    return blogPosts.map((post) => ({
      slug: post.slug,
    }));
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  console.log('Resolving blog post path for slug:', slug);
  
  if (!slug) {
     console.error('No slug provided');
     notFound();
  }

  const decodedSlug = decodeURIComponent(slug);
  const post = blogPosts.find((p) => p.slug === decodedSlug);
  
  console.log('Found post title:', post?.title);

  if (!post) {
    console.error(`Post not found for slug: ${slug} (decoded: ${decodedSlug})`);
    // List available slugs to help debug
    console.log('Available slugs:', blogPosts.map(p => p.slug));
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative h-[60vh] w-full flex items-center justify-center text-center text-white">
        {post.image && (
          <Image
            src={post.image.imageUrl}
            alt={post.image.description}
            fill
            className="object-cover"
            priority
            unoptimized
          />
        )}
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
        <div className="relative z-10 px-4 max-w-4xl mx-auto">
          <div className="flex justify-center mb-6">
             <span className="bg-primary text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.2em]">
                {post.category}
             </span>
          </div>
          <h1 className="font-headline text-3xl md:text-5xl lg:text-7xl font-extrabold leading-tight uppercase tracking-tight">
            {post.title}
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-8 mt-10 text-xs md:text-sm font-semibold uppercase tracking-widest opacity-90">
             <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-primary" />
                <span>{post.author}</span>
             </div>
             <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                <span>{post.date}</span>
             </div>
             <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <span>8 Min Read</span>
             </div>
          </div>
        </div>
      </section>

      <article className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <Button asChild variant="ghost" className="mb-12 hover:text-primary pl-0 text-xs font-bold uppercase tracking-widest group">
             <Link href="/blog" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" /> Back to Blog
             </Link>
          </Button>

          <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
            {post.content.split('\n\n').map((paragraph, index) => {
              const trimmed = paragraph.trim();
              if (trimmed.toLowerCase().includes('download the full brief (here)')) {
                return null;
              }
              
              // Simple check for markdown-style image tags: ![description](url)
              const imageMatch = trimmed.match(/^!\[(.*?)\]\((.*?)\)$/);
              if (imageMatch) {
                const [, description, imageUrl] = imageMatch;
                return (
                  <div key={index} className="my-12 relative h-[400px] w-full rounded-2xl overflow-hidden shadow-xl">
                    <Image
                      src={imageUrl}
                      alt={description}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                    <div className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-md p-3 rounded-lg text-white text-xs font-semibold">
                      {description}
                    </div>
                  </div>
                );
              }

              // Process bold text: **text**
              const parts = trimmed.split(/(\*\*.*?\*\*)/g);
              const processedContent = parts.map((part, i) => {
                if (part.startsWith('**') && part.endsWith('**')) {
                  return <strong key={i} className="text-foreground font-black uppercase tracking-tight">{part.slice(2, -2)}</strong>;
                }
                return part;
              });

              return (
                <p key={index} className="text-muted-foreground leading-loose mb-8 text-lg md:text-xl font-body">
                  {processedContent}
                </p>
              );
            })}
          </div>

          {post.slug === 'take-power-into-your-hands-delta-state-electricity' && (
            <div className="flex flex-col items-center justify-center p-6 md:p-12 bg-secondary/30 rounded-3xl border border-border/50 text-center space-y-8 shadow-inner">
               <div className="space-y-4">
                  <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-primary leading-tight">Ready to Take Power into Your Hands?</h3>
                  <p className="text-muted-foreground text-base md:text-lg max-w-md mx-auto leading-relaxed">
                     Get the comprehensive community power roadmap and case study delivered to your inbox now.
                  </p>
               </div>
               <DownloadBriefForm />
            </div>
          )}

          <div className="mt-20 pt-10 border-t border-border/50">
             <div className="flex flex-col md:flex-row items-start md:items-center gap-6 bg-secondary/20 p-8 rounded-2xl">
                <div className="h-20 w-20 bg-primary rounded-2xl rotate-3 flex items-center justify-center text-white text-3xl font-black shadow-lg">
                   DA
                </div>
                <div className="flex-1">
                   <h4 className="font-headline text-2xl font-bold uppercase tracking-tight mb-1">{post.author}</h4>
                   <p className="text-muted-foreground text-base leading-relaxed">
                     Principal Consultant at Sunbridge Consulting. Daniel is a development practitioner and accountant dedicated to MSME growth and financial resilience in Africa.
                   </p>
                </div>
             </div>
          </div>
        </div>
      </article>

      <section className="bg-primary py-20 overflow-hidden relative">
         <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -mr-32 -mt-32" />
         <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -ml-32 -mb-32" />
         
         <div className="container mx-auto px-4 text-center relative z-10">
            <h2 className="font-headline text-3xl md:text-5xl font-black mb-6 uppercase tracking-tighter text-white">Let's Solidify Your Financial Future</h2>
            <p className="text-white/80 max-w-2xl mx-auto mb-10 text-lg md:text-xl">
               Insights are just the start. Implementation is where the real growth happens.
            </p>
            <Button asChild size="lg" className="bg-accent hover:bg-white text-accent-foreground hover:text-primary font-black uppercase text-base px-10 py-8 h-auto shadow-2xl transition-all hover:scale-105">
               <Link href="/contact">Book a Free Consultation</Link>
            </Button>
         </div>
      </section>
    </div>
  );
}
