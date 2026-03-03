export interface ShopProduct {
  id: number;
  title: string;
  desc: string;
  price: number;
  image: string;
  featured?: boolean;
  bestSelling?: boolean;
  category: 'Books' | 'T-Shirts' | 'Track Pants' | 'Bags' | 'Mat Bags' | 'Diaries' | 'Folder';
  type: 'book' | 'tshirt' | 'trackpants' | 'bag' | 'diary' | 'folder';
  stock: number;
  sizes?: string[];
  colors?: string[];
  group?: 'bestSellerBooks' | 'newReleases' | 'popularProducts' | 'instituteRecommended';
  special?: boolean;
}

type FetchProductsResponse = {
  products: ShopProduct[];
};

export async function fetchShopProducts(): Promise<ShopProduct[]> {
  const res = await fetch('/api/shop/products', {
    method: 'GET',
    headers: {
      'Accept': 'application/json',
    },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch products');
  }

  const data = (await res.json()) as FetchProductsResponse | ShopProduct[];

  if (Array.isArray(data)) {
    return data;
  }

  return data.products;
}

