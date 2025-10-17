import BlogLandingWrapper from './BlogLandingWrapper';

// Allow static generation for better performance

// Base API domain (env-driven with sensible default)
// Try the test domain first for test builds
const cmsBaseDomain = process.env.NEXT_PUBLIC_CMS_BASE_DOMAIN || 'https://tyi-test.theyogainstitute.org/cms-api/v1';

// Add timeout and headers for faster API calls
const createFetchOptions = () => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 1000); // 1 second timeout for faster failure
  
  // Clean up timeout when request completes
  const originalSignal = controller.signal;
  const cleanup = () => clearTimeout(timeoutId);
  
  // Add event listener to clean up timeout
  originalSignal.addEventListener('abort', cleanup);
  
  return {
    next: { revalidate: 3600 }, // Cache for 1 hour (3600 seconds)
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
    signal: controller.signal
  };
};

// TypeScript Interfaces
interface Blog {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  createdAt: string;
  timeDuration?: string;
  meta?: string;
  categories?: Category[];
  subcategories?: Subcategory[];
  leafCategories?: LeafCategory[];
}

interface Category {
  _id: string;
  name: string;
  slug?: string;
  desc?: string;
  subcategories?: Subcategory[];
}

interface Subcategory {
  _id: string;
  name: string;
  desc?: string;
  leafCategories?: LeafCategory[];
}

interface LeafCategory {
  _id: string;
  name: string;
}

interface ApiResponse<T> {
  data: T;
  total?: number;
  count?: number;
  success?: boolean;
  message?: string;
}

// Server-side data fetching functions
async function fetchCategories(): Promise<Category[]> {
  try {
    // Use the primary domain first for faster SSR
    const url = `${cmsBaseDomain}/category`;
    const response = await fetch(url, createFetchOptions());
    
    if (response.ok) {
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const data = await response.json();
        
        const categories = data;
        
        const sortedCategories = categories.sort((a: Category, b: Category) => {
          if (a.name === 'Philosophy') return -1;
          if (b.name === 'Philosophy') return 1;
          if (a.name === 'Latest Researches') return 1;
          if (b.name === 'Latest Researches') return -1;
          return 0;
        });
        
        const philosophy = sortedCategories.find((cat: Category) => cat.name === 'Philosophy');
        const latestResearches = sortedCategories.find((cat: Category) => cat.name === 'Latest Researches');
        const otherCategories = sortedCategories.filter((cat: Category) => cat.name !== 'Philosophy' && cat.name !== 'Latest Researches').reverse();
        
        const finalCategories = [philosophy, ...otherCategories, latestResearches].filter(Boolean);
        return finalCategories;
      }
    }
    
    // Return empty array if API fails - client will handle fallback
    return [];
  } catch (error) {
    console.warn('Failed to fetch categories on server:', error);
    return [];
  }
}

async function fetchRecentBlogs(categoryId: string | null = null, page: number = 1, limit: number = 10): Promise<{ blogs: Blog[], total: number }> {
  try {
    const domains = [
      'https://tyi-test.theyogainstitute.org/cms-api/v1',
      'https://tyi-test.theyogainstitute.org',
      'https://cms-prod-be.theyogainstitute.org/v1'
    ];
    
    const endpoints = ['/post', '/posts', '/api/post'];
    
    for (const domain of domains) {
      for (const endpoint of endpoints) {
        try {
          let url = `${domain}${endpoint}?page=${page}&limit=${limit}&isRecommended=true`;
          if (categoryId && categoryId !== 'all') {
            url += `&category=${categoryId}`;
          }
          
          const response = await fetch(url, createFetchOptions());
          
          if (response.ok) {
            const contentType = response.headers.get('content-type');
            
            if (contentType && contentType.includes('application/json')) {
              try {
                const data = await response.json();
                
                const blogs = data.data || [];
                const total = data.count || data.total || data.totalCount || blogs.length;
                
                if (blogs.length > 0) {
                  return { blogs, total };
                }
              } catch (jsonError) {
                continue;
              }
            }
          }
        } catch (urlError) {
          continue;
        }
      }
    }
    
    return { blogs: [], total: 0 };
  } catch (error) {
    return { blogs: [], total: 0 };
  }
}

