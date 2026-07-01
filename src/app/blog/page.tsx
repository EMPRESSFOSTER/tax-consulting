
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Search } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BlogPost } from '@/lib/blog-data';
import { getAllPosts } from '@/lib/blog-store';

const blogHeroImage = PlaceHolderImages.find((img) => img.id === 'blog-hero');

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const loadPosts = () => {
      setPosts(getAllPosts());
    };

    loadPosts();
    setMounted(true);

    const handleStorageChange = () => loadPosts();
    const handleBlogPostsUpdated = () => loadPosts();

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('blog-posts-updated', handleBlogPostsUpdated);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('blog-posts-updated', handleBlogPostsUpdated);
    };
  }, []);

  const categories = ['All', ...Array.from(new Set(posts.map((p) => p.category)))];

  const sortedPosts = [...posts].sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return dateB - dateA;
  });

  const filteredPosts = sortedPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const latestPost = filteredPosts[0] ?? null;
  const remainingPosts = latestPost ? filteredPosts.filter((post) => post.slug !== latestPost.slug) : filteredPosts;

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

      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Search & Filter Controls */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-12 bg-secondary/10 p-6 rounded-2xl border border-border/50">
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search articles by title, excerpt..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2.5 w-full bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
              />
            </div>
            
            <div className="flex flex-wrap gap-2 w-full md:w-auto justify-start md:justify-end">
              {mounted && categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                    selectedCategory === category
                      ? 'bg-primary text-white shadow-md'
                      : 'bg-secondary/40 text-muted-foreground hover:bg-secondary/80'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {!mounted ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-96 rounded-2xl bg-secondary/20 animate-pulse" />
              ))}
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="text-center py-20 bg-secondary/10 rounded-2xl border border-dashed border-border/80">
              <p className="text-muted-foreground text-lg">No articles found matching your criteria.</p>
              <Button 
                variant="link" 
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }} 
                className="text-primary font-bold mt-2"
              >
                Clear filters
              </Button>
            </div>
          ) : (
            <>
              {latestPost && (
                <div className="mb-8 md:hidden">
                  <Link href={`/blog/${latestPost.slug}`}>
                    <div className="overflow-hidden rounded-3xl border border-border/50 bg-secondary/10 shadow-lg">
                      {latestPost.image && (
                        <div className="relative h-56 w-full">
                          {latestPost.image.imageUrl.startsWith('data:image') ? (
                            <img
                              src={latestPost.image.imageUrl}
                              alt={latestPost.image.description}
                              className="absolute inset-0 h-full w-full object-cover"
                            />
                          ) : (
                            <Image
                              src={latestPost.image.imageUrl}
                              alt={latestPost.image.description}
                              fill
                              sizes="100vw"
                              className="object-cover"
                              unoptimized
                            />
                          )}
                        </div>
                      )}
                      <div className="p-5">
                        <Badge className="w-fit bg-primary hover:bg-primary/95 text-white uppercase text-[10px] tracking-widest px-2.5 py-0.5 rounded-full">
                          {latestPost.category}
                        </Badge>
                        <h2 className="font-headline text-2xl font-bold mt-3 leading-tight">
                          {latestPost.title}
                        </h2>
                        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                          {latestPost.excerpt}
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {remainingPosts.map((post) => (
                  <Card key={post.slug} className="flex flex-col border border-border/30 shadow-lg hover:shadow-xl transition-all duration-300 bg-secondary/10 rounded-2xl overflow-hidden group">
                     {post.image && (
                      <div className="overflow-hidden relative h-48">
                         <Link href={`/blog/${post.slug}`}>
                          {post.image.imageUrl.startsWith('data:image') ? (
                            <img
                              src={post.image.imageUrl}
                              alt={post.image.description}
                              className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <Image
                              src={post.image.imageUrl}
                              alt={post.image.description}
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                              unoptimized
                            />
                          )}
                        </Link>
                      </div>
                    )}
                    <CardHeader className="space-y-2 pt-6">
                        <Badge className="w-fit bg-primary hover:bg-primary/95 text-white uppercase text-[10px] tracking-widest px-2.5 py-0.5 rounded-full">{post.category}</Badge>
                        <CardTitle className="font-headline text-xl pt-1 leading-tight group-hover:text-primary transition-colors line-clamp-2">
                          <Link href={`/blog/${post.slug}`}>
                            {post.title}
                          </Link>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow pb-6">
                      <CardDescription className="line-clamp-3 text-muted-foreground text-sm leading-relaxed">{post.excerpt}</CardDescription>
                    </CardContent>
                    <CardFooter className="flex justify-between items-center border-t border-border/50 py-4 px-6 bg-secondary/5 mt-auto">
                        <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">
                            <p className="text-primary font-bold">{post.author}</p>
                            <p className="text-[10px] mt-0.5">{post.date}</p>
                        </div>
                         <Button asChild variant="link" className="p-0 font-bold text-primary group-hover:text-primary/80">
                            <Link href={`/blog/${post.slug}`} className="flex items-center text-xs tracking-wider uppercase font-black">
                              READ MORE <ArrowRight className="ml-1 h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </>
          )}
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
