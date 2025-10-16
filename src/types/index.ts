// Global type definitions for the Next.js application

export interface PageProps {
  params?: { [key: string]: string | string[] | undefined };
  searchParams?: { [key: string]: string | string[] | undefined };
}

export interface LayoutProps {
  children: React.ReactNode;
}

// CMS Blog API response types
export interface CMSBlogTag {
  _id: string;
  objectType: string; // e.g., 'TAG' | 'CATEGORY'
  isDisabled?: boolean;
  name: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
  __v?: number;
}

export interface CMSBlogData {
  _id: string;
  title: string;
  slug: string;
  content: string; // HTML string
  sections?: Array<{ title: string; content: string; _id: string }>;
  excerpt?: string;
  commentStatus?: boolean;
  meta?: string; // raw HTML meta tags string
  altTag?: string;
  categories?: Array<{
    _id: string;
    name: string;
    slug?: string;
  }>;
  subcategories?: unknown[];
  leafcategories?: unknown[];
  author?: Array<{
    _id: string;
    name: string;
    profilePicture?: string;
    desc?: string;
  }>;
  tags?: CMSBlogTag[];
  coverImage?: string;
  comments?: Array<{
    _id: string;
    content: string;
    createdAt: string;
    user: {
      name: string;
      image?: string;
      location?: string;
    };
  }>;
  isDisabled?: boolean;
  isPublished?: boolean;
  isFeature?: boolean;
  isPopular?: boolean;
  timeDuration?: string; // e.g., "5 minutes"
  createdAt?: string;
  updatedAt?: string;
  __v?: number;
}

export interface CMSBlogResponse {
  success: boolean;
  type: 'BLOG' | string;
  data: CMSBlogData;
}

// Blog-related types
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  tags: string[];
  featuredImage?: string;
  readTime?: number; // in minutes
}

// Add more custom types as needed for your application
