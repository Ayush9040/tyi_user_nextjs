// API for fetching signature offerings
const SIGNATURE_OFFERING_API_URL =
  "https://tyi-test.theyogainstitute.org/cms-redis-api/v1/featuredItems/2/user/itemList";

// Interface for API response item
interface ApiItem {
  _id?: string;
  id?: string | number;
  title?: string;
  name?: string;
  desc?: string; // API uses 'desc' not 'description'
  description?: string;
  thumbImage?: string; // Desktop image
  thumbImageMobile?: string; // Mobile image
  icon?: string;
  iconUrl?: string;
  image?: string;
  imageUrl?: string;
  featuredImage?: string;
  slug?: string; // Link URL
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

// Interface for signature offering item
export interface SignatureOfferingItem {
  id: number;
  title: string;
  description: string;
  iconBg: string;
  icon: string;
  image: string; // Desktop image
  imageMobile: string; // Mobile image
  link: string; // Link URL from slug
  buttonText?: string;
}

// Default icon background colors (cycling through available colors)
const defaultIconBgs = ['#ECF0F3', '#F3E5F5', '#F9FBE7', '#FBE9E7', '#F1F8E9'];

// Default icon fallback
const defaultIcon = '/assets/signature-offering/icon-7-day-camp.svg';

// Default image fallback
const defaultImage = '/assets/signature-offering/main-image.png';

// Transform API data to signature offering format
const transformApiData = (apiItems: ApiItem[]): SignatureOfferingItem[] => {
  return apiItems.slice(0, 5).map((item, index) => {
    // Extract title from various possible fields
    const title = item.title || item.name || `Item ${index + 1}`;
    
    // Extract description - API uses 'desc' field
    const description = item.desc || item.description || '';
    
    // Extract icon URL (keep default for now as API doesn't provide icons)
    const icon = item.icon || item.iconUrl || defaultIcon;
    
    // Extract images - thumbImage for desktop, thumbImageMobile for mobile
    const image = item.thumbImage || item.image || item.imageUrl || item.featuredImage || defaultImage;
    const imageMobile = item.thumbImageMobile || item.thumbImage || item.image || item.imageUrl || item.featuredImage || defaultImage;
    
    // Extract link from slug
    const link = item.slug || '/courses';
    
    // Extract button text
    const buttonText = item.buttonText || item.ctaText || 'Learn more';
    
    // Use cycling background colors
    const iconBg = defaultIconBgs[index % defaultIconBgs.length];
    
    // Use item ID or generate one from _id
    const id = typeof item.id === 'number' ? item.id : (item._id ? parseInt(item._id.slice(-8), 16) % 100000 : index + 1);
    
    return {
      id,
      title,
      description,
      iconBg,
      icon,
      image, // Desktop image
      imageMobile, // Mobile image
      link,
      buttonText,
    };
  });
};

// Extract items from API response
const extractItems = (payload: ApiResponse | any): ApiItem[] => {
  if (!payload) return [];

  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload.data)) return payload.data;
  if (Array.isArray(payload.items)) return payload.items;
  if (payload.data && typeof payload.data === 'object' && 'data' in payload.data && Array.isArray((payload.data as any).data)) {
    return (payload.data as any).data;
  }

  return [];
};

// Fetch signature offerings from API
export const fetchSignatureOfferings = async (): Promise<SignatureOfferingItem[]> => {
  try {
    const response = await fetch(SIGNATURE_OFFERING_API_URL, {
      headers: {
        Accept: "application/json",
      },
      next: {
        revalidate: 60, // Revalidate every 60 seconds
      },
    });

    if (!response.ok) {
      console.warn("Signature Offering API returned non-200 status", response.status);
      return [];
    }

    const payload = (await response.json()) as ApiResponse;
    const items = extractItems(payload)
      .filter(Boolean)
      .slice(0, 5); // Limit to first 5 items

    return items.map((item, index) => {
      // Transform each item
      const title = item.title || item.name || `Item ${index + 1}`;
      const description = item.desc || item.description || '';
      const icon = item.icon || item.iconUrl || defaultIcon;
      const image = item.thumbImage || item.image || item.imageUrl || item.featuredImage || defaultImage;
      const imageMobile = item.thumbImageMobile || item.thumbImage || item.image || item.imageUrl || item.featuredImage || defaultImage;
      const link = item.slug || '/courses';
      const buttonText = item.buttonText || item.ctaText || 'Learn more';
      const iconBg = defaultIconBgs[index % defaultIconBgs.length];
      const id = typeof item.id === 'number' ? item.id : (item._id ? parseInt(item._id.slice(-8), 16) % 100000 : index + 1);

      return {
        id,
        title,
        description,
        iconBg,
        icon,
        image,
        imageMobile,
        link,
        buttonText,
      };
    });
  } catch (error) {
    console.warn("Failed to fetch signature offerings", error);
    return [];
  }
};

