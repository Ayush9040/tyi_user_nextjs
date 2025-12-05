// API for fetching what's new items
const WHATS_NEW_API_URL =
  "https://tyi-test.theyogainstitute.org/cms-redis-api/v1/featuredItems/1/user/itemList";

// Interface for API response item
interface ApiItem {
  _id?: string;
  id?: string | number;
  title?: string;
  name?: string;
  desc?: string;
  description?: string;
  thumbImage?: string;
  thumbImageMobile?: string;
  image?: string;
  imageUrl?: string;
  featuredImage?: string;
  slug?: string;
  buttonText?: string;
  ctaText?: string;
  [key: string]: any;
}

interface ApiResponse {
  success?: boolean;
  data?: ApiItem[];
  items?: ApiItem[];
  [key: string]: any;
}

// Interface for what's new card
export interface WhatsNewCard {
  id: number;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaText: string;
  ctaLink: string;
  cardBg?: string;
  borderColor?: string;
}

// Default image fallback
const defaultImage = '/assets/whats-new/card-1-image.png';

// Extract items from API response (matching blog-section pattern)
const extractItems = (payload: ApiResponse | any): ApiItem[] => {
  if (!payload) return [];

  if (Array.isArray(payload)) return payload;
  if (Array.isArray((payload as ApiResponse).data)) return (payload as ApiResponse).data as ApiItem[];
  if (Array.isArray((payload as ApiResponse).items)) return (payload as ApiResponse).items as ApiItem[];

  if (payload?.data?.data && Array.isArray(payload.data.data)) {
    return payload.data.data;
  }

  return [];
};

// Fetch what's new items from API
export const fetchWhatsNewItems = async (): Promise<WhatsNewCard[]> => {
  try {
    const response = await fetch(WHATS_NEW_API_URL, {
      headers: {
        Accept: "application/json",
      },
      next: {
        revalidate: 1800, // Revalidate every 30 minutes (matching blog-section)
      },
    });

    if (!response.ok) {
      console.warn("What's New API returned non-200 status", response.status);
      return [];
    }

    const payload = (await response.json()) as ApiResponse;
    const items = extractItems(payload)
      .filter(Boolean)
      .filter((item) => item && (item.title || item.name)); // Filter out invalid items

    return items.map((item, index) => {
      // Transform each item
      const title = item.title || item.name || `Item ${index + 1}`;
      const description = item.desc || item.description || '';
      const image = item.thumbImage || item.image || item.imageUrl || item.featuredImage || defaultImage;
      const imageAlt = title;
      const ctaText = item.buttonText || item.ctaText || 'Explore in detail';
      const ctaLink = item.slug || '/courses';
      const id = typeof item.id === 'number' ? item.id : (item._id ? parseInt(item._id.slice(-8), 16) % 100000 : index + 1);

      return {
        id,
        title,
        description,
        image,
        imageAlt,
        ctaText,
        ctaLink,
      };
    });
  } catch (error) {
    console.warn("Failed to fetch what's new items", error);
    return [];
  }
};

