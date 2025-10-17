'use client'

// app/blogs/BlogLanding.tsx
// app/blogs/BlogLanding.jsx

import React, { useEffect, useState, useRef, useMemo, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import Pagination from 'react-js-pagination'
import './style.scss'
import './BlogLanding.scss'
import './LatestResearches.scss'

// cmsBaseDomain is now passed as a prop from the server component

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

interface PaginationState {
  page: number;
  limit: number;
  total?: number;
}

interface BlogState {
  blogs: Blog[];
  count: number;
  blog: Blog | null;
}

interface RootState {
  blogs: BlogState;
}

interface InnerNavProps {
  title: string;
  color: string;
  menuColor: string;
  menuItems: MenuItem[];
}

interface MenuItem {
  name: string;
  url: string;
  innerTitle: string;
  title: string;
}

interface ApiResponse<T> {
  data: T;
  total?: number;
  count?: number;
  success?: boolean;
  message?: string;
}

interface DropdownAlignRight {
  [key: string]: boolean;
}

interface MobileMenuView {
  categories: 'categories';
  subcategories: 'subcategories';
  leafcategories: 'leafcategories';
  blogs: 'blogs';
  'search-results': 'search-results';
  'no-results': 'no-results';
}

type MobileMenuViewType = keyof MobileMenuView;

// Props interface for the component
interface BlogLandingProps {
  categories: Category[];
  recentBlogs: Blog[];
  recentBlogsTotal: number;
  featuredStories: Blog[];
  popularArticles: Blog[];
  allBlogs: Blog[];
  cmsBaseDomain: string;
  searchParams?: URLSearchParams | null;
  initialCategoryId?: string;
}

const BlogPageNew: React.FC<BlogLandingProps> = ({
  categories: initialCategories,
  recentBlogs: initialRecentBlogs,
  recentBlogsTotal: initialRecentBlogsTotal,
  featuredStories: initialFeaturedStories,
  popularArticles: initialPopularArticles,
  allBlogs: initialAllBlogs,
  cmsBaseDomain,
  searchParams: initialSearchParams,
  initialCategoryId = 'all'
}) => {
  const [pagination, setPagination] = useState<PaginationState>({ page: 1, limit: 10 }); // page 1 = 10 items
  // Mock data for now - replace with actual Redux state when available
  const blogs: Blog[] = [];
  const blog: Blog | null = null;
  const router = useRouter();
  // Use searchParams from props (server-rendered)
  // const dispatch = useDispatch();

  // Category state - initialize with server-side category
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategoryId);
  const [contentType, setContentType] = useState<string>('regular');
  const [selectedCategoryData, setSelectedCategoryData] = useState<Category | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);
  const [selectedSubcategoryData, setSelectedSubcategoryData] = useState<Subcategory | null>(null);
  const [selectedLeafCategory, setSelectedLeafCategory] = useState<string | null>(null);
  const [selectedLeafCategoryData, setSelectedLeafCategoryData] = useState<LeafCategory | null>(null);

  // Separate state for Recent Articles section to avoid interference with Top Bar
  const [recentArticlesCategory, setRecentArticlesCategory] = useState<string>('all');

  // Function to handle category selection in Recent Articles section (no layout change)
  const handleRecentArticlesCategorySelect = (categoryId: string) => {
    // Update only the Recent Articles state - don't affect Top Bar navigation
    setRecentArticlesCategory(categoryId);

    // Reset pagination to page 1
    setRecentBlogsPage(1);

    // Keep the regular layout and just update the blogs
    setContentType('regular');

    // Immediately call API based on selection
    if (categoryId === 'all') {
      fetchRecentBlogs(null, 1, 10);
    } else {
      fetchRecentBlogs(categoryId, 1, 10);
    }
  };

  // Function to handle top navigation category clicks (changes layout to category-specific)
  const handleTopNavCategorySelect = (categoryId: string) => {
    // Update state
    setSelectedCategory(categoryId);

    // Reset pagination to page 1
    setRecentBlogsPage(1);

    // Change to category-specific layout
    setContentType('category-specific');
    setSelectedCategoryData(categoriesData.find(cat => cat._id === categoryId) || null);

    // Push to URL params
    const params = new URLSearchParams();
    params.set('category', categoryId);
    router.push(`/blogs?${params.toString()}`);

    // Call API to fetch category blogs
    fetchCategoryBlogs(categoryId, 1, 10);
  };

  // Function to handle dropdown category/subcategory/leaf selection (changes layout)
  const handleDropdownCategorySelect = (categoryId: string, subcategoryId?: string, leafCategoryId?: string) => {
    // Update state
    setSelectedCategory(categoryId);
    setSelectedSubcategory(subcategoryId || null);
    setSelectedLeafCategory(leafCategoryId || null);

    // Reset pagination to page 1
    setRecentBlogsPage(1);

    // Push to URL params
    const params = new URLSearchParams();
    params.set('category', categoryId);
    if (subcategoryId) {
      params.set('subcategory', subcategoryId);
    }
    if (leafCategoryId) {
      params.set('leaf', leafCategoryId);
    }
    router.push(`/blogs?${params.toString()}`);

    // Set content type and call API based on selection
    if (leafCategoryId && subcategoryId) {
      setContentType('category-specific');
      setSelectedCategoryData(categoriesData.find(cat => cat._id === categoryId) || null);
      setSelectedSubcategoryData(
        categoriesData
          .find(cat => cat._id === categoryId)
          ?.subcategories?.find(sub => sub._id === subcategoryId) || null
      );
      setSelectedLeafCategoryData(
        categoriesData
          .find(cat => cat._id === categoryId)
          ?.subcategories?.find(sub => sub._id === subcategoryId)
          ?.leafCategories?.find(leaf => leaf._id === leafCategoryId) || null
      );
      fetchLeafCategoryBlogs(categoryId, subcategoryId, leafCategoryId);
    } else if (subcategoryId) {
      setContentType('category-specific');
      setSelectedCategoryData(categoriesData.find(cat => cat._id === categoryId) || null);
      setSelectedSubcategoryData(
        categoriesData
          .find(cat => cat._id === categoryId)
          ?.subcategories?.find(sub => sub._id === subcategoryId) || null
      );
      fetchSubcategoryBlogs(categoryId, subcategoryId, 1, 10);
    } else {
      setContentType('category-specific');
      setSelectedCategoryData(categoriesData.find(cat => cat._id === categoryId) || null);
      fetchCategoryBlogs(categoryId, 1, 10);
    }
  };


  // Ensure total is set correctly on mount
  useEffect(() => {
    if (initialRecentBlogsTotal === 0 && initialRecentBlogs.length > 0) {
      setRecentBlogsTotal(initialRecentBlogs.length);
    }
  }, [initialRecentBlogsTotal, initialRecentBlogs.length]);


  // New state for categories from API
  const [categoriesData, setCategoriesData] = useState<Category[]>(initialCategories);
  const [categoriesLoading, setCategoriesLoading] = useState<boolean>(false);

  // Dynamic blog fetching state
  const [categoryBlogs, setCategoryBlogs] = useState<Blog[]>([]);
  const [categoryBlogsLoading, setCategoryBlogsLoading] = useState<boolean>(false);
  const [categoryBlogsPagination, setCategoryBlogsPagination] = useState<PaginationState>({ page: 1, limit: 10, total: undefined }); // page 1 = 10 items

  // Header menu state
  const [openMenuCatId, setOpenMenuCatId] = useState<string | null>(null);
  const [activeMenuSub, setActiveMenuSub] = useState<string | null>(null);
  const [activeMenuLeaf, setActiveMenuLeaf] = useState<string | null>(null);
  const [dropdownAlignRight, setDropdownAlignRight] = useState<DropdownAlignRight>({});

  // Mobile menu state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [mobileMenuView, setMobileMenuView] = useState<MobileMenuViewType>('categories');
  const [selectedMobileCategory, setSelectedMobileCategory] = useState<Category | null>(null);
  const [selectedMobileSubcategory, setSelectedMobileSubcategory] = useState<Subcategory | null>(null);

  const menuBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dropdownRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState<boolean>(false);
  const [canScrollRight, setCanScrollRight] = useState<boolean>(false);
  const [leafCategoryBlogs, setLeafCategoryBlogs] = useState<Blog[]>([]);
  const [leafCategoryBlogsLoading, setLeafCategoryBlogsLoading] = useState<boolean>(false);

  // Add state for recent articles blogs and loading
  const [recentBlogs, setRecentBlogs] = useState<Blog[]>(initialRecentBlogs);
  const [recentBlogsLoading, setRecentBlogsLoading] = useState<boolean>(false);
  const [recentBlogsTotal, setRecentBlogsTotal] = useState<number>(initialRecentBlogsTotal || initialRecentBlogs.length);
  const [recentBlogsPage, setRecentBlogsPage] = useState<number>(1);

  // Initial data logging removed for performance

  // In-memory cache for API calls (1 hour expiration)
  const cache = useRef<Record<string, { data: any; timestamp: number }>>({});

  const getCachedData = (cacheKey: string) => {
    if (typeof window === 'undefined') return null; // Skip caching on server
    const now = typeof window !== 'undefined' ? Date.now() : 0;
    const cached = cache.current[cacheKey];
    if (cached && now - cached.timestamp < 3600 * 1000) { // 1 hour
      return cached.data;
    }
    return null;
  };

  const setCachedData = (cacheKey: string, data: any) => {
    if (typeof window === 'undefined') return; // Skip caching on server
    cache.current[cacheKey] = {
      data,
      timestamp: typeof window !== 'undefined' ? Date.now() : 0
    };
  };

  // Search params are now passed as props from the wrapper component


  // Auto-fetch all blogs when component mounts (like in React version)
  // Only fetch if we don't have initial data from server
  useEffect(() => {
    if (initialRecentBlogs.length === 0) {
      fetchRecentBlogs(null, 1, 10);
    }
  }, [initialRecentBlogs.length]); // Run only once on mount

  // Auto-fetch blogs when contentType changes to 'regular' and selectedCategory is 'all'
  useEffect(() => {
    if (contentType === 'regular' && selectedCategory === 'all' && recentBlogs.length === 0) {
      fetchRecentBlogs(null, 1, 10);
    }
  }, [contentType, selectedCategory, recentBlogs.length]);

  // CSS is now loaded inline in layout.tsx for better performance

  // Add state for featured stories
  const [featuredStories, setFeaturedStories] = useState<Blog[]>(initialFeaturedStories);
  const [featuredStoriesLoading, setFeaturedStoriesLoading] = useState<boolean>(false);

  // Add state for popular articles
  const [popularArticles, setPopularArticles] = useState<Blog[]>(initialPopularArticles);
  const [popularArticlesLoading, setPopularArticlesLoading] = useState<boolean>(false);

  // Add state for latest researches pagination
  const [latestResearchesBlogs, setLatestResearchesBlogs] = useState<Blog[]>([]);
  const [latestResearchesTotal, setLatestResearchesTotal] = useState<number>(0);
  const [latestResearchesPage, setLatestResearchesPage] = useState<number>(1);
  const [latestResearchesLoading, setLatestResearchesLoading] = useState<boolean>(false);

  // State for mobile menu
  const [selectedMobileLeafCategory, setSelectedMobileLeafCategory] = useState<LeafCategory | null>(null);
  const [mobileBlogs, setMobileBlogs] = useState<Blog[]>([]);
  const [mobileBlogsLoading, setMobileBlogsLoading] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);

  // State for frontend search results
  const [searchResults, setSearchResults] = useState<Category[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);

  const blogGridRef = useRef<HTMLDivElement>(null);


  // Add useEffect to handle clicking outside dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      // Check if click is outside any dropdown
      const isOutsideAllDropdowns = !Object.values(dropdownRefs.current).some(ref =>
        ref && ref.contains(event.target as Node)
      );

      // Check if click is outside any menu button
      const isOutsideAllButtons = !menuBtnRefs.current.some(ref =>
        ref && ref.contains(event.target as Node)
      );

      if (isOutsideAllDropdowns && isOutsideAllButtons && openMenuCatId) {
        setOpenMenuCatId(null);
        setActiveMenuSub(null);
        setActiveMenuLeaf(null);
      }
    };

    // Add event listener
    document.addEventListener('mousedown', handleClickOutside);

    // Cleanup
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openMenuCatId]);

  const validateEmail = (email: string): boolean => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  // Initialize selected category from URL parameters and handle data fetching
  useEffect(() => {
    // Use client-side URL params for page reloads
    if (typeof window === 'undefined') return;

    // Get URL parameters from current URL
    const urlParams = new URLSearchParams(window.location.search);
    const categoryId = urlParams.get('category') || initialCategoryId;
    const subId = urlParams.get('subcategory');
    const leafId = urlParams.get('leaf');

    console.log('URL params on load:', { categoryId, subId, leafId });

    // Update selected category immediately
    if (categoryId && categoryId !== selectedCategory) {
      setSelectedCategory(categoryId);
    }

    // Handle data fetching based on URL parameters
    if (categoryId && categoryId !== 'all') {
      console.log('Loading category data for:', categoryId);
      
      if (leafId && subId) {
        console.log('Loading leaf category:', leafId);
        setContentType('category-specific');
        setSelectedCategoryData(categoriesData.find(cat => cat._id === categoryId) || null);
        setSelectedSubcategoryData(
          categoriesData
            .find(cat => cat._id === categoryId)
            ?.subcategories?.find(sub => sub._id === subId) || null
        );
        setSelectedLeafCategoryData(
          categoriesData
            .find(cat => cat._id === categoryId)
            ?.subcategories?.find(sub => sub._id === subId)
            ?.leafCategories?.find(leaf => leaf._id === leafId) || null
        );
        fetchLeafCategoryBlogs(categoryId, subId, leafId);
      } else if (subId) {
        console.log('Loading subcategory:', subId);
        setContentType('category-specific');
        setSelectedCategoryData(categoriesData.find(cat => cat._id === categoryId) || null);
        setSelectedSubcategoryData(
          categoriesData
            .find(cat => cat._id === categoryId)
            ?.subcategories?.find(sub => sub._id === subId) || null
        );
        fetchSubcategoryBlogs(categoryId, subId, 1, 10);
      } else {
        console.log('Loading category:', categoryId);
        setContentType('category-specific');
        setSelectedCategoryData(categoriesData.find(cat => cat._id === categoryId) || null);
        setSelectedSubcategoryData(null);
        setSelectedLeafCategoryData(null);
        fetchCategoryBlogs(categoryId, 1, 10);
      }
    } else if (categoryId === 'all') {
        setContentType('regular');
        // For "All" category, only fetch if we don't have initial data
        if (initialRecentBlogs.length === 0) {
          fetchRecentBlogs(null, 1, 10);
        }
      }
  }, [categoriesData, initialCategoryId, selectedCategory, initialRecentBlogs.length]);

  const handleSubmitSubscribe = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    // Validate email exists
    if (!email.trim()) {
      setError('Please enter your email');
      return;
    }

    // Validate email format
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        'https://tyi-test.theyogainstitute.org/auth-api/v2/ali/newslettermail',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email: email.toLowerCase() }) // Convert to lowercase before sending
        }
      );

      const data = await response.json();

      if (data.success) {
        setSuccess(true);
        setEmail(''); // Clear input on success
      } else {
        setError(data.message || 'Subscription failed. Please try again.');
      }
    } catch (err: any) {
      setError('An error occurred. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Function to fetch blogs for mobile subcategory
  const fetchMobileSubcategoryBlogs2 = async (categoryId: string, subCategoryId: string): Promise<void> => {
    setMobileBlogsLoading(true);
    try {
      const response = await fetch(
        `${cmsBaseDomain}/post?page=1&limit=10&category=${categoryId}&subCategory=${subCategoryId}&isRecommended=true`
      );
      const data: ApiResponse<Blog[]> = await response.json();
      setMobileBlogs(data.data || []);
    } catch (error) {
      console.error('Error fetching mobile subcategory blogs:', error);
      setMobileBlogs([]);
    } finally {
      setMobileBlogsLoading(false);
    }
  };

  // Function to fetch blogs for mobile leaf category
  const fetchMobileLeafCategoryBlogs2 = async (categoryId: string, subCategoryId: string, leafCategoryId: string): Promise<void> => {
    setMobileBlogsLoading(true);
    try {
      const response = await fetch(
        `${cmsBaseDomain}/post?page=1&limit=10&category=${categoryId}&subCategory=${subCategoryId}&leafCategory=${leafCategoryId}&isRecommended=true`
      );
      const data: ApiResponse<Blog[]> = await response.json();
      setMobileBlogs(data.data || []);
    } catch (error) {
      console.error('Error fetching mobile leaf category blogs:', error);
      setMobileBlogs([]);
    } finally {
      setMobileBlogsLoading(false);
    }
  };

  // Function to handle search
  const handleMobileSearch2 = async (query: string): Promise<void> => {
    setSearchQuery(query);
    if (query.length > 2) {
      setMobileBlogsLoading(true);
      try {
        const response = await fetch(
          `${cmsBaseDomain}/post/search?query=${query}&isRecommended=true`
        );
        const data = await response.json();
        setMobileBlogs(data.data || []);
        setMobileMenuView('blogs');
      } catch (error) {
        console.error('Error searching blogs:', error);
        setMobileBlogs([]);
      } finally {
        setMobileBlogsLoading(false);
      }
    }
  };

  // Extract unique categories, subcategories, and leafcategories from API data
  const menuData = useMemo(() => {
    if (categoriesLoading || !categoriesData.length) {
      return [];
    }

    return categoriesData.map(cat => {
      const validSubcategories = (cat.subcategories || []).filter(sub => {
        return sub && sub.name; // Only check if subcategory has a name
      });

      return {
        ...cat,
        subcategories: validSubcategories
      };
    });
  }, [categoriesData, categoriesLoading]);

  // Helper function to check if a category should have dropdown functionality
  const hasValidSubcategories = (category: Category): boolean => {
    if (!category.subcategories || category.subcategories.length === 0) {
      return false;
    }

    // Check if there's at least one subcategory with a name
    return category.subcategories.some(sub => sub && sub.name);
  };

  // Function to fetch blogs for "Latest Researches" with pagination
  const fetchLatestResearches = async (page: number = 1, limit: number = 10, categoryId: string | null = null): Promise<void> => {
    setLatestResearchesLoading(true);
    try {
      // Use the passed categoryId or fall back to selectedCategoryData
      const categoryToUse = categoryId || selectedCategoryData?._id || '';

      const domains = [
        'https://tyi-test.theyogainstitute.org/cms-api/v1',
        'https://tyi-test.theyogainstitute.org',
        'https://cms-prod-be.theyogainstitute.org/v1'
      ];

      const endpoints = ['/post', '/posts', '/api/post'];

      for (const domain of domains) {
        for (const endpoint of endpoints) {
          try {
            const url = `${domain}${endpoint}?page=${page}&limit=${limit}&category=${categoryToUse}&isRecommended=true`;
            console.log('Fetching latest researches from:', url);
            const response = await fetch(url, {
              cache: 'no-store',
              headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
              },
            });
            console.log('Latest researches response status:', response.status);

            if (response.ok) {
              const contentType = response.headers.get('content-type');
              if (contentType && contentType.includes('application/json')) {
                const data: ApiResponse<Blog[]> = await response.json();
                console.log('Latest researches data from', url, ':', data);

                setLatestResearchesBlogs(data.data || []);
                setLatestResearchesTotal(data.total || 0);
                return; // Success, exit the function
              }
            }
          } catch (urlError) {
            continue;
          }
        }
      }

      // If all URLs failed
      console.error('All latest researches URLs failed');
      setLatestResearchesBlogs([]);
      setLatestResearchesTotal(0);
    } catch (error) {
      console.error('Error fetching latest researches:', error);
      setLatestResearchesBlogs([]);
      setLatestResearchesTotal(0);
    } finally {
      setLatestResearchesLoading(false);
    }
  };

  // Function to fetch blogs for a specific category
  const fetchCategoryBlogs = async (categoryId: string, page: number = 1, limit: number = 10): Promise<void> => {
    // Create cache key
    const cacheKey = `category_blogs_${categoryId}_${page}_${limit}`;

    // Check cache first
    const cachedData = getCachedData(cacheKey);
    if (cachedData) {
      console.log('Using cached data for:', cacheKey);
      setCategoryBlogsLoading(false); // Set loading to false immediately
      setCategoryBlogs(cachedData.blogs);
      setCategoryBlogsPagination(prev => ({ ...prev, total: cachedData.total }));
      return;
    }

    setCategoryBlogsLoading(true);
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
            const url = `${domain}${endpoint}?page=${page}&limit=${limit}&category=${categoryId}&isRecommended=true`;
            console.log('Fetching category blogs from:', url);
            const response = await fetch(url, {
              cache: 'no-store',
              headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
              },
            });
            console.log('Category blogs response status:', response.status);

            if (response.ok) {
              const contentType = response.headers.get('content-type');
              if (contentType && contentType.includes('application/json')) {
                const data: ApiResponse<Blog[]> = await response.json();
                console.log('Category blogs data from', url, ':', data);

                const blogs = data.data || [];
                const total = data.total || 0;

                // Cache the data
                setCachedData(cacheKey, { blogs, total });

                setCategoryBlogs(blogs);
                setCategoryBlogsPagination({
                  page,
                  limit,
                  total
                });
                return; // Success, exit the function
              }
            }
          } catch (urlError) {
            continue;
          }
        }
      }

      // If all URLs failed
      console.error('All category blogs URLs failed');
      setCategoryBlogs([]);
      setCategoryBlogsPagination({
        page,
        limit,
        total: undefined,
      });
    } catch (error) {
      console.error('Error fetching category blogs:', error);
      setCategoryBlogs([]);
      setCategoryBlogsPagination({
        page,
        limit,
        total: undefined,
      });
    } finally {
      setCategoryBlogsLoading(false);
    }
  };

  // Function to handle category selection for non-dropdown categories
  const handleCategorySelection = (category: Category): void => {
    setContentType('category-specific');
    setSelectedCategoryData(category);
    setSelectedCategory(category._id);
    fetchCategoryBlogs(category._id, 1);
  };

  // Handle pagination for category-specific blogs
  const handleCategoryPageChange = (pageNumber: number): void => {
    if (selectedCategoryData) {
      fetchCategoryBlogs(selectedCategoryData._id, pageNumber, 10);
    }
  };

  // Fetch blogs for selected category (Recent Articles section)
  const fetchRecentBlogs = async (categoryId: string | null = null, page: number = 1, limit: number = 10): Promise<void> => {
    // Create cache key
    const cacheKey = `recent_blogs_${categoryId || 'all'}_${page}_${limit}`;

    // Check cache first
    const cachedData = getCachedData(cacheKey);
    if (cachedData) {
      setRecentBlogsLoading(false); // Set loading to false immediately
      setRecentBlogs(cachedData.blogs);
      setRecentBlogsTotal(cachedData.total);
      return;
    }

    setRecentBlogsLoading(true);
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

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 3000); // 3 second timeout

            const response = await fetch(url, {
              cache: 'no-store',
              headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
              },
              signal: controller.signal
            });

            clearTimeout(timeoutId);

            if (response.ok) {
              const contentType = response.headers.get('content-type');

              if (contentType && contentType.includes('application/json')) {
                try {
                  const data = await response.json();

                  const blogs = data.data || [];
                  const total = data.count || data.total || blogs.length;

                  if (blogs.length > 0) {
                    // Cache the data
                    setCachedData(cacheKey, { blogs, total });

                    setRecentBlogs(blogs);
                    setRecentBlogsTotal(total);
                    return; // Success, exit the function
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

      // If all URLs failed
      console.error('All recent blogs URLs failed');
      setRecentBlogs([]);
      setRecentBlogsTotal(0);
    } catch (error) {
      console.error('Error fetching recent blogs:', error);
      setRecentBlogs([]);
      setRecentBlogsTotal(0);
    } finally {
      setRecentBlogsLoading(false);
    }
  };

  // Fetch featured stories from API
  const fetchFeaturedStories = async (): Promise<void> => {
    setFeaturedStoriesLoading(true);
    try {
      const url = `${cmsBaseDomain}/post?page=1&limit=5&feature=true&isRecommended=true`;
      console.log('Fetching featured stories from:', url);
      const response = await fetch(url);
      console.log('Featured stories response status:', response.status);
      const data: ApiResponse<Blog[]> = await response.json();
      console.log('Featured stories data:', data);
      setFeaturedStories(data.data || []);
    } catch (error) {
      console.error('Error fetching featured stories:', error);
      setFeaturedStories([]);
    } finally {
      setFeaturedStoriesLoading(false);
    }
  };

  // Fetch popular blogs from API
  const fetchPopularArticles = async (): Promise<void> => {
    setPopularArticlesLoading(true);
    try {
      const url = `${cmsBaseDomain}/post?page=1&limit=3&popular=true&isRecommended=true`;
      console.log('Fetching popular articles from:', url);
      const response = await fetch(url);
      console.log('Popular articles response status:', response.status);
      const data: ApiResponse<Blog[]> = await response.json();
      console.log('Popular articles data:', data);
      setPopularArticles(data.data || []);
    } catch (error) {
      console.error('Error fetching popular articles:', error);
      setPopularArticles([]);
    } finally {
      setPopularArticlesLoading(false);
    }
  };

  const truncateText = useCallback((text: string, maxLength: number): string => {
    return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
  }, []);

  // Handle pagination for recent blogs and reset page when category changes
  useEffect(() => {
    if (selectedCategory !== 'all') {
      setRecentBlogsPage(1); // Reset to page 1 when category changes
    }

    if (recentBlogsPage > 1) {
      fetchRecentBlogs(selectedCategory, recentBlogsPage, 10);
    }
  }, [recentBlogsPage, selectedCategory]);

  // Handle pagination for Latest Researches
  useEffect(() => {
    if (latestResearchesPage > 1 && contentType === 'latest-researches') {
      fetchLatestResearches(latestResearchesPage, 10, selectedCategoryData?._id);
    }
  }, [latestResearchesPage, contentType, selectedCategoryData]);

  // Handle pagination for category-specific blogs
  useEffect(() => {
    if (categoryBlogsPagination.page > 1 && contentType === 'category-specific' && selectedCategoryData) {
      fetchCategoryBlogs(selectedCategoryData._id, categoryBlogsPagination.page, 10);
    }
  }, [categoryBlogsPagination.page, contentType, selectedCategoryData]);

  // Featured stories and popular articles are now provided as props
  // useEffect(() => {
  //   fetchFeaturedStories();
  // }, []);

  // useEffect(() => {
  //   fetchPopularArticles();
  // }, []);

  useEffect(() => {
    const checkScroll = () => {
      if (!scrollRef.current) return;

      if (scrollRef.current.scrollWidth <= scrollRef.current.offsetWidth) {
        setCanScrollLeft(false);
        setCanScrollRight(false);
        return;
      }

      setCanScrollLeft(scrollRef.current.scrollLeft > 0);
      const maxScrollLeft = scrollRef.current.scrollWidth - scrollRef.current.offsetWidth;
      setCanScrollRight(scrollRef.current.scrollLeft < maxScrollLeft - 1); // add a small margin
    };


    checkScroll();
    scrollRef.current?.addEventListener('scroll', checkScroll);
    window.addEventListener('resize', checkScroll);
    return () => {
      scrollRef.current?.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [menuData]);

  const scrollByOne = (dir: 'left' | 'right'): void => {
    if (!scrollRef.current) return;

    // Get all the visible category buttons
    const btns = scrollRef.current.querySelectorAll('.blog-header-menu-btn');
    if (!btns.length) return;

    // Calculate the width of a single category button (+gap if needed)
    const itemWidth = (btns[0] as HTMLElement)?.offsetWidth || 0;
    const gapWidth = 17; // If you have gap between buttons, set here. If using grid/flex gap, adjust as needed.

    // Scroll one item at a time (+gap so alignment stays perfect)
    const scrollAmount = itemWidth + gapWidth;

    if (dir === 'right') {
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    } else {
      scrollRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
  };


  const fetchCategories = async (): Promise<void> => {
    try {
      setCategoriesLoading(true);
      const url = `${cmsBaseDomain}/category?_t=${typeof window !== 'undefined' ? Date.now() : 'server'}`;
      console.log('Fetching categories from:', url);
      const response = await fetch(url);
      console.log('Categories response status:', response.status);
      const data = await response.json();
      console.log('Categories data:', data);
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
      setCategoriesData(finalCategories);
    } catch (error) {
      console.error('Error fetching categories:', error);
      setCategoriesData([]);
    } finally {
      setCategoriesLoading(false);
    }
  };

  const uniqueCategories = React.useMemo(() => {
    const map = new Map();
    (blogs || []).forEach((blog: Blog) => {
      (blog.categories || []).forEach((cat: Category) => {
        if (cat && cat._id && !map.has(cat._id)) {
          map.set(cat._id, cat);
        }
      });
    });
    return Array.from(map.values());
  }, [blogs]);

  const getBlogsForLeaf = (leafId: string, categoryId: string, subcategoryId: string): Blog[] =>
    (blogs || []).filter((blog: Blog) => {
      const hasCategory = (blog.categories || []).some((cat: Category) => cat._id === categoryId);
      const hasSubcategory = (blog.subcategories || []).some((sub: Subcategory) => sub._id === subcategoryId);
      const hasLeafCategory = (blog.leafCategories || []).some((leaf: LeafCategory) => leaf._id === leafId);
      return hasCategory && hasSubcategory && hasLeafCategory;
    });

  // useEffect(() => {
  //   dispatch(fetchBlogsData(pagination));
  // }, [dispatch, pagination]);

  // Categories are now provided as props
  // useEffect(() => {
  //   fetchCategories();
  // }, []);

  // This useEffect was causing interference with category-specific pages
  // Removed to prevent conflicts between Top Bar navigation and Recent Articles section
  // useEffect(() => {
  //   // Only fetch if category was changed by user interaction, not on initial load
  //   if (selectedCategory && selectedCategory !== 'all') {
  //   fetchRecentBlogs(selectedCategory, 1, 10);
  //   }
  // }, [selectedCategory]);

  // const featuredStories = blogs?.slice(0, 5) || [];
  // const popularArticles = blogs?.slice(5, 8) || [];

  const filteredBlogs = selectedCategory === 'all'
    ? blogs
    : blogs.filter(blog =>
      (blog.categories || []).some(cat => cat._id === selectedCategory)
    );
  const paginatedBlogs = filteredBlogs.slice((pagination.page - 1) * pagination.limit, pagination.page * pagination.limit);

  const innerNavProps = {
    title: 'blogs',
    color: 'orange',
    menuColor: 'orange',
    menuItems: menuData.map(cat => ({
      name: cat.name,
      url: cat.name === "Latest Researches" ? "/blogs/latest-researches" : `/blogs/category/${cat.slug || cat._id}`,
      innerTitle: cat.name.toLowerCase(),
      title: cat.name
    }))
  };

  const handlePageChange = (pageNumber: number): void => {
    // Calculate progressive limit: page 1 = 10, page 2 = 20, page 3 = 30, etc.
    const progressiveLimit = pageNumber * 10;
    setPagination({ ...pagination, page: pageNumber, limit: progressiveLimit });
  };

  const formatDate = useCallback((dateString: string): string => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      // Use consistent timezone to avoid hydration mismatch
      const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC' // Use UTC to ensure consistent formatting
      };
      return date.toLocaleDateString('en-US', options);
    } catch (error) {
      return '';
    }
  }, []);

  const fetchLeafCategoryBlogs = async (categoryId: string, subCategoryId: string, leafCategoryId: string): Promise<void> => {
    // Create cache key
    const cacheKey = `leaf_category_blogs_${categoryId}_${subCategoryId}_${leafCategoryId}`;

    // Check cache first
    const cachedData = getCachedData(cacheKey);
    if (cachedData) {
      console.log('Using cached data for:', cacheKey);
      setLeafCategoryBlogsLoading(false); // Set loading to false immediately
      setLeafCategoryBlogs(cachedData.blogs);
      return;
    }

    setLeafCategoryBlogsLoading(true);
    try {
      const domains = [
        'https://tyi-test.theyogainstitute.org/cms-api/v1',
        'https://tyi-test.theyogainstitute.org',
        'https://cms-prod-be.theyogainstitute.org/v1'
      ];

      const endpoints = ['/post', '/posts', '/api/post'];

      let blogsFound = false;
      let blogData: Blog[] = [];

      for (const domain of domains) {
        for (const endpoint of endpoints) {
          try {
            const url = `${domain}${endpoint}?page=1&limit=10&category=${categoryId}&subCategory=${subCategoryId}&leafCategory=${leafCategoryId}&isRecommended=true`;
            console.log('Fetching leaf category blogs from:', url);
            const response = await fetch(url, {
              cache: 'no-store',
              headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
              },
            });
            console.log('Leaf category blogs response status:', response.status);

            if (response.ok) {
              const contentType = response.headers.get('content-type');
              if (contentType && contentType.includes('application/json')) {
                const data: ApiResponse<Blog[]> = await response.json();
                console.log('Leaf category blogs data from', url, ':', data);

                blogData = data.data || [];
                blogsFound = true;
                break;
              }
            }
          } catch (urlError) {
            console.log('URL failed:', `${domain}${endpoint}`, urlError instanceof Error ? urlError.message : String(urlError));
            continue;
          }
        }
        if (blogsFound) break;
      }

      if (!blogsFound || !blogData || blogData.length === 0) {
        console.error('All leaf category blogs URLs failed or no data found');
        // No blogs — close dropdown and show category blogs below
        setOpenMenuCatId(null);
        setActiveMenuSub(null);
        setActiveMenuLeaf(null);
        setContentType('category-specific');

        // store selected category/subcategory for below page rendering
        setSelectedCategoryData(categoriesData.find(cat => cat._id === categoryId) || null);
        setSelectedSubcategoryData(
          categoriesData
            .find(cat => cat._id === categoryId)
            ?.subcategories?.find(sub => sub._id === subCategoryId) || null
        );

        // Fetch subcategory blogs for the main page
        fetchSubcategoryBlogs(categoryId, subCategoryId, 1, 10);
        return;
      }

      // Cache the data
      setCachedData(cacheKey, { blogs: blogData });

      setLeafCategoryBlogs(blogData);

      // Set the leaf category data for breadcrumb display
      setSelectedLeafCategoryData(
        categoriesData
          .find(cat => cat._id === categoryId)
          ?.subcategories?.find(sub => sub._id === subCategoryId)
          ?.leafCategories?.find(leaf => leaf._id === leafCategoryId) || null
      );
    } catch (error) {
      console.error('Error fetching leaf category blogs:', error);
      setLeafCategoryBlogs([]);
    } finally {
      setLeafCategoryBlogsLoading(false);
    }
  };


  // const handleDropdownOpen = (catId, btnRef) => {
  //   setOpenMenuCatId(openMenuCatId === catId ? null : catId);
  //   setActiveMenuSub(null);
  //   setActiveMenuLeaf(null);
  //   setTimeout(() => {
  //     if (btnRef.current) {
  //       const btnRect = btnRef.current.getBoundingClientRect();
  //       const dropdownWidth = 900;
  //       if (btnRect.left + dropdownWidth > window.innerWidth) {
  //         setDropdownAlignRight(prev => ({ ...prev, [catId]: true }));
  //       } else {
  //         setDropdownAlignRight(prev => ({ ...prev, [catId]: false }));
  //       }
  //     }
  //   }, 0);
  // };

  const handleDropdownOpen = (catId: string, btnRef: { current: HTMLButtonElement | null }): void => {
    // Close dropdown if clicking the same category
    if (openMenuCatId === catId) {
      setOpenMenuCatId(null);
      setActiveMenuSub(null);
      setActiveMenuLeaf(null);
      return;
    }

    // Open new dropdown
    setOpenMenuCatId(catId);
    setActiveMenuSub(null);
    setActiveMenuLeaf(null);

    // Calculate dropdown position
    setTimeout(() => {
      if (btnRef.current) {
        const btnRect = btnRef.current.getBoundingClientRect();
        const dropdownWidth = 900;
        setDropdownAlignRight(prev => ({
          ...prev,
          [catId]: btnRect.left + dropdownWidth > window.innerWidth
        }));
      }
    }, 0);
  };

  const handleMobileMenuOpen = (): void => {
    setIsMobileMenuOpen(true);
    setMobileMenuView('categories');
    setSelectedMobileCategory(null);
    setSelectedMobileSubcategory(null);
  };

  const handleMobileMenuClose = (): void => {
    setIsMobileMenuOpen(false);
    setMobileMenuView('categories');
    setSelectedMobileCategory(null);
    setSelectedMobileSubcategory(null);
  };

  const handleMobileCategoryClick = (category: Category): void => {
    setSelectedMobileCategory(category);
    setMobileMenuView('subcategories');
  };

  const handleMobileSubcategoryClick = (subcategory: Subcategory): void => {
    setSelectedMobileSubcategory(subcategory);

    if (subcategory.leafCategories && subcategory.leafCategories.length > 0) {
      setMobileMenuView('leafcategories');
    } else {
      // No leaf categories → close menu and load blogs in main page
      setIsMobileMenuOpen(false);
      setContentType('category-specific');
      setSelectedCategoryData(selectedMobileCategory);
      setSelectedSubcategoryData(subcategory);
      
      // Push to URL params
      if (selectedMobileCategory) {
        const params = new URLSearchParams();
        params.set('category', selectedMobileCategory._id);
        params.set('subcategory', subcategory._id);
        router.push(`/blogs?${params.toString()}`);
        
        fetchSubcategoryBlogs(selectedMobileCategory._id, subcategory._id, 1, 10);
      }
    }
  };


  const handleMobileBackClick = (): void => {
    if (mobileMenuView === 'blogs') {
      if (selectedMobileLeafCategory) {
        setMobileMenuView('leafcategories');
        setSelectedMobileLeafCategory(null);
      } else {
        setMobileMenuView('subcategories');
        setSelectedMobileSubcategory(null);
      }
    } else if (mobileMenuView === 'leafcategories') {
      setMobileMenuView('subcategories');
      setSelectedMobileLeafCategory(null);
    } else if (mobileMenuView === 'subcategories') {
      setMobileMenuView('categories');
      setSelectedMobileCategory(null);
    } else if (mobileMenuView === 'search-results' || mobileMenuView === 'no-results') {
      setMobileMenuView('categories');
      setSearchQuery('');
      setSearchResults([]);
    }
  };


  // Add this function before your return statement:
  const handleLatestResearchesPageChange = (pageNumber: number): void => {
    setLatestResearchesPage(pageNumber);
    // If you want to fetch on page change, call fetchLatestResearches here:
    fetchLatestResearches(pageNumber, 10, selectedCategoryData?._id);
  };

  // Add this function to handle category click for categories without subcategories
  const handleCategoryClick = async (category: Category): Promise<void> => {
    // Close all dropdowns
    setOpenMenuCatId(null);
    setActiveMenuSub(null);
    setActiveMenuLeaf(null);

    if (!category.subcategories || category.subcategories.length === 0) {
      setContentType('category-specific');
      setSelectedCategoryData(category);
      setSelectedCategory(category._id);
      setSelectedSubcategoryData(null);
      setSelectedLeafCategoryData(null);

      // Push to URL params
      const params = new URLSearchParams();
      params.set('category', category._id);
      router.push(`/blogs?${params.toString()}`);

      // Fetch category blogs
      fetchCategoryBlogs(category._id, 1, 10);
    }
  };


  const handleCategoryClickSeeAll = async (category: Category): Promise<void> => {
    // Close all dropdowns
    setOpenMenuCatId(null);
    setActiveMenuSub(null);
    setActiveMenuLeaf(null);

    // Fetch blogs for the category
    setContentType('category-specific');
    setSelectedCategoryData(category);
    setSelectedCategory(category._id);
    setSelectedSubcategoryData(null);
    setSelectedLeafCategoryData(null); // Clear leaf category data

    // Update URL
    handleTopNavCategorySelect(category._id);

    // Fetch category blogs using the optimized function
    fetchCategoryBlogs(category._id, 1, 10);
  };

  // Function to fetch blogs for mobile category
  const fetchMobileCategoryBlogs = async (categoryId: string): Promise<void> => {
    setMobileBlogsLoading(true);
    try {
      const response = await fetch(
        `${cmsBaseDomain}/post?page=1&limit=10&category=${categoryId}&isRecommended=true`
      );
      const data: ApiResponse<Blog[]> = await response.json();
      setMobileBlogs(data.data || []);
    } catch (error) {
      console.error('Error fetching mobile category blogs:', error);
      setMobileBlogs([]);
    } finally {
      setMobileBlogsLoading(false);
    }
  };

  // Function to fetch blogs for mobile subcategory
  const fetchMobileSubcategoryBlogs = async (categoryId: string, subCategoryId: string): Promise<void> => {
    setMobileBlogsLoading(true);
    try {
      const response = await fetch(
        `${cmsBaseDomain}/post?page=1&limit=10&category=${categoryId}&subCategory=${subCategoryId}&isRecommended=true`
      );
      const data: ApiResponse<Blog[]> = await response.json();
      setMobileBlogs(data.data || []);
    } catch (error) {
      console.error('Error fetching mobile subcategory blogs:', error);
      setMobileBlogs([]);
    } finally {
      setMobileBlogsLoading(false);
    }
  };

  // Function to fetch blogs for mobile leaf category
  const fetchMobileLeafCategoryBlogs = async (categoryId: string, subCategoryId: string, leafCategoryId: string): Promise<void> => {
    setMobileBlogsLoading(true);
    try {
      const response = await fetch(
        `${cmsBaseDomain}/post?page=1&limit=10&category=${categoryId}&subCategory=${subCategoryId}&leafCategory=${leafCategoryId}&isRecommended=true`
      );
      const data: ApiResponse<Blog[]> = await response.json();

      if (!data.data || data.data.length === 0) {
        // Close mobile drawer and load category blogs in below page
        setIsMobileMenuOpen(false);
        setContentType('category-specific');

        setSelectedCategoryData(categoriesData.find(cat => cat._id === categoryId) || null);
        setSelectedSubcategoryData(
          categoriesData
            .find(cat => cat._id === categoryId)
            ?.subcategories?.find(sub => sub._id === subCategoryId) || null
        );

        fetchSubcategoryBlogs(categoryId, subCategoryId, 1);
        return;
      }

      setMobileBlogs(data.data || []);
    } catch (error) {
      console.error('Error fetching mobile leaf category blogs:', error);
      setMobileBlogs([]);
    } finally {
      setMobileBlogsLoading(false);
    }
  };


  // Function to handle frontend-only search
  // const handleMobileSearch = (query) => {
  //   setSearchQuery(query);

  //   if (query.length === 0) {
  //     setSearchResults([]);
  //     setIsSearching(false);
  //     setMobileMenuView('categories');
  //     return;
  //   }

  //   if (query.length < 2) {
  //     setSearchResults([]);
  //     setIsSearching(false);
  //     return;
  //   }

  //   setIsSearching(true);

  //   // Create a flat structure of all searchable items
  //   const searchableItems = [];

  //   // Add categories
  //   menuData.forEach(category => {
  //     searchableItems.push({
  //       type: 'category',
  //       id: category._id,
  //       name: category.name,
  //       category: category
  //     });

  //     // Add subcategories
  //     if (category.subcategories && category.subcategories.length > 0) {
  //       category.subcategories.forEach(subcategory => {
  //         if (subcategory && subcategory.name) {
  //           searchableItems.push({
  //             type: 'subcategory',
  //             id: subcategory._id,
  //             name: subcategory.name,
  //             category: category,
  //             subcategory: subcategory
  //           });

  //           // Add leaf categories
  //           if (subcategory.leafCategories && subcategory.leafCategories.length > 0) {
  //             subcategory.leafCategories.forEach(leafCategory => {
  //               if (leafCategory && leafCategory.name) {
  //                 searchableItems.push({
  //                   type: 'leafcategory',
  //                   id: leafCategory._id,
  //                   name: leafCategory.name,
  //                   category: category,
  //                   subcategory: subcategory,
  //                   leafCategory: leafCategory
  //                 });
  //               }
  //             });
  //           }
  //         }
  //       });
  //     }
  //   });

  //   // Filter items based on search query
  //   const filteredItems = searchableItems.filter(item => 
  //     item.name.toLowerCase().includes(query.toLowerCase())
  //   );

  //   setSearchResults(filteredItems);
  //   setIsSearching(false);

  //   if (filteredItems.length > 0) {
  //     setMobileMenuView('search-results');
  //   } else {
  //     setMobileMenuView('no-results');
  //   }
  // };

  const [allBlogs, setAllBlogs] = useState<Blog[]>(initialAllBlogs);

  // All blogs are now provided as props
  // useEffect(() => {
  //   const fetchAllBlogs = async (): Promise<void> => {
  //     try {
  //       const url = `${cmsBaseDomain}/post?page=1&limit=10&isRecommended=true`;
  //       console.log('Fetching all blogs from:', url);
  //       const response = await fetch(url);
  //       console.log('All blogs response status:', response.status);
  //       const data: ApiResponse<Blog[]> = await response.json();
  //       console.log('All blogs data:', data);
  //       setAllBlogs(data.data || []);
  //     } catch (error) {
  //       console.error('Error fetching blogs:', error);
  //       setAllBlogs([]);
  //     }
  //   };
  //   
  //   fetchAllBlogs();
  // }, []);



  // Filter categories, subcategories, and leaf categories from already loaded categoriesData
  const handleMobileSearch = (query: string): void => {
    setSearchQuery(query);

    // Trim and lower-case the query
    const trimmedQuery = query.trim().toLowerCase();

    // If search is empty → reset view
    if (!trimmedQuery) {
      setSearchResults([]);
      setMobileMenuView('categories');
      return;
    }

    // Filter categories only (no subcategories/leaf/blogs)
    const matches = categoriesData.filter(
      (cat) => cat && typeof cat.name === 'string' && cat.name.toLowerCase().includes(trimmedQuery)
    );

    // Update results + menu view
    setSearchResults(matches);
    setMobileMenuView(matches.length > 0 ? 'search-results' : 'no-results');
  };



  // useEffect(() => {
  //   if (location.state) {
  //     const { selectedCategory, contentType, selectedCategoryData } = location.state;
  //     if (selectedCategory && contentType && selectedCategoryData) {
  //       setSelectedCategory(selectedCategory);
  //       setContentType(contentType);
  //       setSelectedCategoryData(selectedCategoryData);
  //       fetchCategoryBlogs(selectedCategoryData._id);
  //     }
  //   }
  // }, [location.state]);

  // State variables are already declared at the top of the component

  // Add this function with your other API call functions
  const fetchSubcategoryBlogs = async (categoryId: string, subcategoryId: string, page: number = 1, limit: number = 10): Promise<void> => {
    // Create cache key
    const cacheKey = `subcategory_blogs_${categoryId}_${subcategoryId}_${page}_${limit}`;

    // Check cache first
    const cachedData = getCachedData(cacheKey);
    if (cachedData) {
      console.log('Using cached data for:', cacheKey);
      setCategoryBlogsLoading(false); // Set loading to false immediately
      setCategoryBlogs(cachedData.blogs);
      setCategoryBlogsPagination(prev => ({ ...prev, total: cachedData.total }));
      return;
    }

    setCategoryBlogsLoading(true);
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
            const url = `${domain}${endpoint}?page=${page}&limit=${limit}&category=${categoryId}&subCategory=${subcategoryId}&isRecommended=true`;
            console.log('Fetching subcategory blogs from:', url);
            const response = await fetch(url, {
              cache: 'no-store',
              headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
              },
            });
            console.log('Subcategory blogs response status:', response.status);

            if (response.ok) {
              const contentType = response.headers.get('content-type');
              if (contentType && contentType.includes('application/json')) {
                const data: ApiResponse<Blog[]> = await response.json();
                console.log('Subcategory blogs data from', url, ':', data);

                const blogs = data.data || [];
                const total = data.total || 0;

                // Cache the data
                setCachedData(cacheKey, { blogs, total });

                setCategoryBlogs(blogs);
                setCategoryBlogsPagination({
                  page,
                  limit,
                  total
                });
                return; // Success, exit the function
              }
            }
          } catch (urlError) {
            console.log('URL failed:', `${domain}${endpoint}`, urlError instanceof Error ? urlError.message : String(urlError));
            continue;
          }
        }
      }

      // If all URLs failed
      console.error('All subcategory blogs URLs failed');
      setCategoryBlogs([]);
      setCategoryBlogsPagination({
        page: 1,
        limit: 10,
        total: undefined,
      });
    } catch (error) {
      console.error('Error fetching subcategory blogs:', error);
      setCategoryBlogs([]);
      setCategoryBlogsPagination({
        page: 1,
        limit: 10,
        total: undefined,
      });
    } finally {
      setCategoryBlogsLoading(false);
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, []); // Runs once on component mount

  return (
    <>
      {/* {metaDataObj[location.pathname] && (
        <Helmet title={metaDataObj[location.pathname || '']?.title || ''} />
      )} */}
      <div>
        {/* <InnerNavComponent abc={innerNavProps}/> */}
        <div></div>
      </div>

      {/* Header Menu Bar */}
      <div className="blog-header-menu-bar-centered">
        <div className="blog-header-menu-bar-inner">
          {/* Left scroll button */}
          <button
            className="blog-header-menu-scroll-btn left"
            onClick={() => scrollByOne('left')}
            aria-label="Scroll left"
            style={{ display: canScrollLeft && menuData.length > 0 ? 'inline-flex' : 'none' }}
          >
            <Image src={'/images/Arrow_Left.svg'} alt="arrow-left" width={24} height={24} unoptimized />
          </button>

          <div className="blog-header-menu-desktop-scroll" ref={scrollRef}>
            <div className="blog-header-menu-desktop">
              {categoriesLoading ? (
                <div className="blog-header-menu-loading">Loading categories...</div>
              ) : (
                menuData.map((cat, idx) => (
                  <div
                    className={`blog-header-menu-dropdown${dropdownAlignRight[cat._id] ? ' open-right' : ''}`}
                    key={cat._id}
                  >
                    <button
                      ref={(el) => { menuBtnRefs.current[idx] = el; }}
                      className={`blog-header-menu-btn${openMenuCatId === cat._id ? ' active' : ''}${cat.subcategories && cat.subcategories.length > 0 ? ' has-dropdown' : ''}`}
                      onClick={e => {
                        e.preventDefault();
                        if (!cat.subcategories || cat.subcategories.length === 0) {
                          handleCategoryClick(cat);
                        } else if (cat.name === 'Latest Researches') {
                          if (cat.subcategories && cat.subcategories.length > 0) {
                            handleDropdownOpen(cat._id, { current: menuBtnRefs.current[idx] });
                          } else {
                            setContentType('latest-researches');
                            setSelectedCategoryData(cat);
                            setOpenMenuCatId(null);
                          }
                        } else if (cat.subcategories && cat.subcategories.length > 0) {
                          handleDropdownOpen(cat._id, { current: menuBtnRefs.current[idx] });
                        } else {
                          handleTopNavCategorySelect(cat._id);
                        }
                      }}
                    >
                      {cat.name}
                      {cat.subcategories && cat.subcategories.length > 0 && (
                        <span className="dropdown-arrow">
                          <Image src={'/images/dropdown_blog.svg'} alt="arrow-down" width={16} height={16} unoptimized />
                        </span>
                      )}
                    </button>

                    {openMenuCatId === cat._id && cat.subcategories && cat.subcategories.length > 0 && (
                      <div
                        className="blog-header-menu-dropdown-content-centered"
                        ref={(el) => { dropdownRefs.current[cat._id] = el; }}
                      >
                        <div className="blog-header-menu-dropdown-content-inner">
                          <div className="blog-header-menu-subcat-col">
                            {cat.subcategories.filter(sub => sub && sub.name).slice().reverse().map(sub => {
                              const hasLeafCategories = sub.leafCategories && sub.leafCategories.length > 0;

                              return (
                                <div
                                  key={sub._id}
                                  className={`blog-header-menu-sub-item${activeMenuSub === sub._id ? ' active' : ''}`}
                                  onClick={async (e) => {
                                    e.stopPropagation();
                                    setActiveMenuSub(sub._id);
                                    setActiveMenuLeaf(null);

                                    // If subcategory has no leaf categories, fetch blogs directly and close dropdown
                                    if (!hasLeafCategories) {
                                      // Close dropdown and show category-specific view
                                      setOpenMenuCatId(null);
                                      setContentType('category-specific');
                                      setSelectedCategoryData(cat);
                                      setSelectedSubcategoryData(sub);
                                      setSelectedLeafCategoryData(null); // Clear leaf category data
                                      fetchSubcategoryBlogs(cat._id, sub._id, 1, 10);
                                    } else {
                                      // Has leaf categories - just show the leaf categories section (don't load blogs yet)
                                      setLeafCategoryBlogs([]);
                                      setSelectedLeafCategoryData(null); // Clear previous leaf category data
                                    }
                                  }}
                                >
                                  <div className="blog-header-menu-sub-title">{sub.name}</div>
                                  <div className="blog-header-menu-sub-desc">{sub.desc && sub.desc.length > 35 ? `${sub.desc.substring(0, 35)}...` : sub.desc || ''}</div>
                                </div>
                              );
                            })}
                          </div>

                          {/* Show either leaf categories or blogs directly */}
                          {activeMenuSub && (
                            <>
                              {(cat.subcategories?.find(s => s._id === activeMenuSub)?.leafCategories?.length || 0) > 0 ? (
                                <div className="blog-header-menu-leafcat-col">
                                  <div className="blog-header-menu-leafcat-title">
                                    {cat.subcategories?.find(s => s._id === activeMenuSub)?.name}
                                  </div>
                                  {cat.subcategories?.find(s => s._id === activeMenuSub)?.leafCategories?.slice().reverse().map(leaf => (
                                    <div
                                      key={leaf._id}
                                      className={`blog-header-menu-leaf-item${activeMenuLeaf === leaf._id ? ' active' : ''}`}
                                      onClick={e => {
                                        e.stopPropagation();
                                        setActiveMenuLeaf(leaf._id);
                                        setSelectedLeafCategoryData(leaf);
                                        fetchLeafCategoryBlogs(cat._id, activeMenuSub, leaf._id);
                                      }}
                                    >
                                      {leaf.name}
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <div className="blog-header-menu-blogs-col">
                                  <div className="blog-header-menu-blogs-title">
                                    {cat.subcategories.find(s => s._id === activeMenuSub)?.name}
                                  </div>
                                  {leafCategoryBlogsLoading ? (
                                    <div className="blog-header-menu-loading">Loading blogs...</div>
                                  ) : leafCategoryBlogs.length === 0 ? (
                                    // No blogs → close dropdown and show category-specific
                                    (() => {
                                      setOpenMenuCatId(null);
                                      setActiveMenuSub(null);
                                      setActiveMenuLeaf(null);
                                      setContentType('category-specific');
                                      setSelectedCategoryData(cat);
                                      // set subcategory/leaf data accordingly here if needed
                                      return null;
                                    })()
                                  ) : (
                                    <>
                                      {leafCategoryBlogs.slice(0, 3).map(blog => (
                                        <Link
                                          href={`/blogs/${blog.slug}`}
                                          key={blog._id}
                                          className="blog-header-menu-blog-item"
                                          onClick={() => {
                                            setOpenMenuCatId(null);
                                            setActiveMenuSub(null);
                                            setActiveMenuLeaf(null);
                                          }}
                                        >
                                          <div className="blog-header-menu-blog-title">{truncateText(blog.title, 40)}</div>
                                          <div className="blog-header-menu-blog-excerpt">
                                            Read Article <Image src={'/images/img_readArticle.svg'} style={{ marginLeft: '5px' }} alt="" width={16} height={16} unoptimized />
                                          </div>
                                        </Link>
                                      ))}


                                      <div
                                        className="blog-header-menu-seeall"
                                        onClick={async e => {
                                          e.preventDefault();
                                          setOpenMenuCatId(null);
                                          setActiveMenuSub(null);
                                          setActiveMenuLeaf(null);
                                          setContentType('regular');
                                          setSelectedCategory('all');
                                          setSelectedCategoryData(null);
                                          setSelectedSubcategoryData(null);
                                          setSelectedLeafCategoryData(null);

                                          // Remove all URL parameters - show all blogs
                                          router.push('/blogs');
                                        }}
                                      >
                                        See all Blogs <Image src={'/images/Arrow_Right.svg'} alt="" width={16} height={16} unoptimized />
                                      </div>
                                    </>
                                  )}

                                </div>
                              )}
                            </>
                          )}

                          {/* Show blogs for leaf categories */}
                          {activeMenuLeaf && (
                            <div className="blog-header-menu-blogs-col">
                              <div className="blog-header-menu-blogs-title">
                                {cat.subcategories?.find(s => s._id === activeMenuSub)?.leafCategories?.find(l => l._id === activeMenuLeaf)?.name}
                              </div>
                              {leafCategoryBlogsLoading ? (
                                <div className="blog-header-menu-loading">Loading blogs...</div>
                              ) : leafCategoryBlogs.length === 0 ? (
                                // No blogs → close dropdown and show category-specific
                                (() => {
                                  setOpenMenuCatId(null);
                                  setActiveMenuSub(null);
                                  setActiveMenuLeaf(null);
                                  setContentType('category-specific');
                                  setSelectedCategoryData(cat);
                                  // set subcategory/leaf data accordingly here if needed
                                  return null;
                                })()
                              ) : (
                                <>
                                  {leafCategoryBlogs.slice(0, 3).map(blog => (
                                    <Link
                                      href={`/blogs/${blog.slug}`}
                                      key={blog._id}
                                      className="blog-header-menu-blog-item"
                                      onClick={() => {
                                        setOpenMenuCatId(null);
                                        setActiveMenuSub(null);
                                        setActiveMenuLeaf(null);
                                      }}
                                    >
                                      <div className="blog-header-menu-blog-title">{truncateText(blog.title, 40)}</div>
                                      <div className="blog-header-menu-blog-excerpt">
                                        Read Article <Image src={'/images/img_readArticle.svg'} style={{ marginLeft: '5px' }} alt="" width={16} height={16} unoptimized />
                                      </div>
                                    </Link>
                                  ))}

                                  <div
                                    className="blog-header-menu-seeall"
                                    onClick={async e => {
                                      e.preventDefault();
                                      setOpenMenuCatId(null);
                                      setActiveMenuSub(null);
                                      setActiveMenuLeaf(null);
                                      setContentType('regular');
                                      setSelectedCategory('all');
                                      setSelectedCategoryData(null);
                                      setSelectedSubcategoryData(null);
                                      setSelectedLeafCategoryData(null);

                                      // Remove all URL parameters - show all blogs
                                      router.push('/blogs');
                                    }}
                                  >
                                    See all Blogs <Image src={'/images/Arrow_Right.svg'} alt="" width={16} height={16} unoptimized />
                                  </div>
                                </>
                              )}

                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right scroll button */}
          <button
            className="blog-header-menu-scroll-btn right"
            onClick={() => scrollByOne('right')}
            aria-label="Scroll right"
            style={{ display: canScrollRight && menuData.length > 0 ? 'inline-flex' : 'none' }}
          >
            <Image src={'/images/Arrow_Right.svg'} alt="arrow-right" width={24} height={24} unoptimized />
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="blog-header-menu-mobile">
        <button className="blog-header-menu-mobile-btn" onClick={handleMobileMenuOpen}>
          All category <span className="dropdown-arrow"><Image src={'/images/dropdown_blog.svg'} alt="arrow-down" width={16} height={16} unoptimized /></span>
        </button>
      </div>
      {/* Mobile Menu Modal/Drawer */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={handleMobileMenuClose}>
          <div className="mobile-menu-drawer" onClick={(e) => e.stopPropagation()}>
            {/* Back button - show on all views except categories */}
            {mobileMenuView !== 'categories' && (
              <button
                className="mobile-menu-back"
                onClick={handleMobileBackClick}
                style={{
                  marginBottom: mobileMenuView === 'leafcategories' ? '10px' : '0'
                }}
              >
                <Image
                  src={'/images/icon_mob_back_custom.svg'}
                  alt="Back"
                  className="mobile-menu-back-icon"
                  width={24}
                  height={24}
                  unoptimized
                />
              </button>
            )}

            {/* Header with title and close button (only on categories view) */}
            <div className="mobile-menu-header">
              <div className="mobile-menu-title">
                {mobileMenuView === 'categories' && 'All Categories'}
                {mobileMenuView === 'subcategories' && selectedMobileCategory?.name}
                {mobileMenuView === 'leafcategories' && selectedMobileSubcategory?.name}
                {mobileMenuView === 'blogs' && (
                  selectedMobileLeafCategory?.name || selectedMobileSubcategory?.name || selectedMobileCategory?.name
                )}
                {mobileMenuView === 'search-results' && 'Search Results'}
                {mobileMenuView === 'no-results' && 'No Results Found'}
              </div>

              {/* Close button - only shown on categories view */}
              {mobileMenuView === 'categories' && (
                <button className="mobile-menu-close" onClick={handleMobileMenuClose}>
                  ✕
                </button>
              )}
            </div>

            {/* Search input with search button - only shown on categories view */}
            {mobileMenuView === 'categories' && (
              <div className="mobile-menu-search">
                <input
                  type="text"
                  placeholder="Search blogs..."
                  className="mobile-search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleMobileSearch(searchQuery);
                    }
                  }}
                />
                <button
                  className="mobile-search-btn"
                  onClick={() => handleMobileSearch(searchQuery)}
                >
                  Search
                </button>
              </div>
            )}

            {/* Content area */}
            <div className="mobile-menu-content other_leaf_one">
              {/* Categories view */}
              {mobileMenuView === 'categories' && (
                <div className="mobile-categories-list">
                  {categoriesLoading ? (
                    <div className="mobile-menu-loading">Loading categories...</div>
                  ) : (
                    menuData.map(cat => (
                      <div
                        key={cat._id}
                        className="mobile-category-item"
                        onClick={() => {
                          if (cat.name === 'Latest Researches') {
                            if (cat.subcategories?.length > 0) {
                              handleMobileCategoryClick(cat);
                            } else {
                              fetchLatestResearches(1, 10, cat._id);
                              setContentType('latest-researches');
                              setSelectedCategoryData(cat);
                              setIsMobileMenuOpen(false);
                            }
                          } else if (cat.subcategories?.length > 0) {
                            handleMobileCategoryClick(cat);
                          } else {
                            setIsMobileMenuOpen(false);
                            setContentType('category-specific');
                            setSelectedCategoryData(cat);
                            setSelectedCategory(cat._id);
                            
                            // Push to URL params
                            const params = new URLSearchParams();
                            params.set('category', cat._id);
                            router.push(`/blogs?${params.toString()}`);
                            
                            fetchCategoryBlogs(cat._id, 1, 10);
                          }
                        }}
                      >
                        <span className="mobile-category-name">{cat.name}</span>
                        {cat.subcategories?.length > 0 && (
                          <span className="mobile-category-arrow">
                            <Image src={'/images/Icon_mob_menu.svg'} alt=">" width={16} height={16} unoptimized />
                          </span>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Subcategories view */}
              {mobileMenuView === 'subcategories' && selectedMobileCategory && (
                <div className="mobile-subcategories-list">
                  {(selectedMobileCategory.subcategories || [])
                    .filter(sub => sub && sub.name)
                    .map(sub => (
                      <div
                        key={sub._id}
                        className="mobile-subcategory-item"
                        onClick={() => handleMobileSubcategoryClick(sub)}
                      >
                        <span className="mobile-subcategory-name">{sub.name}</span>
                        {(sub.leafCategories?.length || 0) > 0 && (
                          <span className="mobile-subcategory-arrow">
                            <Image src={'/images/icon_mob_menu.svg'} alt=">" width={16} height={16} unoptimized />
                          </span>
                        )}
                      </div>
                    ))}
                </div>
              )}


              {/* Leaf categories view */}
              {mobileMenuView === 'leafcategories' && selectedMobileSubcategory && (
                <div className="mobile-leafcategories-list">
                  {/* <div className="mobile-leafcategories-header">
              {selectedMobileSubcategory.name}
            </div> */}
                  {(selectedMobileSubcategory.leafCategories || []).map(leaf => (
                    <div
                      key={leaf._id}
                      className="mobile-leafcategory-item"
                      onClick={() => {
                        if (selectedMobileCategory && selectedMobileSubcategory) {
                          fetchMobileLeafCategoryBlogs(
                            selectedMobileCategory._id,
                            selectedMobileSubcategory._id,
                            leaf._id
                          );
                        }
                        setSelectedMobileLeafCategory(leaf);
                        setMobileMenuView('blogs');
                      }}
                    >
                      <span className="mobile-leafcategory-name">{leaf.name}</span>
                      <span className="mobile-leafcategory-arrow">
                        <Image src={'/images/icon_mob_menu.svg'} alt=">" width={16} height={16} unoptimized />
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Blogs view (used for both category blogs and search results) */}
              {(mobileMenuView === 'blogs') && (
                <div className="mobile-blogs-list">
                  {mobileBlogsLoading ? (
                    <div className="mobile-menu-loading">Loading blogs...</div>
                  ) : mobileBlogs.length === 0 ? (
                    <div className="mobile-no-blogs">No articles found</div>
                  ) : (
                    <>
                      {/* Show only first 3 blogs */}
                      {mobileBlogs.slice(0, 3).map(blog => (
                        <Link
                          href={`/blogs/${blog.slug}`}
                          key={blog._id}
                          className="mobile-blog-item"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <div className="mobile-blog-title">{blog.title}</div>
                          <div className="mobile-blog-link">Read Article <Image src={'/images/read_article_mobile_icon.svg'} alt="" width={16} height={16} unoptimized /></div>
                        </Link>
                      ))}

                      {/* Show "See all" link if more than 3 blogs */}
                      {mobileBlogs.length > 3 && (
                        <div
                          className="mobile-see-all-blogs"
                          onClick={() => {
                            setIsMobileMenuOpen(false);
                            setContentType('category-specific');

                            if (selectedMobileLeafCategory && selectedMobileCategory && selectedMobileSubcategory) {
                              setSelectedCategoryData(selectedMobileCategory);
                              setSelectedSubcategoryData(selectedMobileSubcategory);
                              fetchLeafCategoryBlogs(
                                selectedMobileCategory._id,
                                selectedMobileSubcategory._id,
                                selectedMobileLeafCategory._id
                              );
                            } else if (selectedMobileSubcategory && selectedMobileCategory) {
                              setSelectedCategoryData(selectedMobileCategory);
                              setSelectedSubcategoryData(selectedMobileSubcategory);
                              fetchSubcategoryBlogs(
                                selectedMobileCategory._id,
                                selectedMobileSubcategory._id,
                                1
                              );
                            } else if (selectedMobileCategory) {
                              setSelectedCategoryData(selectedMobileCategory);
                              fetchCategoryBlogs(selectedMobileCategory._id, 1);
                            }
                          }}
                        >
                          See all blogs <Image src={'/images/Arrow_Right.svg'} alt="" width={16} height={16} unoptimized />
                        </div>
                      )}

                    </>
                  )}
                </div>
              )}

              {mobileMenuView === 'search-results' && (
                <div className="mobile-search-results-list">
                  {searchResults.map((cat) => (
                    <div
                      key={cat._id}
                      className="mobile-search-result-item"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setContentType('category-specific');
                        setSelectedCategoryData(cat);
                        setSelectedCategory(cat._id);
                        fetchCategoryBlogs(cat._id, 1, 10);
                      }}

                    >
                      {cat.name}
                    </div>
                  ))}
                </div>
              )}





              {/* No results view */}
              {mobileMenuView === 'no-results' && (
                <div className="mobile-no-results-container">
                  <div className="mobile-no-results-message">
                    No category found for {searchQuery}
                  </div>
                  <div className="mobile-no-results-suggestion">
                    Try searching with another category name
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* Hero Section: Only show on main blog home page */}
      {contentType === 'regular' && (
        <div className={`blog-hero-section`}>
          {/* LCP Image - optimized for performance */}
          <Image
            src="/images/blog_desktop.svg"
            alt="Yoga Resources and insights"
            className="blog-hero-bg-image blog-hero-bg-desktop"
            priority
            width={1920}
            height={260}
            fetchPriority="high"
            unoptimized={false}
          />
          <Image
            src="/images/blog_mobile.svg"
            alt="Yoga Resources and insights"
            className="blog-hero-bg-image blog-hero-bg-mobile"
            priority
            width={768}
            height={160}
            fetchPriority="high"
            unoptimized={false}
          />
          <div className="blog-hero-overlay">
            <h1 className="blog-hero-title">
              Yoga Resources and insights
            </h1>
            <div className="blog-hero-desc">
              <p>
                Explore insightful articles, timeless practices, and wellness wisdom to elevate your daily life.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Regular content */}
      {contentType === 'regular' && (
        <div className="blog-page-new">
          {/* Featured Stories Section */}
          <div className="blog-featured-section">
            <h2 className="blog-section-title">Featured Stories</h2>
            <div className="blog-featured-grid">
              {/* First column: Main Card */}
              <div className="blog-featured-main-card">
                {featuredStories[0] && (
                  <Link href={`/blogs/${featuredStories[0].slug}`}>
                    <Image className="blog-featured-main-img" src={featuredStories[0].coverImage} alt={featuredStories[0].title} loading="lazy" width={400} height={300} unoptimized />
                    <div className="blog-featured-main-content">
                      <h3 className="blog-featured-main-title">{featuredStories[0].title}</h3>
                      <p className="blog-featured-main-excerpt">{featuredStories[0].excerpt}</p>
                      <div className="blog-featured-main-meta">
                        <span>{formatDate(featuredStories[0].createdAt)}</span>
                        {featuredStories[0].timeDuration && <span> • {featuredStories[0].timeDuration} mins</span>}
                      </div>
                    </div>
                  </Link>
                )}
              </div>
              {/* Second column: Side List */}
              <div className="blog-featured-side-list">
                {featuredStories.slice(1, 5).map((item, idx) => (
                  <Link href={`/blogs/${item.slug}`} className="blog-featured-side-card" key={item._id || idx}>
                    <Image className="blog-featured-side-img" src={item.coverImage} alt={item.title} loading="lazy" width={200} height={150} unoptimized />
                    <div className="blog-featured-side-content">
                      <h4 className="blog-featured-side-title">
                        {truncateText(item.title, 40)}
                      </h4>
                      <p className="blog-featured-side-desc">
                        {truncateText(item.excerpt, 40)}
                      </p>
                      <div className="blog-featured-side-meta">
                        <span>{formatDate(item.createdAt)}</span>
                        {item.timeDuration && <span> • {item.timeDuration} mins</span>}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Popular Articles Section */}
          <div className="blog-popular-section">
            <h2 className="blog-section-title">Popular Articles</h2>
            <div className="blog-popular-list">
              {popularArticlesLoading ? (
                <div>Loading...</div>
              ) : (
                popularArticles.map((item, idx) => (
                  <Link href={`/blogs/${item.slug}`} className="blog-card blog-popular-card" key={item._id || idx}>
                    <Image className="blog-card-img" src={item.coverImage} alt={item.title} loading="lazy" width={300} height={200} unoptimized />
                    <div className="blog-card-content">
                      {/* {item.categories && item.categories[0] && (
              <span className="blog-card-category">{item.categories[0].name}</span>
            )} */}
                      <h3 className="blog-card-title">{truncateText(item.title, 40)}</h3>
                      <p className="blog-card-excerpt">{truncateText(item.excerpt, 40)}</p>
                      <div className="blog-card-meta">
                        <span>{formatDate(item.createdAt)}</span>
                        {item.timeDuration && <span> • {item.timeDuration} mins</span>}
                      </div>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>

          {/* Recent Articles Section */}
          <div className="blog-recent-section">
            <h2 className="blog-section-title" style={{ borderBottom: '0px' }}>Recent Articles</h2>
            <div className="blog-tags">
              <button
                className={`blog-tag${recentArticlesCategory === 'all' ? ' active' : ''}`}
                onClick={() => handleRecentArticlesCategorySelect('all')}
              >
                All
              </button>
              {categoriesData.map(cat => (
                <button
                  key={cat._id}
                  className={`blog-tag${recentArticlesCategory === cat._id ? ' active' : ''}`}
                  onClick={() => handleRecentArticlesCategorySelect(cat._id)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
            <div className="blog-recent-list" ref={blogGridRef}>
              {recentBlogsLoading ? (
                <div>Loading...</div>
              ) : recentBlogs.length === 0 ? (
                <div>No articles found for this category.</div>
              ) : (
                recentBlogs.map((item, idx) => (
                  <Link href={`/blogs/${item.slug}`} className="blog-card blog-recent-card" key={item._id || idx}>
                    <Image className="blog-card-img" src={item.coverImage} alt={item.title} width={300} height={200} unoptimized />
                    <div className="blog-card-content">
                      {/* {item.categories && item.categories[0] && (
            <span className="blog-card-category">{item.categories[0].name}</span>
          )} */}
                      <h3 className="blog-card-title">{truncateText(item.title, 40)}</h3>
                      <p className="blog-card-excerpt">{truncateText(item.excerpt, 40)}</p>
                      <div className="blog-card-meta">
                        <span>{formatDate(item.createdAt)}</span>
                        {item.timeDuration && <span> • {item.timeDuration} mins</span>}
                      </div>
                    </div>
                  </Link>
                ))
              )}
            </div>
            {/* Pagination */}
            {recentBlogs.length > 0 && (
              <div className="blog-pagination" style={{ marginTop: '30px', marginBottom: '30px' }}>
                <Pagination
                  activePage={recentBlogsPage}
                  itemsCountPerPage={10}
                  totalItemsCount={recentBlogsTotal > 0 ? recentBlogsTotal : recentBlogs.length}
                  pageRangeDisplayed={5}
                  onChange={setRecentBlogsPage}
                  innerClass="pagination-list"
                  itemClass="pagination-item"
                  linkClass="pagination-link"
                />
              </div>
            )}
          </div>

          {/* Newsletter Signup */}
          <div className="blog-newsletter-section">
            <div className="newsletter-box">
              <h3>Join Our Yoga Community</h3>
              <div className="newsletter-box-desc">
                <p>Subscribe to our newsletter and get the latest updates on yoga practices, wellness tips, and exclusive content delivered to your inbox.</p>
              </div>

              <form className="newsletter-form" onSubmit={handleSubmitSubscribe} noValidate>
                <div>
                  <input
                    type="email"
                    className="newsletter-input"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  // Prevent default browser validation
                  />
                  <button
                    className="newsletter-btn"
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                  </button>
                </div>
                {error && <div className="newsletter-error">{error}</div>}
                {success && <div className="newsletter-success" style={{ fontSize: '14px', color: 'red', textAlign: 'left' }}>Subscription successful!</div>}
              </form>



            </div>
          </div>
        </div>
      )}

      {/* Category-specific content */}
      {contentType === 'category-specific' && (
        <div className="latest-researches-container">
          <div className='Heading_guide'>
            <span onClick={() => {
              setContentType('regular'); // Reset to default view
              setSelectedCategory('all'); // Reset category filter (optional)
              setSelectedCategoryData(null); // Clear selected category data
              setSelectedSubcategoryData(null); // Clear selected subcategory data
              setSelectedLeafCategoryData(null); // Clear selected leaf category data
              router.push('/blogs'); // Navigate to /blogs route
              // Force fetch data after navigation
              setTimeout(() => {
                if (initialRecentBlogs.length === 0) {
                  fetchRecentBlogs(null, 1, 10);
                }
              }, 100);
            }}
              style={{ cursor: 'pointer' }}>Home</span>
            <Image src={'/images/blog_icon_inner.svg'} alt="" width={16} height={16} unoptimized />
            <span>{selectedCategoryData?.name}</span>
            {selectedSubcategoryData && (
              <>
                <Image src={'/images/blog_icon_inner.svg'} alt="" width={16} height={16} unoptimized />
                <span>{selectedSubcategoryData.name}</span>
              </>
            )}
            {selectedLeafCategoryData && (
              <>
                <Image src={'/images/blog_icon_inner.svg'} alt="" width={16} height={16} unoptimized />
                <span>{selectedLeafCategoryData.name}</span>
              </>
            )}
          </div>
          <div className="latest-researches-header">
            <h1 className="latest-researches-title">{selectedCategoryData?.name}</h1>
          </div>

          {/* Research Cards Grid */}
          <div className="latest-researches-grid">
            {categoryBlogsLoading ? (
              <div className="latest-researches-loading">Loading articles...</div>
            ) : categoryBlogs.length === 0 ? (
              <div className="latest-researches-no-blogs">No articles found for this category.</div>
            ) : (
              categoryBlogs.map((blog) => (
                <Link href={`/blogs/${blog?.slug}`} key={blog._id} className="latest-research-card">
                  <div className="latest-research-image">
                    <Image
                      src={blog.coverImage || `https://source.unsplash.com/random/600x400/?yoga,${blog._id}`}
                      alt={blog.title}
                      width={600}
                      height={400}
                      unoptimized
                    />
                  </div>
                  <div className="latest-research-content">
                    <h3 className="latest-research-title">{blog.title}</h3>
                    <p className="latest-research-excerpt">{blog.excerpt}</p>
                    <div className="latest-research-meta">
                      <div className="latest-research-date">
                        {formatDate(blog.createdAt || '')}
                      </div>
                      <div className="latest-research-read-time">
                        . {blog.meta ? blog.meta.match(/content="(\d+) minutes"/)?.[1] || '10' : '10'} min
                      </div>
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>

          {/* Pagination - Temporarily disabled to fix "0" display issue */}
          {/* {categoryBlogsPagination.total &&
            typeof categoryBlogsPagination.total === 'number' &&
            categoryBlogsPagination.total > 10 &&
            categoryBlogs.length > 0 && (
              <div className="pagination-container">
                <Pagination
                  activePage={categoryBlogsPagination.page}
                  itemsCountPerPage={10}
                  totalItemsCount={categoryBlogsPagination.total}
                  pageRangeDisplayed={5}
                  onChange={handleCategoryPageChange}
                  itemClass="page-item"
                  linkClass="page-link"
                  activeClass="active"
                  activeLinkClass="active-link"
                />
              </div>
            )} */}

          {/* Newsletter Subscription */}
          <div className="blog-newsletter-section">
            <div className="newsletter-box">
              <h3>Join Our Yoga Community</h3>
              <div className="newsletter-box-desc">
                <p>Subscribe to our newsletter and get the latest updates on yoga practices, wellness tips, and exclusive content delivered to your inbox.</p>
              </div>

              <form className="newsletter-form" onSubmit={handleSubmitSubscribe} noValidate>
                <div>
                  <input
                    type="email"
                    className="newsletter-input"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  // Prevent default browser validation
                  />
                  <button
                    className="newsletter-btn"
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                  </button>
                </div>
                {error && <div className="newsletter-error">{error}</div>}
                {success && <div className="newsletter-success" style={{ textAlign: 'left', color: 'red' }}>Subscription successful!</div>}
              </form>

            </div>
          </div>
        </div>
      )}

      {/* Latest Researches content */}
      {contentType === 'latest-researches' && (
        <div className="latest-researches-container">
          <div className='Heading_guide'>
            <span onClick={() => {
              setContentType('regular'); // Reset to default view
              setSelectedCategory('all'); // Reset category filter (optional)
              setSelectedCategoryData(null); // Clear selected category data
              setSelectedSubcategoryData(null); // Clear selected subcategory data
              setSelectedLeafCategoryData(null); // Clear selected leaf category data
              router.push('/blogs'); // Navigate to /blogs route
              // Force fetch data after navigation
              setTimeout(() => {
                if (initialRecentBlogs.length === 0) {
                  fetchRecentBlogs(null, 1, 10);
                }
              }, 100);
            }}
              style={{ cursor: 'pointer' }}>Home</span>
            <Image src={'/images/blog_icon_inner.svg'} alt="" width={16} height={16} unoptimized />
            <span>{selectedCategoryData?.name}</span>
          </div>
          <div className="latest-researches-header">
            <h1 className="latest-researches-title">Latest Researches</h1>
          </div>

          {/* Research Cards Grid */}
          <div className="latest-researches-grid">
            {latestResearchesLoading ? (
              <div className="latest-researches-loading">Loading articles...</div>
            ) : latestResearchesBlogs.length === 0 ? (
              <div className="latest-researches-no-blogs">No articles found for this category.</div>
            ) : (
              latestResearchesBlogs.map((blog) => (
                <Link href={`/blogs/${blog?.slug}`} key={blog._id} className="latest-research-card">
                  <div className="latest-research-image">
                    <Image
                      src={blog.coverImage || `https://source.unsplash.com/random/600x400/?yoga,${blog._id}`}
                      alt={blog.title}
                      width={600}
                      height={400}
                      unoptimized
                    />
                  </div>
                  <div className="latest-research-content">
                    <h3 className="latest-research-title">{blog.title}</h3>
                    <p className="latest-research-excerpt">{blog.excerpt}</p>
                    <div className="latest-research-meta">
                      <div className="latest-research-date">
                        {formatDate(blog.createdAt || '')}
                      </div>
                      <div className="latest-research-read-time">
                        {blog.meta ? blog.meta.match(/content="(\d+) minutes"/)?.[1] || '10' : '10'} min read
                      </div>
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
          {/* Pagination */}
          {latestResearchesTotal > 10 && (
            <div className="pagination-container">
              <Pagination
                activePage={latestResearchesPage}
                itemsCountPerPage={10}
                totalItemsCount={latestResearchesTotal}
                pageRangeDisplayed={5}
                onChange={handleLatestResearchesPageChange}
                itemClass="page-item"
                linkClass="page-link"
                activeClass="active"
                activeLinkClass="active-link"
              />
            </div>
          )}
          {/* Newsletter Subscription */}
          <div className="blog-newsletter-section">
            <div className="newsletter-box">
              <h3>Join Our Yoga Community</h3>
              <div className="newsletter-box-desc">
                <p>Subscribe to our newsletter and get the latest updates on yoga practices, wellness tips, and exclusive content delivered to your inbox.</p>
              </div>

              <form className="newsletter-form" onSubmit={handleSubmitSubscribe} noValidate>
                <div>
                  <input
                    type="email"
                    className="newsletter-input"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  // Prevent default browser validation
                  />
                  <button
                    className="newsletter-btn"
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                  </button>
                </div>
                {error && <div className="newsletter-error">{error}</div>}
                {success && <div className="newsletter-success" style={{ textAlign: 'left', color: 'red' }}>Subscription successful!</div>}
              </form>

            </div>
          </div>
        </div>
      )}

      {/* <Footer /> */}
    </>
  );
}

export default React.memo(BlogPageNew);