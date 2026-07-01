import { blogPosts as initialBlogPosts, BlogPost } from './blog-data';

const LOCAL_STORAGE_KEY = 'sunbridge_blog_posts';

export function getStoredPosts(): BlogPost[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error('Error reading from localStorage', e);
    return [];
  }
}

export function saveStoredPosts(posts: BlogPost[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(posts));
    window.dispatchEvent(new CustomEvent('blog-posts-updated'));
  } catch (e) {
    console.error('Error saving to localStorage', e);
  }
}

export function getAllPosts(): BlogPost[] {
  const stored = getStoredPosts();
  // Filter out any stored posts that duplicate the slug of initial posts (to support editing them)
  const initialFiltered = initialBlogPosts.filter(
    (init) => !stored.some((st) => st.slug === init.slug)
  );
  const all = [...stored, ...initialFiltered];
  const deleted = getDeletedSlugs();
  return all.filter((post) => !deleted.includes(post.slug));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function createPost(post: BlogPost): boolean {
  const posts = getStoredPosts();
  const allPosts = getAllPosts();
  
  if (allPosts.some((p) => p.slug === post.slug)) {
    return false; // Slug must be unique
  }
  
  posts.push(post);
  saveStoredPosts(posts);
  return true;
}

export function updatePost(slug: string, updatedFields: Partial<BlogPost>): boolean {
  const stored = getStoredPosts();
  const index = stored.findIndex((p) => p.slug === slug);
  
  if (index !== -1) {
    // If it's already in localStorage, update it
    stored[index] = { ...stored[index], ...updatedFields } as BlogPost;
    saveStoredPosts(stored);
    return true;
  } else {
    // If it's a static post being edited for the first time, clone it into localStorage
    const staticPost = initialBlogPosts.find((p) => p.slug === slug);
    if (staticPost) {
      const cloned: BlogPost = { ...staticPost, ...updatedFields };
      stored.push(cloned);
      saveStoredPosts(stored);
      return true;
    }
  }
  return false;
}

export function deletePost(slug: string): boolean {
  // If it was marked as deleted, make sure we remove it from CAC if we undelete or change it
  // Check if it's a stored post
  const stored = getStoredPosts();
  const storedIndex = stored.findIndex((p) => p.slug === slug);
  
  if (storedIndex !== -1) {
    stored.splice(storedIndex, 1);
    saveStoredPosts(stored);
    return true;
  } else {
    // If it's a static post, we can store its deletion state
    const deletedSlugs = getDeletedSlugs();
    if (!deletedSlugs.includes(slug)) {
      deletedSlugs.push(slug);
      saveDeletedSlugs(deletedSlugs);
      return true;
    }
  }
  return false;
}

const DELETED_SLUGS_KEY = 'sunbridge_deleted_blog_slugs';

export function getDeletedSlugs(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const deleted = localStorage.getItem(DELETED_SLUGS_KEY);
    return deleted ? JSON.parse(deleted) : [];
  } catch (e) {
    console.error('Error reading deleted slugs', e);
    return [];
  }
}

export function saveDeletedSlugs(slugs: string[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(DELETED_SLUGS_KEY, JSON.stringify(slugs));
    window.dispatchEvent(new CustomEvent('blog-posts-updated'));
  } catch (e) {
    console.error('Error saving deleted slugs', e);
  }
}
