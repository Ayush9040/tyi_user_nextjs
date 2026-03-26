export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  featuredImage: string;
  thumbnailImage?: string; // Added this
  excerpt?: string;
}

export interface BlogApiResponse {
  data?: unknown;
  posts?: unknown;
  result?: unknown;
  count?: number;
  total?: number;
  success?: boolean;
}

