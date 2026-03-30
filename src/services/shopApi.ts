export interface ShopProduct {
  id: string | number;
  categoryId?: string;
  title: string;
  desc: string;
  price: number;
  image: string;
  featured?: boolean;
  bestSelling?: boolean;
  category: string;
  type: 'book' | 'tshirt' | 'trackpants' | 'bag' | 'diary' | 'folder' | 'other';
  stock: number;
  sizes?: string[];
  colors?: string[];
  gallery?: string[];
  group?: 'bestSellerBooks' | 'newReleases' | 'popularProducts' | 'instituteRecommended';
  special?: boolean;
  variants?: any[]; // Store raw variants for ID lookup
  productVariantId?: string; // For products with a single variant or selected variant
  weight?: number; // Weight in grams (from API product.weight or variant.attributes.weight)
}

// Validates that a string is a usable image URL for next/image
function isValidImageUrl(url: unknown): url is string {
  return typeof url === 'string' && url.length > 0 && (url.startsWith('/') || url.startsWith('http') || url.startsWith('data:'));
}

const FALLBACK_IMAGE = '/assets/header/shop-icon.svg';

function mapToShopProduct(item: any): ShopProduct {
  const categoryName = item.categoryId?.name || '';
  
  // Map category name to type
  let type: ShopProduct['type'] = 'other';
  if (categoryName.toUpperCase() === 'BOOKS') type = 'book';
  else if (categoryName.toUpperCase().includes('T-SHIRT')) type = 'tshirt';
  else if (categoryName.toUpperCase().includes('BAG')) type = 'bag';

  // Normalize category name dynamically — no hardcoded list
  // Converts API names like "BOOKS", "T-SHIRTS", "MAT BAGS" to title case
  const normalizedCategory = categoryName
    .split(/[\s_-]+/)
    .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ')
    // Handle special cases like "T Shirts" → "T-Shirts"
    .replace(/^T Shirt/i, 'T-Shirt')
    .replace(/T Shirts/i, 'T-Shirts');

  // Extract sizes and colors from variants
  const variants = item.variants || [];
  const sizes = Array.from(new Set(variants.map((v: any) => v.attributes?.size).filter(Boolean))) as string[];
  const colors = Array.from(new Set(variants.map((v: any) => v.attributes?.color).filter(Boolean))) as string[];
  // Filter gallery images — only keep valid URLs
  const rawGallery = Array.from(new Set(variants.flatMap((v: any) => v.image).filter(Boolean))) as string[];
  const gallery = rawGallery.filter(isValidImageUrl);

  // Validate main image URL — pick first valid source or use fallback
  const candidates = [item.productThumbnail, ...(item.productImage || [])];
  const finalImage = candidates.find(isValidImageUrl) || FALLBACK_IMAGE;

  // Extract weight: product-level weight (in grams), fallback to first variant's weight
  const productWeight = Number(item.weight) || 0;
  const firstVariantWeight = Number(variants[0]?.attributes?.weight) || 0;
  const weight = productWeight || firstVariantWeight || 0;

  return {
    id: item._id,
    categoryId: item.categoryId?._id,
    title: item.name || 'Untitled Product',
    desc: item.description || '',
    price: item.prices?.INR?.priceAfterDiscount || 
           item.prices?.INR?.price || 
           item.prices?.INR?.mrp || 
           item.prices?.INR?.discountedPrice || 
           item.variants?.[0]?.prices?.INR?.priceAfterDiscount ||
           item.variants?.[0]?.prices?.INR?.price ||
           0,
    image: finalImage,
    category: normalizedCategory,
    type: type,
    stock: item.stock || 0,
    sizes: sizes.length > 0 ? sizes : undefined,
    colors: colors.length > 0 ? colors : undefined,
    gallery: gallery.length > 0 ? gallery : undefined,
    featured: item.isPublished,
    group: item.categoryId?.name === 'BOOKS' ? 'bestSellerBooks' : 'popularProducts',
    special: item.isBestSeller || item.isSpecial,
    variants: item.variants,
    weight,
  };
}

export async function fetchShopProducts(limit: number = 12, page: number = 1): Promise<ShopProduct[]> {
  try {
    const res = await fetch(`https://tyi-test.theyogainstitute.org/v2/ecom-api/v1/product/products/list?limit=${limit}&page=${page}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error('Failed to fetch products');
    }

    const json = await res.json();
    if (!json.success || !Array.isArray(json.data)) {
      return [];
    }

    return json.data.map(mapToShopProduct);
  } catch (error) {
    console.error("Error fetching shop products:", error);
    return [];
  }
}

export async function fetchProductsByCategoryId(categoryId: string, limit: number = 10, page: number = 1): Promise<ShopProduct[]> {
  try {
    const res = await fetch(`https://tyi-test.theyogainstitute.org/v2/ecom-api/v1/product/productsByCategoryId/${categoryId}?limit=${limit}&page=${page}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch products for category ${categoryId}`);
    }

    const json = await res.json();
    if (!json.success || !Array.isArray(json.data)) {
      return [];
    }

    return json.data.map(mapToShopProduct);
  } catch (error) {
    console.error(`Error fetching products for category ${categoryId}:`, error);
    return [];
  }
}


