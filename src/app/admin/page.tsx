'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { 
  Search, Plus, Edit, Trash2, Eye, FileText, Check, 
  Image as ImageIcon, Upload, Link as LinkIcon, Sparkles, 
  Bold, Italic, Heading2, List, Quote, Code, Calendar, 
  User, LayoutDashboard, ChevronRight, X, ArrowLeft, LogOut
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';
import { BlogPost } from '@/lib/blog-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { 
  getAllPosts, createPost, updatePost, deletePost 
} from '@/lib/blog-store';

export default function AdminDashboard() {
  const router = useRouter();
  
  // Navigation & States
  const [activeTab, setActiveTab] = useState<'dashboard' | 'editor'>('dashboard');
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [mounted, setMounted] = useState(false);
  
  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Form State
  const [editingPostSlug, setEditingPostSlug] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState('');
  const [author, setAuthor] = useState('Daniel');
  const [date, setDate] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  
  // Image Options
  const [imageMode, setImageMode] = useState<'placeholder' | 'url' | 'upload'>('placeholder');
  const [selectedPlaceholderId, setSelectedPlaceholderId] = useState(PlaceHolderImages[0]?.id || '');
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [uploadedImageBase64, setUploadedImageBase64] = useState('');
  const [imageDescription, setImageDescription] = useState('Featured image for the article');

  // Delete Confirm Dialog
  const [slugToDelete, setSlugToDelete] = useState<string | null>(null);
  
  // Handle logout
  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/auth/login');
    } catch (error) {
      console.error('Logout failed:', error);
      toast({
        title: 'Error',
        description: 'Failed to logout',
        variant: 'destructive',
      });
    }
  };

  // Markdown editor textarea ref
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Load Posts on Mount
  useEffect(() => {
    const refreshFromStore = () => {
      setPosts(getAllPosts());
    };

    refreshFromStore();
    setMounted(true);
    
    // Set default date to today
    const today = new Date();
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    setDate(today.toLocaleDateString('en-US', options));

    const handleStorageChange = () => refreshFromStore();
    const handleBlogPostsUpdated = () => refreshFromStore();

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('blog-posts-updated', handleBlogPostsUpdated);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('blog-posts-updated', handleBlogPostsUpdated);
    };
  }, []);

  // Update post list helper
  const refreshPosts = () => {
    setPosts(getAllPosts());
  };

  // Auto-generate slug from title
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTitle(val);
    if (!editingPostSlug) {
      const generatedSlug = val
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '') // remove special chars
        .replace(/\s+/g, '-')         // replace spaces with -
        .trim();
      setSlug(generatedSlug);
    }
  };

  // Handle image upload & base64 conversion
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImageBase64(reader.result as string);
        toast({
          title: "Image Processed",
          description: "Your custom image has been processed for local storage.",
        });
      };
      reader.readAsDataURL(file);
    }
  };

  // Markdown insertion helper
  const insertMarkdown = (syntaxStart: string, syntaxEnd = '') => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const selectedText = text.substring(start, end);
    const replacement = syntaxStart + (selectedText || 'text') + syntaxEnd;

    setContent(
      text.substring(0, start) + replacement + text.substring(end)
    );

    // Reposition cursor
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(
        start + syntaxStart.length,
        start + syntaxStart.length + (selectedText || 'text').length
      );
    }, 0);
  };

  // Form Reset
  const resetForm = () => {
    setEditingPostSlug(null);
    setTitle('');
    setSlug('');
    setCategory('Finance');
    setAuthor('Daniel');
    
    const today = new Date();
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    setDate(today.toLocaleDateString('en-US', options));
    
    setExcerpt('');
    setContent('');
    setImageMode('placeholder');
    setSelectedPlaceholderId(PlaceHolderImages[0]?.id || '');
    setCustomImageUrl('');
    setUploadedImageBase64('');
    setImageDescription('Featured image for the article');
  };

  // Pre-load a sample blog template
  const loadTemplate = (type: 'tax' | 'funding' | 'cac') => {
    const templates = {
      tax: {
        title: "Understanding Corporate Income Tax in Nigeria: A Practical Guide",
        category: "Taxation",
        excerpt: "Corporate taxes can feel overwhelming. Here is a simplified breakdown of tax rates, deadlines, and filings for Nigerian enterprises.",
        content: `Tax compliance is one of the pillars of a sustainable business. Many business owners overlook Corporate Income Tax (CIT) until penalties begin to pile up.

**Why Corporate Tax Compliance Matters**

In Nigeria, the Federal Inland Revenue Service (FIRS) regulates corporate taxes. Understanding the rates based on your company size is crucial:

* **Small Companies** (Turnover under ₦25m): 0% CIT rate.
* **Medium Companies** (Turnover ₦25m - ₦100m): 20% CIT rate.
* **Large Companies** (Turnover above ₦100m): 30% CIT rate.

**Key Deadlines to Note**

Companies must file their CIT returns within six months after the end of their financial accounting year. For example, if your financial year ends on December 31st, your filing deadline is June 30th of the following year.

![Financial calculator and paperwork representing tax filings.](https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080)

**Practical Steps to File Your Taxes**

1. Compile Audited Financial Statements.
2. Complete CIT assessment forms.
3. Make payment via the designated TaxPro-Max portal.
4. Obtain your official Tax Clearance Certificate (TCC).

Having a Tax Advisor makes this process seamless and ensures you optimize your tax liabilities legally.`,
        imageDescription: "Financial calculator and tax documents"
      },
      funding: {
        title: "Securing Grants: How to Make Your NGO and Business Funding-Ready",
        category: "Funding",
        excerpt: "Local and international donors are seeking impact-driven projects. Learn how to design a winning proposal and structure governance to secure grants.",
        content: `Grants are an excellent source of funding for businesses and non-governmental organizations (NGOs) looking to scale their impact. However, the competition is fierce.

**What Donors Actually Look For**

Donors and grant makers aren't just looking for good ideas; they are looking for reliable execution partners. They assess:

1. **Clear Governance**: A functional board, conflict-of-interest policies, and professional leadership.
2. **Financial Management**: Clean audits, transparent budgets, and internal control systems.
3. **Proven Impact**: Data, case studies, and measurable outcomes from past work.

**Crafting Your Proposal**

Your grant proposal should read like an investment deck:
* **The Problem**: Use localized statistics to justify the need.
* **The Intervention**: Define exactly what you will do and how.
* **The Outcome**: Outline measurable metrics (e.g., number of youth trained, businesses funded).

![NGO team reviewing project outcomes on a whiteboard.](https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080)

**Post-Award Compliance**

Securing the grant is only half the battle. Reporting and financial tracking are crucial for maintaining the trust of your funders and unlocking future financing rounds.`,
        imageDescription: "Collaborative project review session"
      },
      cac: {
        title: "CAC Registration Post-Incorporation: 5 Critical Compliance Steps",
        category: "Compliance",
        excerpt: "Registering with the Corporate Affairs Commission is only the first step. Here are five compliance tasks you must handle immediately after incorporation.",
        content: `Congratulations on incorporating your company! But don't pop the champagne just yet. Incorporation is the beginning of your compliance obligations with the Corporate Affairs Commission (CAC).

**1. File Annual Returns**

Every registered entity must file annual returns with the CAC. This is not a tax; it is a confirmation that your company is still active and operating. Failure to file leads to inactive status and penalties.

**2. Appoint a Company Secretary**

Under the Companies and Allied Matters Act (CAMA), certain companies must formally appoint a qualified company secretary to manage corporate governance and filings.

![Professional team discussing CAC compliance guidelines.](https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080)

**3. Register for Taxes**

Your Tax Identification Number (TIN) is now automatically generated with CAC certificate delivery. You must immediately register at the nearest FIRS office for VAT and CIT.

**4. Open a Corporate Bank Account**

Never run company business through your personal account. Use your CAC certificate, status report, and TIN to open a dedicated corporate bank account.

**5. Sector-Specific Licenses**

Ensure you obtain operational licenses if you work in regulated sectors (SCUML for anti-money laundering, NAFDAC for food/drugs, or NITDA for IT).`,
        imageDescription: "Legal compliance check and documentation"
      }
    };

    const selected = templates[type];
    setTitle(selected.title);
    
    // Auto slug
    const generatedSlug = selected.title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .trim();
    setSlug(generatedSlug);
    
    setCategory(selected.category);
    setExcerpt(selected.excerpt);
    setContent(selected.content);
    setImageDescription(selected.imageDescription);
    setImageMode('url');
    setCustomImageUrl(type === 'tax' 
      ? 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080' 
      : type === 'funding'
      ? 'https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
      : 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
    );
    
    toast({
      title: "Template Loaded",
      description: `Loaded the "${selected.category}" draft template. Feel free to edit.`,
    });
  };

  // Handle Save
  const handleSavePost = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !slug || !category || !excerpt || !content) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields (Title, Slug, Category, Excerpt, Content).",
        variant: "destructive",
      });
      return;
    }

    // Resolve Image URL & Object
    let finalImageUrl = "";
    if (imageMode === 'placeholder') {
      const placeholder = PlaceHolderImages.find(img => img.id === selectedPlaceholderId);
      finalImageUrl = placeholder?.imageUrl || PlaceHolderImages[0].imageUrl;
    } else if (imageMode === 'url') {
      finalImageUrl = customImageUrl || PlaceHolderImages[0].imageUrl;
    } else if (imageMode === 'upload') {
      finalImageUrl = uploadedImageBase64 || PlaceHolderImages[0].imageUrl;
    }

    const postImage = {
      imageUrl: finalImageUrl,
      description: imageDescription,
      imageHint: imageDescription.toLowerCase().slice(0, 15),
    };

    const postData: BlogPost = {
      slug,
      title,
      category,
      excerpt,
      author,
      date,
      content,
      image: postImage
    };

    if (editingPostSlug) {
      // Edit post
      const success = updatePost(editingPostSlug, postData);
      if (success) {
        toast({
          title: "Article Updated",
          description: `"${title}" has been successfully updated.`,
        });
        refreshPosts();
        setActiveTab('dashboard');
        resetForm();
      } else {
        toast({
          title: "Update Failed",
          description: "Could not update the article.",
          variant: "destructive",
        });
      }
    } else {
      // Create new post
      const success = createPost(postData);
      if (success) {
        toast({
          title: "Article Published",
          description: `"${title}" has been successfully published.`,
        });
        refreshPosts();
        setActiveTab('dashboard');
        resetForm();
      } else {
        toast({
          title: "Publication Failed",
          description: "This slug is already in use. Please enter a unique slug.",
          variant: "destructive",
        });
      }
    }
  };

  // Trigger Edit
  const handleEditClick = (post: BlogPost) => {
    setEditingPostSlug(post.slug);
    setTitle(post.title);
    setSlug(post.slug);
    setCategory(post.category);
    setAuthor(post.author);
    setDate(post.date);
    setExcerpt(post.excerpt);
    setContent(post.content);
    
    // Attempt to match image mode
    if (post.image) {
      setImageDescription(post.image.description);
      const isPlaceholder = PlaceHolderImages.some(img => img.imageUrl === post.image?.imageUrl);
      if (isPlaceholder) {
        setImageMode('placeholder');
        const match = PlaceHolderImages.find(img => img.imageUrl === post.image?.imageUrl);
        if (match) setSelectedPlaceholderId(match.id);
      } else if (post.image.imageUrl.startsWith('data:image')) {
        setImageMode('upload');
        setUploadedImageBase64(post.image.imageUrl);
      } else {
        setImageMode('url');
        setCustomImageUrl(post.image.imageUrl);
      }
    }
    
    setActiveTab('editor');
    toast({
      title: "Editing Article",
      description: `Loaded "${post.title}" into the editor.`,
    });
  };

  // Trigger Delete Confirm
  const handleDeleteConfirm = (slug: string) => {
    setSlugToDelete(slug);
  };

  // Execute Delete
  const executeDelete = () => {
    if (slugToDelete) {
      const success = deletePost(slugToDelete);
      if (success) {
        toast({
          title: "Article Deleted",
          description: "The article was successfully removed.",
        });
        refreshPosts();
      } else {
        toast({
          title: "Delete Failed",
          description: "Could not delete the article.",
          variant: "destructive",
        });
      }
      setSlugToDelete(null);
    }
  };

  // Filter list
  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['All', ...Array.from(new Set(posts.map(p => p.category)))];

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100 font-body">
      {/* Decorative background grid and shapes */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />
      <div className="absolute top-10 left-10 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-600/5 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Admin Panel Container */}
      <div className="container mx-auto px-4 py-12 max-w-7xl relative z-10 flex-1 flex flex-col gap-8">
        
        {/* Top Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900/60 backdrop-blur-md border border-slate-800 p-8 rounded-3xl shadow-2xl">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-[0.2em]">
              <Sparkles className="h-4 w-4 text-primary animate-pulse" />
              Sunbridge Control Panel
            </div>
            <h1 className="font-headline text-3xl md:text-4xl font-black uppercase tracking-tight text-white flex items-center gap-3">
              Blog Editor Dashboard
            </h1>
            <p className="text-slate-400 text-sm">
              Author and publish financial, growth, and regulatory articles dynamically.
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button 
              variant="outline"
              onClick={() => {
                setActiveTab('dashboard');
                resetForm();
              }}
              className={`border-slate-800 hover:bg-slate-800 text-xs font-bold uppercase tracking-wider py-5 px-6 rounded-xl transition-all duration-300 ${
                activeTab === 'dashboard' ? 'bg-slate-800 border-primary/50 text-white' : 'text-slate-400'
              }`}
            >
              <LayoutDashboard className="h-4 w-4 mr-2" />
              All Articles
            </Button>
            
            <Button
              onClick={() => {
                resetForm();
                setActiveTab('editor');
              }}
              className="bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-wider text-xs py-5 px-6 rounded-xl shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:scale-105"
            >
              <Plus className="h-4 w-4 mr-2" />
              New Article
            </Button>

            <Button
              onClick={handleLogout}
              variant="destructive"
              className="bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-wider text-xs py-5 px-6 rounded-xl shadow-lg hover:shadow-red-600/20 transition-all duration-300"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Delete Confirmation Modal Overlay */}
        {slugToDelete && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-8 space-y-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
              <div className="h-14 w-14 bg-red-950/50 border border-red-800/40 rounded-2xl flex items-center justify-center text-red-500 mx-auto">
                <Trash2 className="h-6 w-6" />
              </div>
              <div className="text-center space-y-2">
                <h3 className="text-xl font-bold uppercase tracking-tight text-white">Delete Article?</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Are you sure you want to delete this article? This action will remove the article from your local list.
                </p>
              </div>
              <div className="flex gap-3 justify-center">
                <Button 
                  variant="outline" 
                  onClick={() => setSlugToDelete(null)}
                  className="border-slate-800 hover:bg-slate-800 font-bold uppercase text-xs tracking-wider py-4 px-6 rounded-xl"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={executeDelete}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold uppercase text-xs tracking-wider py-4 px-6 rounded-xl"
                >
                  Confirm Delete
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 1: Dashboard View */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 flex-1 flex flex-col">
            
            {/* Stats Dashboard Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="bg-slate-900/40 border-slate-800/60 backdrop-blur-md rounded-2xl">
                <CardHeader className="pb-2">
                  <CardDescription className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">Total Articles</CardDescription>
                  <CardTitle className="text-4xl font-black text-white">{posts.length}</CardTitle>
                </CardHeader>
              </Card>
              <Card className="bg-slate-900/40 border-slate-800/60 backdrop-blur-md rounded-2xl">
                <CardHeader className="pb-2">
                  <CardDescription className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">Local Custom Uploads</CardDescription>
                  <CardTitle className="text-4xl font-black text-primary">
                    {posts.filter(p => !PlaceHolderImages.some(img => img.imageUrl === p.image?.imageUrl)).length}
                  </CardTitle>
                </CardHeader>
              </Card>
              <Card className="bg-slate-900/40 border-slate-800/60 backdrop-blur-md rounded-2xl">
                <CardHeader className="pb-2">
                  <CardDescription className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">Categories</CardDescription>
                  <CardTitle className="text-4xl font-black text-amber-500">{categories.length - 1}</CardTitle>
                </CardHeader>
              </Card>
              <Card className="bg-slate-900/40 border-slate-800/60 backdrop-blur-md rounded-2xl">
                <CardHeader className="pb-2">
                  <CardDescription className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">Active Authors</CardDescription>
                  <CardTitle className="text-4xl font-black text-blue-500">
                    {Array.from(new Set(posts.map(p => p.author))).length}
                  </CardTitle>
                </CardHeader>
              </Card>
            </div>

            {/* List Control Panel */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-900/60 border border-slate-850 p-6 rounded-2xl shadow-xl">
              <div className="relative w-full md:max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search articles by title, excerpt, author..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-3 w-full bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/40 text-sm text-white placeholder-slate-500"
                />
              </div>

              <div className="flex flex-wrap gap-2 w-full md:w-auto justify-start md:justify-end">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                      selectedCategory === cat
                        ? 'bg-primary text-white shadow-lg shadow-primary/20'
                        : 'bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Articles Table/Grid */}
            {filteredPosts.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center py-24 bg-slate-900/20 rounded-3xl border border-dashed border-slate-800 text-center space-y-4">
                <FileText className="h-12 w-12 text-slate-600" />
                <div>
                  <p className="text-slate-400 text-lg font-bold">No articles match your filters.</p>
                  <p className="text-slate-600 text-sm">Try tweaking your search query or category filters.</p>
                </div>
                <Button 
                  onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                  variant="outline" 
                  className="border-slate-800 hover:bg-slate-800 text-xs font-bold uppercase py-2 px-4 rounded-lg"
                >
                  Clear filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {filteredPosts.map((post) => (
                  <div 
                    key={post.slug} 
                    className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between bg-slate-900/40 hover:bg-slate-900/80 border border-slate-900 hover:border-slate-800 p-5 rounded-2xl gap-4 sm:gap-6 transition-all duration-300 group"
                  >
                    
                    {/* Left: Thumbnail & Metadata */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 flex-1 min-w-0 w-full">
                      {post.image ? (
                        <div className="relative h-20 w-32 rounded-xl overflow-hidden bg-slate-950 border border-slate-800 flex-shrink-0">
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
                              sizes="(max-width: 640px) 128px, 128px"
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                              unoptimized
                            />
                          )}
                        </div>
                      ) : (
                        <div className="h-20 w-32 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center flex-shrink-0 text-slate-600">
                          <ImageIcon className="h-6 w-6" />
                        </div>
                      )}
                      
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge className="bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/50 uppercase text-[9px] tracking-widest px-2.5 py-0.5 rounded-full">
                            {post.category}
                          </Badge>
                          <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {post.date}
                          </span>
                        </div>
                        <h3 className="font-headline text-lg font-bold text-white uppercase tracking-tight leading-tight group-hover:text-primary transition-colors line-clamp-1">
                          {post.title}
                        </h3>
                        <p className="text-slate-400 text-xs line-clamp-1 leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    {/* Middle: Author badge */}
                    <div className="flex items-center gap-2 justify-start sm:justify-center w-full sm:w-auto">
                      <div className="h-8 w-8 rounded-lg bg-primary/20 text-primary text-[10px] font-black flex items-center justify-center">
                        {post.author.slice(0, 2).toUpperCase()}
                      </div>
                      <span className="text-xs font-bold uppercase text-slate-300 tracking-wider">
                        {post.author}
                      </span>
                    </div>

                    {/* Right: Actions */}
                    <div className="flex items-center gap-2 justify-end w-full sm:w-auto mt-2 sm:mt-0">
                      <Button
                        asChild
                        variant="ghost"
                        size="icon"
                        className="h-10 w-10 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl"
                      >
                        <Link href={`/blog/${post.slug}`} target="_blank">
                          <Eye className="h-4.5 w-4.5" />
                        </Link>
                      </Button>

                      <Button
                        onClick={() => handleEditClick(post)}
                        variant="ghost"
                        size="icon"
                        className="h-10 w-10 text-primary hover:text-white hover:bg-primary rounded-xl transition-all duration-200"
                      >
                        <Edit className="h-4.5 w-4.5" />
                      </Button>

                      <Button
                        onClick={() => handleDeleteConfirm(post.slug)}
                        variant="ghost"
                        size="icon"
                        className="h-10 w-10 text-red-500 hover:text-white hover:bg-red-600 rounded-xl transition-all duration-200"
                      >
                        <Trash2 className="h-4.5 w-4.5" />
                      </Button>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Editor View */}
        {activeTab === 'editor' && (
          <div className="flex flex-col lg:flex-row items-stretch gap-8 flex-1">
            
            {/* Left: Input Pane */}
            <form onSubmit={handleSavePost} className="flex-1 space-y-6 bg-slate-900/40 border border-slate-900 p-8 rounded-3xl backdrop-blur-md shadow-2xl flex flex-col">
              
              {/* Draft Templates Bar */}
              {!editingPostSlug && (
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-black text-primary tracking-widest flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5" />
                    Load Starter Draft Template
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => loadTemplate('tax')}
                      className="text-xs bg-slate-950 border border-slate-800 hover:border-primary/50 text-slate-300 py-2 px-3 rounded-lg flex items-center gap-1.5 hover:text-white transition-all"
                    >
                      Corporate Tax Guide
                    </button>
                    <button
                      type="button"
                      onClick={() => loadTemplate('funding')}
                      className="text-xs bg-slate-950 border border-slate-800 hover:border-primary/50 text-slate-300 py-2 px-3 rounded-lg flex items-center gap-1.5 hover:text-white transition-all"
                    >
                      NGO Grant Funding
                    </button>
                    <button
                      type="button"
                      onClick={() => loadTemplate('cac')}
                      className="text-xs bg-slate-950 border border-slate-800 hover:border-primary/50 text-slate-300 py-2 px-3 rounded-lg flex items-center gap-1.5 hover:text-white transition-all"
                    >
                      CAC Post-Incorporation
                    </button>
                  </div>
                </div>
              )}

              {/* Title & Slug */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-300 tracking-wider">Article Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Navigating the CAC Process"
                    value={title}
                    onChange={handleTitleChange}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-primary/60 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-300 tracking-wider">URL Slug (Auto Generated) *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. navigating-the-cac-process"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/\s+/g, '-'))}
                    disabled={!!editingPostSlug}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-primary/60 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Category, Author, Date */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-300 tracking-wider">Category *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Finance, Startups"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-primary/60 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-300 tracking-wider">Author</label>
                  <input
                    type="text"
                    placeholder="Daniel"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-primary/60 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-300 tracking-wider">Publish Date</label>
                  <input
                    type="text"
                    placeholder="January 12, 2026"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-primary/60 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              {/* Excerpt */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold uppercase text-slate-300 tracking-wider">Brief Summary / Excerpt *</label>
                  <span className={`text-[10px] font-bold ${excerpt.length > 160 ? 'text-red-500' : 'text-slate-500'}`}>
                    {excerpt.length} / 160 chars recommended
                  </span>
                </div>
                <textarea
                  required
                  rows={2}
                  maxLength={250}
                  placeholder="Summarize the article in 1-2 sentences for the preview card..."
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-primary/60 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                />
              </div>

              {/* Image selector panel */}
              <div className="space-y-4 bg-slate-950 border border-slate-850 p-6 rounded-2xl">
                <div className="flex items-center justify-between border-b border-slate-850 pb-3">
                  <label className="text-xs font-black uppercase text-slate-300 tracking-widest flex items-center gap-1.5">
                    <ImageIcon className="h-4.5 w-4.5 text-primary" />
                    Cover Featured Image
                  </label>
                  
                  {/* Select Mode */}
                  <div className="flex gap-1.5 bg-slate-900 p-1 rounded-lg">
                    {(['placeholder', 'url', 'upload'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setImageMode(mode)}
                        className={`text-[10px] font-black uppercase tracking-wider py-1.5 px-3 rounded-md transition-all ${
                          imageMode === mode 
                            ? 'bg-primary text-white' 
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Cover image description */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Image Accessibility Description</label>
                  <input
                    type="text"
                    placeholder="e.g. A team of consultants reviewing graphs"
                    value={imageDescription}
                    onChange={(e) => setImageDescription(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 focus:border-primary/60 rounded-lg py-2 px-3 text-white text-xs focus:outline-none"
                  />
                </div>

                {/* Mode Contents */}
                {imageMode === 'placeholder' && (
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block">Choose from high-quality templates</label>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 max-h-32 overflow-y-auto pr-2 custom-scrollbar">
                      {PlaceHolderImages.map((img) => (
                        <button
                          key={img.id}
                          type="button"
                          onClick={() => setSelectedPlaceholderId(img.id)}
                          className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all ${
                            selectedPlaceholderId === img.id 
                              ? 'border-primary scale-[0.98]' 
                              : 'border-slate-800 hover:border-slate-700 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <Image
                            src={img.imageUrl}
                            alt={img.description}
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {imageMode === 'url' && (
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider flex items-center gap-1">
                      <LinkIcon className="h-3 w-3" /> External Image URL
                    </label>
                    <input
                      type="url"
                      placeholder="e.g. https://images.unsplash.com/photo-..."
                      value={customImageUrl}
                      onChange={(e) => setCustomImageUrl(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-primary/60 rounded-lg py-2 px-3 text-white text-xs focus:outline-none"
                    />
                  </div>
                )}

                {imageMode === 'upload' && (
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block">Select File (Stored locally as Base64)</label>
                    <div className="flex items-center gap-4">
                      <label className="flex-1 flex flex-col items-center justify-center border border-dashed border-slate-800 rounded-xl p-4 hover:border-primary/40 cursor-pointer bg-slate-900 transition-all duration-300">
                        <Upload className="h-5 w-5 text-slate-500 mb-2" />
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Choose local image</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                      
                      {uploadedImageBase64 && (
                        <div className="relative h-16 w-24 rounded-lg overflow-hidden border border-slate-800 bg-slate-900 flex-shrink-0">
                          <Image
                            src={uploadedImageBase64}
                            alt="Uploaded preview"
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Content Editor Panel */}
              <div className="space-y-2 flex-grow flex flex-col">
                <label className="text-xs font-bold uppercase text-slate-300 tracking-wider">Article Body (Supports formatting syntax) *</label>
                
                {/* Editor Toolbar */}
                <div className="flex flex-wrap gap-1 bg-slate-950 p-2 rounded-t-xl border-t border-x border-slate-800">
                  <button
                    type="button"
                    onClick={() => insertMarkdown('**', '**')}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
                    title="Bold"
                  >
                    <Bold className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => insertMarkdown('*', '*')}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
                    title="Italic"
                  >
                    <Italic className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => insertMarkdown('## ')}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
                    title="Heading"
                  >
                    <Heading2 className="h-3.5 w-3.5" />
                  </button>
                  <div className="w-px bg-slate-800 my-1 mx-1" />
                  <button
                    type="button"
                    onClick={() => insertMarkdown('* ')}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
                    title="Bullet List"
                  >
                    <List className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => insertMarkdown('> ')}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
                    title="Blockquote"
                  >
                    <Quote className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => insertMarkdown('```\n', '\n```')}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
                    title="Code Block"
                  >
                    <Code className="h-3.5 w-3.5" />
                  </button>
                  <div className="w-px bg-slate-800 my-1 mx-1" />
                  <button
                    type="button"
                    onClick={() => insertMarkdown('![description](url)')}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
                    title="Insert Image Tag"
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => insertMarkdown('[link text](url)')}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
                    title="Insert Link"
                  >
                    <LinkIcon className="h-3.5 w-3.5" />
                  </button>
                </div>
                
                <textarea
                  ref={textareaRef}
                  required
                  rows={14}
                  placeholder="Write your article body here. Double space paragraph separations. Supports **bold** text and markdown headers or image links..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-primary/60 rounded-b-xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 font-mono"
                />
              </div>

              {/* Submit / Action Bar */}
              <div className="flex gap-3 justify-end pt-4 border-t border-slate-850">
                <Button 
                  type="button" 
                  onClick={() => {
                    resetForm();
                    setActiveTab('dashboard');
                  }}
                  variant="outline"
                  className="border-slate-800 hover:bg-slate-800 text-xs font-bold uppercase py-4 px-6 rounded-xl text-slate-300"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  className="bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-wider text-xs py-4 px-6 rounded-xl shadow-lg"
                >
                  {editingPostSlug ? 'Update Article' : 'Publish Article'}
                </Button>
              </div>

            </form>

            {/* Right: Live Preview Pane */}
            <div className="flex-1 space-y-6 bg-slate-900/20 border border-slate-900 p-8 rounded-3xl shadow-2xl flex flex-col max-h-[85vh] overflow-y-auto custom-scrollbar">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="text-xs font-black uppercase text-slate-400 tracking-widest flex items-center gap-1.5">
                  <Eye className="h-4.5 w-4.5 text-primary" />
                  Live Article Preview
                </div>
                <Badge className="bg-primary/20 text-primary border-primary/30 uppercase text-[9px] tracking-widest px-2 rounded-md">
                  Mockup Preview
                </Badge>
              </div>

              {/* Preview Hero Area */}
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center">
                {/* Find current image url */}
                {(() => {
                  let imgUrl = "";
                  if (imageMode === 'placeholder') {
                    const match = PlaceHolderImages.find(img => img.id === selectedPlaceholderId);
                    imgUrl = match?.imageUrl || "";
                  } else if (imageMode === 'url') {
                    imgUrl = customImageUrl;
                  } else if (imageMode === 'upload') {
                    imgUrl = uploadedImageBase64;
                  }
                  
                  if (imgUrl) {
                    return (
                      <>
                        <Image
                          src={imgUrl}
                          alt={imageDescription}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                        <div className="absolute inset-0 bg-black/60 flex flex-col justify-end p-6 text-left">
                          <div className="space-y-2">
                            <span className="bg-primary text-white px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest w-fit block">
                              {category || 'Category'}
                            </span>
                            <h2 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight leading-tight line-clamp-2">
                              {title || 'Title of Your Premium Insight'}
                            </h2>
                            <div className="flex items-center gap-4 text-[10px] text-slate-300 font-semibold uppercase tracking-wider mt-1">
                              <span className="flex items-center gap-1">
                                <User className="h-3 w-3 text-primary" /> {author || 'Author'}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3 text-primary" /> {date || 'Date'}
                              </span>
                            </div>
                          </div>
                        </div>
                      </>
                    );
                  } else {
                    return (
                      <div className="text-center p-6 space-y-2 text-slate-600">
                        <ImageIcon className="h-8 w-8 mx-auto animate-bounce" />
                        <p className="text-xs uppercase font-bold tracking-wider">Select a featured cover image</p>
                      </div>
                    );
                  }
                })()}
              </div>

              {/* Excerpt Preview Box */}
              {excerpt && (
                <div className="border-l-4 border-primary pl-4 py-1 italic text-slate-400 text-sm leading-relaxed bg-slate-900/50 pr-4 rounded-r-xl">
                  {excerpt}
                </div>
              )}

              {/* Body Content Preview */}
              <div className="prose prose-sm dark:prose-invert max-w-none text-slate-300 text-sm leading-relaxed space-y-4">
                {content ? (
                  content.split('\n\n').map((para, idx) => {
                    const trimmed = para.trim();
                    if (!trimmed) return null;

                    // Markdown-style image tags: ![description](url)
                    const imageMatch = trimmed.match(/^!\[(.*?)\]\((.*?)\)$/);
                    if (imageMatch) {
                      const [, description, imageUrl] = imageMatch;
                      return (
                        <div key={idx} className="my-6 relative aspect-video w-full rounded-xl overflow-hidden shadow-md">
                          <Image
                            src={imageUrl}
                            alt={description}
                            fill
                            className="object-cover"
                            unoptimized
                          />
                          <div className="absolute bottom-2 left-2 right-2 bg-black/60 p-2 rounded text-[10px] text-white font-medium">
                            {description}
                          </div>
                        </div>
                      );
                    }

                    // Process bold text: **text**
                    const parts = trimmed.split(/(\*\*.*?\*\*)/g);
                    const processed = parts.map((part, i) => {
                      if (part.startsWith('**') && part.endsWith('**')) {
                        return <strong key={i} className="text-white font-black uppercase tracking-tight">{part.slice(2, -2)}</strong>;
                      }
                      return part;
                    });

                    return (
                      <p key={idx} className="mb-4">
                        {processed}
                      </p>
                    );
                  })
                ) : (
                  <div className="text-slate-600 italic py-10 text-center text-xs">
                    Start typing in the text area to see how your article layout matches the public page...
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
