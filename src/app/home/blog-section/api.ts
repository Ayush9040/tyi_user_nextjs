import { BlogApiResponse, BlogPost } from "./types";

const BLOG_API_URL =
  "https://tyi-test.theyogainstitute.org/cms-redis-api/v1/post?page=1&limit=10";

const FALLBACK_IMAGE = "/assets/blog/blog-card-placeholder.svg";

const sanitizeImage = (value?: string): string => {
  if (!value) return FALLBACK_IMAGE;
  if (value.startsWith("//")) {
    return `https:${value}`;
  }
  return value;
};

const normalizeBlogPost = (raw: any, index: number): BlogPost => {
  const thumbnailImage = sanitizeImage(raw?.thumbnailImage);
  const featuredImage = sanitizeImage(
    raw?.featured_image ||
    raw?.featuredImage ||
    raw?.coverImage ||
    raw?.image ||
    raw?.mediaUrl ||
    raw?.featuredImageUrl ||
    raw?.thumbnailImage
  );

  const title = raw?.title?.trim()?.length
    ? raw.title
    : "Untitled blog post";

  return {
    id: raw?._id || raw?.id || `blog-${index}`,
    title,
    slug: raw?.slug || raw?._id || "",
    featuredImage,
    thumbnailImage,
    excerpt: raw?.excerpt || raw?.meta_description || "",
  };
};

const extractPosts = (payload: BlogApiResponse | any): any[] => {
  if (!payload) return [];

  if (Array.isArray(payload)) return payload;
  if (Array.isArray((payload as BlogApiResponse).data))
    return (payload as BlogApiResponse).data as any[];
  if (Array.isArray((payload as BlogApiResponse).posts))
    return (payload as BlogApiResponse).posts as any[];
  if (Array.isArray((payload as BlogApiResponse).result))
    return (payload as BlogApiResponse).result as any[];

  if (payload?.data?.data && Array.isArray(payload.data.data)) {
    return payload.data.data;
  }

  return [];
};

export const fetchBlogPosts = async (
  limit = 4
): Promise<BlogPost[]> => {
  try {
    const response = await fetch(BLOG_API_URL, {
      headers: {
        Accept: "application/json",
      },
      next: {
        revalidate: 1800,
      },
    });

    if (!response.ok) {
      console.warn("Blog API returned non-200 status", response.status);
      return [];
    }

    console.log("Blog API response", response);

    const payload = (await response.json()) as BlogApiResponse;
    const items = extractPosts(payload)
      .filter(Boolean)
      .slice(0, limit);

    return items.map((item, index) =>
      normalizeBlogPost(item, index)
    );
  } catch (error) {
    console.warn("Failed to fetch blog posts", error);
    return [];
  }
};

