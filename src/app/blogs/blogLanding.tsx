'use client'

import React, { useEffect, useState, useRef, useMemo, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import Pagination from 'react-js-pagination'
import './BlogLandingPage.scss'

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
  cmsBaseDomain: string;
  initialCategoryId?: string;
}

const BlogPageNew: React.FC<BlogLandingProps> = ({
  categories: initialCategories,
  recentBlogs: initialRecentBlogs,
  recentBlogsTotal: initialRecentBlogsTotal,
  featuredStories: initialFeaturedStories,
  popularArticles: initialPopularArticles,
  cmsBaseDomain,
  initialCategoryId = 'all'
}) => {
  const router = useRouter();

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategoryId);
  const [contentType, setContentType] = useState<string>('regular');
  const [selectedCategoryData, setSelectedCategoryData] = useState<Category | null>(null);
  const [selectedSubcategoryData, setSelectedSubcategoryData] = useState<Subcategory | null>(null);
  const [selectedLeafCategoryData, setSelectedLeafCategoryData] = useState<LeafCategory | null>(null);

  const [recentArticlesCategory, setRecentArticlesCategory] = useState<string>('all');
  const handleRecentArticlesCategorySelect = (categoryId: string) => {
    setRecentArticlesCategory(categoryId);
    setRecentBlogsPage(1);
    setContentType('regular');

    if (categoryId === 'all') {
      fetchRecentBlogs(null, 1, 10);
    } else {
      fetchRecentBlogs(categoryId, 1, 10);
    }
  };

  const handleTopNavCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setRecentBlogsPage(1);
    setContentType('category-specific');
    setSelectedCategoryData(categoriesData.find(cat => cat._id === categoryId) || null);

    const params = new URLSearchParams();
    params.set('category', categoryId);
    router.push(`/blogs?${params.toString()}`);

    fetchCategoryBlogs(categoryId, 1, 10);
  };
  useEffect(() => {
    if (initialRecentBlogsTotal === 0 && initialRecentBlogs.length > 0) {
      setRecentBlogsTotal(initialRecentBlogs.length);
    }
  }, [initialRecentBlogsTotal, initialRecentBlogs.length]);

  const [categoriesData] = useState<Category[]>(initialCategories);
  const [categoriesLoading] = useState<boolean>(false);
  const [categoryBlogs, setCategoryBlogs] = useState<Blog[]>([]);
  const [categoryBlogsLoading, setCategoryBlogsLoading] = useState<boolean>(false);
  const [categoryBlogsPagination, setCategoryBlogsPagination] = useState<PaginationState>({ page: 1, limit: 10, total: undefined });
  const [openMenuCatId, setOpenMenuCatId] = useState<string | null>(null);
  const [activeMenuSub, setActiveMenuSub] = useState<string | null>(null);
  const [activeMenuLeaf, setActiveMenuLeaf] = useState<string | null>(null);
  const [dropdownAlignRight, setDropdownAlignRight] = useState<DropdownAlignRight>({});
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

  const [recentBlogs, setRecentBlogs] = useState<Blog[]>(initialRecentBlogs);
  const [recentBlogsLoading, setRecentBlogsLoading] = useState<boolean>(false);
  const [recentBlogsTotal, setRecentBlogsTotal] = useState<number>(initialRecentBlogsTotal || initialRecentBlogs.length);
  const [recentBlogsPage, setRecentBlogsPage] = useState<number>(1);

  const cache = useRef<Record<string, { data: any; timestamp: number }>>({});

  const getCachedData = (cacheKey: string) => {
    if (typeof window === 'undefined') return null;
    const now = typeof window !== 'undefined' ? Date.now() : 0;
    const cached = cache.current[cacheKey];
    if (cached && now - cached.timestamp < 3600 * 1000) {
      return cached.data;
    }
    return null;
  };

  const setCachedData = (cacheKey: string, data: any) => {
    if (typeof window === 'undefined') return;
    cache.current[cacheKey] = {
      data,
      timestamp: typeof window !== 'undefined' ? Date.now() : 0
    };
  };

  useEffect(() => {
    if (initialRecentBlogs.length === 0) {
      fetchRecentBlogs(null, 1, 10);
    }
  }, [initialRecentBlogs.length]);

  useEffect(() => {
    if (contentType === 'regular' && selectedCategory === 'all' && recentBlogs.length === 0) {
      fetchRecentBlogs(null, 1, 10);
    }
  }, [contentType, selectedCategory, recentBlogs.length]);

  const [featuredStories] = useState<Blog[]>(initialFeaturedStories);
  const [popularArticles] = useState<Blog[]>(initialPopularArticles);
  const [popularArticlesLoading] = useState<boolean>(false);
  const [latestResearchesBlogs, setLatestResearchesBlogs] = useState<Blog[]>([]);
  const [latestResearchesTotal, setLatestResearchesTotal] = useState<number>(0);
  const [latestResearchesPage, setLatestResearchesPage] = useState<number>(1);
  const [latestResearchesLoading, setLatestResearchesLoading] = useState<boolean>(false);
  const [selectedMobileLeafCategory, setSelectedMobileLeafCategory] = useState<LeafCategory | null>(null);
  const [mobileBlogs, setMobileBlogs] = useState<Blog[]>([]);
  const [mobileBlogsLoading, setMobileBlogsLoading] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [searchResults, setSearchResults] = useState<Category[]>([]);

  const blogGridRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      const isOutsideAllDropdowns = !Object.values(dropdownRefs.current).some(ref =>
        ref && ref.contains(event.target as Node)
      );

      const isOutsideAllButtons = !menuBtnRefs.current.some(ref =>
        ref && ref.contains(event.target as Node)
      );

      if (isOutsideAllDropdowns && isOutsideAllButtons && openMenuCatId) {
        setOpenMenuCatId(null);
        setActiveMenuSub(null);
        setActiveMenuLeaf(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openMenuCatId]);

  const validateEmail = (email: string): boolean => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const urlParams = new URLSearchParams(window.location.search);
    const categoryId = urlParams.get('category') || initialCategoryId;
    const subId = urlParams.get('subcategory');
    const leafId = urlParams.get('leaf');

    if (categoryId && categoryId !== selectedCategory) {
      setSelectedCategory(categoryId);
    }

    if (categoryId && categoryId !== 'all') {
      if (leafId && subId) {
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
        setContentType('category-specific');
        setSelectedCategoryData(categoriesData.find(cat => cat._id === categoryId) || null);
        setSelectedSubcategoryData(
          categoriesData
            .find(cat => cat._id === categoryId)
            ?.subcategories?.find(sub => sub._id === subId) || null
        );
        fetchSubcategoryBlogs(categoryId, subId, 1, 10);
      } else {
        setContentType('category-specific');
        setSelectedCategoryData(categoriesData.find(cat => cat._id === categoryId) || null);
        setSelectedSubcategoryData(null);
        setSelectedLeafCategoryData(null);
        fetchCategoryBlogs(categoryId, 1, 10);
      }
    } else if (categoryId === 'all') {
        setContentType('regular');
        if (initialRecentBlogs.length === 0) {
          fetchRecentBlogs(null, 1, 10);
        }
      }
  }, [categoriesData, initialCategoryId, selectedCategory, initialRecentBlogs.length]);

  const handleSubmitSubscribe = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!email.trim()) {
      setError('Please enter your email');
      return;
    }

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
          body: JSON.stringify({ email: email.toLowerCase() })
        }
      );

      const data = await response.json();

      if (data.success) {
        setSuccess(true);
        setEmail('');
      } else {
        setError(data.message || 'Subscription failed. Please try again.');
      }
    } catch (err: any) {
      setError('An error occurred. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const menuData = useMemo(() => {
    if (categoriesLoading || !categoriesData.length) {
      return [];
    }

    return categoriesData.map(cat => {
      const validSubcategories = (cat.subcategories || []).filter(sub => {
        return sub && sub.name;
      });

      return {
        ...cat,
        subcategories: validSubcategories
      };
    });
  }, [categoriesData, categoriesLoading]);
  const fetchLatestResearches = async (page: number = 1, limit: number = 10, categoryId: string | null = null): Promise<void> => {
    setLatestResearchesLoading(true);
    try {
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
            const response = await fetch(url, {
              cache: 'no-store',
              headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
              },
            });

            if (response.ok) {
              const contentType = response.headers.get('content-type');
              if (contentType && contentType.includes('application/json')) {
                const data: ApiResponse<Blog[]> = await response.json();

                setLatestResearchesBlogs(data.data || []);
                setLatestResearchesTotal(data.total || 0);
                return;
              }
            }
          } catch (urlError) {
            continue;
          }
        }
      }

      setLatestResearchesBlogs([]);
      setLatestResearchesTotal(0);
    } catch (error) {
      setLatestResearchesBlogs([]);
      setLatestResearchesTotal(0);
    } finally {
      setLatestResearchesLoading(false);
    }
  };

  const fetchCategoryBlogs = async (categoryId: string, page: number = 1, limit: number = 10): Promise<void> => {
    const cacheKey = `category_blogs_${categoryId}_${page}_${limit}`;

    const cachedData = getCachedData(cacheKey);
    if (cachedData) {
      setCategoryBlogsLoading(false);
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
            const response = await fetch(url, {
              cache: 'no-store',
              headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
              },
            });

            if (response.ok) {
              const contentType = response.headers.get('content-type');
              if (contentType && contentType.includes('application/json')) {
                const data: ApiResponse<Blog[]> = await response.json();

                const blogs = data.data || [];
                const total = data.total || 0;

                setCachedData(cacheKey, { blogs, total });

                setCategoryBlogs(blogs);
                setCategoryBlogsPagination({
                  page,
                  limit,
                  total
                });
                return;
              }
            }
          } catch (urlError) {
            continue;
          }
        }
      }

      setCategoryBlogs([]);
      setCategoryBlogsPagination({
        page,
        limit,
        total: undefined,
      });
    } catch (error) {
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

  const fetchRecentBlogs = async (categoryId: string | null = null, page: number = 1, limit: number = 10): Promise<void> => {
    const cacheKey = `recent_blogs_${categoryId || 'all'}_${page}_${limit}`;

    const cachedData = getCachedData(cacheKey);
    if (cachedData) {
      setRecentBlogsLoading(false);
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
            const timeoutId = setTimeout(() => controller.abort(), 3000);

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
                    setCachedData(cacheKey, { blogs, total });

                    setRecentBlogs(blogs);
                    setRecentBlogsTotal(total);
                    return;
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

      setRecentBlogs([]);
      setRecentBlogsTotal(0);
    } catch (error) {
      setRecentBlogs([]);
      setRecentBlogsTotal(0);
    } finally {
      setRecentBlogsLoading(false);
    }
  };

  const truncateText = useCallback((text: string, maxLength: number): string => {
    return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
  }, []);

  useEffect(() => {
    if (selectedCategory !== 'all') {
      setRecentBlogsPage(1);
    }

    if (recentBlogsPage > 1) {
      fetchRecentBlogs(selectedCategory, recentBlogsPage, 10);
    }
  }, [recentBlogsPage, selectedCategory]);

  useEffect(() => {
    if (latestResearchesPage > 1 && contentType === 'latest-researches') {
      fetchLatestResearches(latestResearchesPage, 10, selectedCategoryData?._id);
    }
  }, [latestResearchesPage, contentType, selectedCategoryData]);

  useEffect(() => {
    if (categoryBlogsPagination.page > 1 && contentType === 'category-specific' && selectedCategoryData) {
      fetchCategoryBlogs(selectedCategoryData._id, categoryBlogsPagination.page, 10);
    }
  }, [categoryBlogsPagination.page, contentType, selectedCategoryData]);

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

    const btns = scrollRef.current.querySelectorAll('.blog-header-menu-btn');
    if (!btns.length) return;

    const itemWidth = (btns[0] as HTMLElement)?.offsetWidth || 0;
    const gapWidth = 17;

    const scrollAmount = itemWidth + gapWidth;

    if (dir === 'right') {
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    } else {
      scrollRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
  };

  const formatDate = useCallback((dateString: string): string => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC'
      };
      return date.toLocaleDateString('en-US', options);
    } catch (error) {
      return '';
    }
  }, []);

  const fetchLeafCategoryBlogs = async (categoryId: string, subCategoryId: string, leafCategoryId: string): Promise<void> => {
    const cacheKey = `leaf_category_blogs_${categoryId}_${subCategoryId}_${leafCategoryId}`;

    const cachedData = getCachedData(cacheKey);
    if (cachedData) {
      setLeafCategoryBlogsLoading(false);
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
            const response = await fetch(url, {
              cache: 'no-store',
              headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
              },
            });

            if (response.ok) {
              const contentType = response.headers.get('content-type');
              if (contentType && contentType.includes('application/json')) {
                const data: ApiResponse<Blog[]> = await response.json();

                blogData = data.data || [];
                blogsFound = true;
                break;
              }
            }
          } catch (urlError) {
            continue;
          }
        }
        if (blogsFound) break;
      }

      if (!blogsFound || !blogData || blogData.length === 0) {
        setOpenMenuCatId(null);
        setActiveMenuSub(null);
        setActiveMenuLeaf(null);
        setContentType('category-specific');

        setSelectedCategoryData(categoriesData.find(cat => cat._id === categoryId) || null);
        setSelectedSubcategoryData(
          categoriesData
            .find(cat => cat._id === categoryId)
            ?.subcategories?.find(sub => sub._id === subCategoryId) || null
        );

        fetchSubcategoryBlogs(categoryId, subCategoryId, 1, 10);
        return;
      }

      setCachedData(cacheKey, { blogs: blogData });

      setLeafCategoryBlogs(blogData);

      setSelectedLeafCategoryData(
        categoriesData
          .find(cat => cat._id === categoryId)
          ?.subcategories?.find(sub => sub._id === subCategoryId)
          ?.leafCategories?.find(leaf => leaf._id === leafCategoryId) || null
      );
    } catch (error) {
      setLeafCategoryBlogs([]);
    } finally {
      setLeafCategoryBlogsLoading(false);
    }
  };

  const handleDropdownOpen = (catId: string, btnRef: { current: HTMLButtonElement | null }): void => {
    if (openMenuCatId === catId) {
      setOpenMenuCatId(null);
      setActiveMenuSub(null);
      setActiveMenuLeaf(null);
      return;
    }

    setOpenMenuCatId(catId);
    setActiveMenuSub(null);
    setActiveMenuLeaf(null);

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
      setIsMobileMenuOpen(false);
      setContentType('category-specific');
      setSelectedCategoryData(selectedMobileCategory);
      setSelectedSubcategoryData(subcategory);
      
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


  const handleLatestResearchesPageChange = (pageNumber: number): void => {
    setLatestResearchesPage(pageNumber);
    fetchLatestResearches(pageNumber, 10, selectedCategoryData?._id);
  };

  const handleCategoryClick = async (category: Category): Promise<void> => {
    setOpenMenuCatId(null);
    setActiveMenuSub(null);
    setActiveMenuLeaf(null);

    if (!category.subcategories || category.subcategories.length === 0) {
      setContentType('category-specific');
      setSelectedCategoryData(category);
      setSelectedCategory(category._id);
      setSelectedSubcategoryData(null);
      setSelectedLeafCategoryData(null);

      const params = new URLSearchParams();
      params.set('category', category._id);
      router.push(`/blogs?${params.toString()}`);

      fetchCategoryBlogs(category._id, 1, 10);
    }
  };

  const fetchMobileLeafCategoryBlogs = async (categoryId: string, subCategoryId: string, leafCategoryId: string): Promise<void> => {
    setMobileBlogsLoading(true);
    try {
      const response = await fetch(
        `${cmsBaseDomain}/post?page=1&limit=10&category=${categoryId}&subCategory=${subCategoryId}&leafCategory=${leafCategoryId}&isRecommended=true`
      );
      const data: ApiResponse<Blog[]> = await response.json();

      if (!data.data || data.data.length === 0) {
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
      setMobileBlogs([]);
    } finally {
      setMobileBlogsLoading(false);
    }
  };

  const handleMobileSearch = (query: string): void => {
    setSearchQuery(query);

    const trimmedQuery = query.trim().toLowerCase();

    if (!trimmedQuery) {
      setSearchResults([]);
      setMobileMenuView('categories');
      return;
    }

    const matches = categoriesData.filter(
      (cat) => cat && typeof cat.name === 'string' && cat.name.toLowerCase().includes(trimmedQuery)
    );

    setSearchResults(matches);
    setMobileMenuView(matches.length > 0 ? 'search-results' : 'no-results');
  };
  const fetchSubcategoryBlogs = async (categoryId: string, subcategoryId: string, page: number = 1, limit: number = 10): Promise<void> => {
    const cacheKey = `subcategory_blogs_${categoryId}_${subcategoryId}_${page}_${limit}`;

    const cachedData = getCachedData(cacheKey);
    if (cachedData) {
      setCategoryBlogsLoading(false);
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
            const response = await fetch(url, {
              cache: 'no-store',
              headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
              },
            });

            if (response.ok) {
              const contentType = response.headers.get('content-type');
              if (contentType && contentType.includes('application/json')) {
                const data: ApiResponse<Blog[]> = await response.json();

                const blogs = data.data || [];
                const total = data.total || 0;

                setCachedData(cacheKey, { blogs, total });

                setCategoryBlogs(blogs);
                setCategoryBlogsPagination({
                  page,
                  limit,
                  total
                });
                return;
              }
            }
          } catch (urlError) {
            continue;
          }
        }
      }

      setCategoryBlogs([]);
      setCategoryBlogsPagination({
        page: 1,
        limit: 10,
        total: undefined,
      });
    } catch (error) {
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
  }, []);

  return (
    <>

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
            <Image src={'/psychotherapy-counselling/psychotherapy-counselling/images/Arrow_Left.svg'} alt="arrow-left" width={24} height={24} unoptimized />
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
                          <Image src={'/psychotherapy-counselling/psychotherapy-counselling/images/dropdown_blog.svg'} alt="arrow-down" width={16} height={16} unoptimized />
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
                                            Read Article <Image src={'/psychotherapy-counselling/psychotherapy-counselling/images/img_readArticle.svg'} style={{ marginLeft: '5px' }} alt="" width={16} height={16} unoptimized />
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
                                        See all Blogs <Image src={'/psychotherapy-counselling/psychotherapy-counselling/images/Arrow_Right.svg'} alt="" width={16} height={16} unoptimized />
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
                                        Read Article <Image src={'/psychotherapy-counselling/psychotherapy-counselling/images/img_readArticle.svg'} style={{ marginLeft: '5px' }} alt="" width={16} height={16} unoptimized />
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
                                    See all Blogs <Image src={'/psychotherapy-counselling/psychotherapy-counselling/images/Arrow_Right.svg'} alt="" width={16} height={16} unoptimized />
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
            <Image src={'/psychotherapy-counselling/psychotherapy-counselling/images/Arrow_Right.svg'} alt="arrow-right" width={24} height={24} unoptimized />
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="blog-header-menu-mobile">
        <button className="blog-header-menu-mobile-btn" onClick={handleMobileMenuOpen}>
          All category <span className="dropdown-arrow"><Image src={'/psychotherapy-counselling/psychotherapy-counselling/images/dropdown_blog.svg'} alt="arrow-down" width={16} height={16} unoptimized /></span>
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
                          See all blogs <Image src={'/psychotherapy-counselling/psychotherapy-counselling/images/Arrow_Right.svg'} alt="" width={16} height={16} unoptimized />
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
            src="/psychotherapy-counselling/psychotherapy-counselling/images/blog_desktop.svg"
            alt="Yoga Resources and insights"
            className="blog-hero-bg-image blog-hero-bg-desktop"
            priority
            width={1920}
            height={260}
            fetchPriority="high"
            unoptimized={false}
          />
          <Image
            src="/psychotherapy-counselling/psychotherapy-counselling/images/blog_mobile.svg"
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
            <Image src={'/psychotherapy-counselling/psychotherapy-counselling/images/blog_icon_inner.svg'} alt="" width={16} height={16} unoptimized />
            <span>{selectedCategoryData?.name}</span>
            {selectedSubcategoryData && (
              <>
                <Image src={'/psychotherapy-counselling/psychotherapy-counselling/images/blog_icon_inner.svg'} alt="" width={16} height={16} unoptimized />
                <span>{selectedSubcategoryData.name}</span>
              </>
            )}
            {selectedLeafCategoryData && (
              <>
                <Image src={'/psychotherapy-counselling/psychotherapy-counselling/images/blog_icon_inner.svg'} alt="" width={16} height={16} unoptimized />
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
            <Image src={'/psychotherapy-counselling/psychotherapy-counselling/images/blog_icon_inner.svg'} alt="" width={16} height={16} unoptimized />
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