async function fetchFeaturedStories(): Promise<Blog[]> {
  try {
    const domains = [
      'https://tyi-test.theyogainstitute.org/cms-api/v1',
      'https://tyi-test.theyogainstitute.org',
      'https://cms-prod-be.theyogainstitute.org/v1'
    ];
    
    const endpoints = ['/post', '/posts', '/api/post'];
    
    for (const domain of domains) {
      for (const endpoint of endpoints) {
        try {
          const url = `${domain}${endpoint}?page=1&limit=5&feature=true&isRecommended=true`;
          const response = await fetch(url, createFetchOptions());
          
          if (response.ok) {
            const contentType = response.headers.get('content-type');
            
            if (contentType && contentType.includes('application/json')) {
              try {
                const data: ApiResponse<Blog[]> = await response.json();
                const blogs = data.data || [];
                
                if (blogs.length > 0) {
                  return blogs;
                }
              } catch (jsonError) {
                continue;
              }
            }
          }
        } catch (urlError) {
          continue;
        }
      }
    }
    
    return [];
  } catch (error) {
    return [];
  }
}

async function fetchPopularArticles(): Promise<Blog[]> {
  try {
    const domains = [
      'https://tyi-test.theyogainstitute.org/cms-api/v1',
      'https://tyi-test.theyogainstitute.org',
      'https://cms-prod-be.theyogainstitute.org/v1'
    ];
    
    const endpoints = ['/post', '/posts', '/api/post'];
    
    for (const domain of domains) {
      for (const endpoint of endpoints) {
        try {
          const url = `${domain}${endpoint}?page=1&limit=3&popular=true&isRecommended=true`;
          const response = await fetch(url, createFetchOptions());
          
          if (response.ok) {
            const contentType = response.headers.get('content-type');
            
            if (contentType && contentType.includes('application/json')) {
              try {
                const data: ApiResponse<Blog[]> = await response.json();
                const blogs = data.data || [];
                
                if (blogs.length > 0) {
                  return blogs;
                }
              } catch (jsonError) {
                continue;
              }
            }
          }
        } catch (urlError) {
          continue;
        }
      }
    }
    
    return [];
  } catch (error) {
    return [];
  }
}

async function fetchAllBlogs(): Promise<Blog[]> {
  try {
    const domains = [
      'https://tyi-test.theyogainstitute.org/cms-api/v1',
      'https://tyi-test.theyogainstitute.org',
      'https://cms-prod-be.theyogainstitute.org/v1'
    ];
    
    const endpoints = ['/post', '/posts', '/api/post'];
    
    for (const domain of domains) {
      for (const endpoint of endpoints) {
        try {
          const url = `${domain}${endpoint}?page=1&limit=10&isRecommended=true`;
          const response = await fetch(url, createFetchOptions());
          
          if (response.ok) {
            const contentType = response.headers.get('content-type');
            if (contentType && contentType.includes('application/json')) {
              const data: ApiResponse<Blog[]> = await response.json();
              return data.data || [];
            }
          }
        } catch (urlError) {
          continue;
        }
      }
    }
    
    return [];
  } catch (error) {
    return [];
  }
}

interface BlogsPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function BlogsPage({ searchParams }: BlogsPageProps) {
  // Await searchParams before accessing its properties
  const resolvedSearchParams = await searchParams;
  // Extract category ID from search params server-side
  const categoryId = typeof resolvedSearchParams.id === 'string' ? resolvedSearchParams.id : 'all';
  
  // Fetch all data in parallel with timeout
  let categories: Category[] = [];
  let recentBlogsData: { blogs: Blog[], total: number } = { blogs: [], total: 0 };
  let featuredStories: Blog[] = [];
  let popularArticles: Blog[] = [];
  let allBlogs: Blog[] = [];

  try {
    // Use Promise.allSettled to prevent one failure from blocking all data
    const results = await Promise.allSettled([
      fetchCategories(),
      fetchRecentBlogs(categoryId === 'all' ? null : categoryId, 1, 10),
      fetchFeaturedStories(),
      fetchPopularArticles(),
      fetchAllBlogs()
    ]);

    // Extract results, using fallback data if any request fails
    categories = results[0].status === 'fulfilled' ? results[0].value : [];
    recentBlogsData = results[1].status === 'fulfilled' ? results[1].value : { blogs: [], total: 0 };
    featuredStories = results[2].status === 'fulfilled' ? results[2].value : [];
    popularArticles = results[3].status === 'fulfilled' ? results[3].value : [];
    allBlogs = results[4].status === 'fulfilled' ? results[4].value : [];

  } catch (error) {
    console.warn('Some data fetching failed, using fallback data:', error);
    // Use empty arrays as fallback - client will handle data fetching
  }

  return (
    <main>
      <BlogLandingWrapper 
        categories={categories}
        recentBlogs={recentBlogsData.blogs}
        recentBlogsTotal={recentBlogsData.total}
        featuredStories={featuredStories}
        popularArticles={popularArticles}
        allBlogs={allBlogs}
        cmsBaseDomain={cmsBaseDomain}
        initialCategoryId={categoryId}
        searchParams={resolvedSearchParams}
      />
    </main>
  );
}
