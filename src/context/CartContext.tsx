"use client";
import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo, useCallback } from 'react';
import { toast } from 'react-hot-toast';

export interface CartItem {
    id: number | string;
    variantId?: string; // Re-added to support API requirements
    title: string;
    price: string | number;
    image: string;
    quantity: number;
    category?: string;
    type?: string;
    size?: string;
    color?: string;
    weight?: number; // Weight in grams (from product.weight or variant.attributes.weight)
}

interface CartContextType {
    cartItems: CartItem[];
    addToCart: (item: any, quantity?: number) => Promise<void>;
    removeFromCart: (item: any) => Promise<void>;
    updateQuantity: (item: any, quantity: number) => Promise<void>;
    clearCart: () => void;
    cartCount: number; // For Total Quantity
    cartTotal: number; // Subtotal
    shippingAmount: number;
    grandTotal: number;
    totalQty: number; // Sum of all quantities
    cartId: string | null;
    isSyncing: boolean;
}

/** 
 * REQUIREMENT 8: mapCartItems function 
 * Handles Case A (Variant) and Case B (No variant)
 */
const mapCartItems = (items: any[]): CartItem[] => {
    return (items || []).map((apiItem: any) => {
        const p = apiItem.productId;
        const v = apiItem.productVariantId;
        
        // Pick the correct variant if missing but variants exist (Requirement 2)
        let resolvedVariant = v;
        
        // If v is a string ID, try to find the full variant object in p.variants
        if (typeof v === 'string' && p?.variants) {
            resolvedVariant = p.variants.find((vr: any) => vr._id === v || vr.id === v) || v;
        }
        
        if (!v && p?.variants?.length > 0) {
            resolvedVariant = p.variants[0];
        }

        // REQUIREMENT 1 & 7 & 9: Price Handling
        let price = 0;
        if (resolvedVariant && typeof resolvedVariant === 'object') {
            price = resolvedVariant.prices?.INR?.priceAfterDiscount || resolvedVariant.price || p?.price || 0;
        } else {
            price = p?.price || 0;
        }

        // Final fallback if price is still 0 (e.g. priceAfterDiscount was literally 0)
        if (!price || price === 0) {
             const variantObj = (typeof resolvedVariant === 'object' ? resolvedVariant : null);
             price = variantObj?.price || p?.price || 0;
        }

        const q = Number(apiItem.quantity || (apiItem as any).qty || 1);
        const itemPrice = apiItem.price || p?.prices?.INR?.priceAfterDiscount || p?.prices?.INR?.price || 0;
        const vId = resolvedVariant?._id || resolvedVariant?.id || resolvedVariant;

        // Extract weight: variant weight takes priority, then product weight
        // Normalize weight to grams: if weight is very small (e.g., < 20), assume it's in KG and convert to grams
        const rawVariantWeight = (resolvedVariant && typeof resolvedVariant === 'object')
            ? Number(resolvedVariant.attributes?.weight || resolvedVariant.weight) || 0
            : 0;
        const rawProductWeight = Number(p?.weight) || 0;
        let itemWeight = rawVariantWeight || rawProductWeight;
        
        // KG to Grams conversion heuristic: If weight > 0 and < 20, assume it is KG. 
        // (Most products won't be < 20 grams, and most products won't be > 20 KG)
        if (itemWeight > 0 && itemWeight < 20) {
            itemWeight = itemWeight * 1000;
        }
        
        return {
            id: String(p?._id || p?.id || p),
            variantId: vId ? String(vId) : undefined,
            title: p?.name || p?.title || 'Product',
            price: itemPrice,
            image: apiItem.image || (resolvedVariant && typeof resolvedVariant === 'object' && (Array.isArray(resolvedVariant.image) ? resolvedVariant.image[0] : resolvedVariant.image)) || p?.productThumbnail || (p?.productImage && p.productImage[0]) || '',
            quantity: q,
            size: apiItem.size || resolvedVariant?.attributes?.size,
            color: apiItem.color || resolvedVariant?.attributes?.color,
            category: p?.category,
            type: p?.type,
            weight: itemWeight
        };
    });
};

/** 
 * REQUIREMENT 8: calculateCartTotals 
 * REQUIREMENT 5: Recalculate totalQty
 * Shipping is now calculated based on total weight of items in the cart.
 */

import { getActiveCart, createCart, updateCart, getAuthToken, CartItemPayload } from '@/services/cartApi';
import { useRouter, usePathname } from 'next/navigation';

// Weight-based shipping rate slabs (weight in grams)
const SHIPPING_SLABS = [
    { maxWeight: 500, rate: 50 },     // Up to 500g: ₹50
    { maxWeight: 1000, rate: 80 },    // 501g - 1kg: ₹80
    { maxWeight: 2000, rate: 100 },   // 1kg - 2kg: ₹100
    { maxWeight: 5000, rate: 150 },   // 2kg - 5kg: ₹150
    { maxWeight: Infinity, rate: 200 } // Above 5kg: ₹200
];

const DEFAULT_SHIPPING = 50; // Minimum shipping charge fallback
const FREE_SHIPPING_THRESHOLD = 5000; // Free shipping above ₹5000 subtotal

/**
 * Calculate shipping based on total weight of cart items.
 * Uses weight-based slab rates.
 */
const calculateShippingByWeight = (items: CartItem[]): number => {
    const totalWeight = items.reduce((sum, item) => {
        const w = Number(item.weight) || 0;
        const q = Number(item.quantity) || 1;
        return sum + (w * q);
    }, 0);

    console.log(`[CartContext] Total weight calculation:`, {
        totalWeight,
        items: items.map(i => ({ title: i.title, weight: i.weight, qty: i.quantity }))
    });

    // If no weights are found or total is 0, but we have items, use default shipping
    if (totalWeight === 0 && items.length > 0) {
        return DEFAULT_SHIPPING;
    }

    // Find the appropriate slab
    for (const slab of SHIPPING_SLABS) {
        if (totalWeight <= slab.maxWeight) {
            return slab.rate;
        }
    }

    return SHIPPING_SLABS[SHIPPING_SLABS.length - 1].rate;
};

const calculateCartTotals = (items: CartItem[], shippingFromApi: number = 0) => {
    const subtotal = items.reduce((sum, item) => {
        const p = typeof item.price === 'number' ? item.price : parseFloat(String(item.price).replace(/[₹,]/g, '')) || 0;
        return sum + (p * (Number(item.quantity) || 0));
    }, 0);
    
    const totalQty = items.reduce((sum, item) => {
        const q = Number(item.quantity || (item as any).qty || 0);
        return sum + (isNaN(q) ? 0 : q);
    }, 0);

    // Weight-based shipping calculation
    const weightBasedShipping = calculateShippingByWeight(items);

    // Prefer API shipping if available, otherwise use weight-based calculation
    let actualShipping = shippingFromApi > 0 ? shippingFromApi : weightBasedShipping;
    
    // Free shipping for high-value orders
    if (subtotal >= FREE_SHIPPING_THRESHOLD && items.length > 0) {
        actualShipping = 0;
    }

    // Safety check: if items exist but subtotal is 0, still apply shipping
    if (items.length > 0 && subtotal === 0) {
        actualShipping = DEFAULT_SHIPPING;
    }

    // If no items, no shipping
    if (items.length === 0) {
        actualShipping = 0;
    }

    const grandTotal = subtotal + actualShipping;

    return {
        subtotal,
        totalQty,
        shipping: actualShipping,
        grandTotal
    };
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const router = useRouter();
    const pathname = usePathname();
    const [cartItems, setCartItems] = useState<CartItem[]>(() => {
        if (typeof window === 'undefined') return [];
        // Only load if token exists
        const token = typeof window !== 'undefined' ? (
             localStorage.getItem('accessToken') ||
             localStorage.getItem('authorizationToken') ||
             localStorage.getItem('AuthorizationToken')
        ) : null;
        
        if (!token) return [];
        const savedCart = localStorage.getItem('tyi-cart');
        try {
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (e) {
            return [];
        }
    });
    const [cartId, setCartId] = useState<string | null>(null);
    const [isSyncing, setIsSyncing] = useState(false);
    const [shippingAmount, setShippingAmount] = useState(0);
    const [apiSubtotal, setApiSubtotal] = useState(0);
    const [apiGrandTotal, setApiGrandTotal] = useState(0);

    const getItemKey = (item: any) => {
        // Robustly handle both API models (_id) and local CartItem (id)
        const id = String(item?.id || item?._id || (typeof item === 'string' ? item : ''));
        const vId = String(item?.variantId || item?.productVariantId || '');
        return `${id}-${vId}-${item.size || ''}-${item.color || ''}`;
    };

    const groupItems = (items: CartItem[]): CartItem[] => {
        const itemMap = new Map<string, CartItem>();
        items.forEach(item => {
            const key = getItemKey(item);
            const existing = itemMap.get(key);
            if (existing) {
                // Return a new object to avoid mutating state references
                itemMap.set(key, { 
                    ...existing, 
                    quantity: Number(existing.quantity) + Number(item.quantity) 
                });
            } else {
                itemMap.set(key, { ...item });
            }
        });
        return Array.from(itemMap.values());
    };

    const ensureAuth = () => {
        const token = getAuthToken();
        if (!token) {
            toast.error("Please login to continue", { id: 'auth-required' });
            router.push(`/sign-in?returnUrl=${encodeURIComponent(pathname)}`);
            return false;
        }
        return true;
    };

    // Load cart from localStorage on mount and fetch from API if logged in
    useEffect(() => {
        const token = getAuthToken();
        
        // If no token, we should NOT have items in the cart (Auth required for Ecommerce)
        if (!token) {
            setCartItems([]);
            setCartId(null);
            localStorage.removeItem('tyi-cart');
            localStorage.removeItem('tyi-cart-id');
            return;
        }

        const savedCart = localStorage.getItem('tyi-cart');
        const savedCartId = localStorage.getItem('tyi-cart-id');

        if (savedCart) {
            try {
                const parsed = JSON.parse(savedCart);
                setCartItems(groupItems(Array.isArray(parsed) ? parsed : []));
            } catch (e) {
                console.error("Failed to parse cart from localStorage", e);
            }
        }
        if (savedCartId) {
            setCartId(savedCartId);
        }

        const fetchApiCart = async () => {
            const token = getAuthToken();
            if (token) {
                try {
                    const apiCart = await getActiveCart();
                    if (apiCart) {
                        setCartId(apiCart._id);
                        localStorage.setItem('tyi-cart-id', apiCart._id);
                        
                        // REQUIREMENT: Handle amounts from API
                        setShippingAmount(Number((apiCart as any).shippingAmount || 0));
                        setApiSubtotal(Number((apiCart as any).subTotal || 0));
                        setApiGrandTotal(Number((apiCart as any).total || (apiCart as any).grandTotal || 0));

                        if (Array.isArray(apiCart.items)) {
                            const mappedItems = mapCartItems(apiCart.items);
                            const sanitized = groupItems(mappedItems);
                            setCartItems(sanitized);
                        } else if (!apiCart.items) {
                            setCartItems([]);
                        }
                    }
                } catch (err: any) {
                    if (err.response?.status === 401) {
                        setCartId(null);
                        localStorage.removeItem('tyi-cart-id');
                    }
                    console.error("Initial cart fetch failed", err);
                }
            }
        };
        fetchApiCart();
    }, []); // Run only once on mount

    // Save cart to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('tyi-cart', JSON.stringify(cartItems));
        if (cartId) {
            localStorage.setItem('tyi-cart-id', cartId);
        }
    }, [cartItems, cartId]);

    const syncToApi = async (items: CartItem[]) => {
        const token = getAuthToken();
        if (!token) return;

        setIsSyncing(true);
        try {
            const payloads: CartItemPayload[] = items.map(item => ({
                productId: String(item.id),
                ...(item.variantId ? { productVariantId: String(item.variantId) } : {}),
                quantity: item.quantity
            }));

            let currentCart = await getActiveCart();
            if (!currentCart) {
                if (payloads.length === 0) return;
                const newCart = await createCart(payloads);
                setCartId(newCart._id);
                setShippingAmount(Number((newCart as any).shippingAmount || 0));
                setApiSubtotal(Number((newCart as any).subTotal || 0));
                setApiGrandTotal(Number((newCart as any).total || (newCart as any).grandTotal || 0));
            } else {
                const updatedCart = await updateCart(currentCart._id, payloads);
                setCartId(updatedCart._id);
                setShippingAmount(Number((updatedCart as any).shippingAmount || 0));
                setApiSubtotal(Number((updatedCart as any).subTotal || 0));
                setApiGrandTotal(Number((updatedCart as any).total || (updatedCart as any).grandTotal || 0));
            }
        } catch (err: any) {
            console.error("Sync to API failed", err);
        } finally {
            setIsSyncing(false);
        }
    };

    // Auto-sync cartItems to API when they change (debounced)
    useEffect(() => {
        // Skip first render (initial load handles it)
        const savedCart = localStorage.getItem('tyi-cart');
        if (!savedCart) return;

        const timer = setTimeout(() => {
            syncToApi(cartItems);
        }, 800);

        return () => clearTimeout(timer);
    }, [cartItems]);

    const parsePrice = (price: string | number): number => {
        if (typeof price === 'number') return price;
        const stringPrice = String(price);
        // Extracts the first numeric sequence (including dots)
        const match = stringPrice.replace(/[₹,]/g, '').match(/[\d.]+/);
        return match ? parseFloat(match[0]) : 0;
    };

    const addToCart = async (product: any, quantity: number = 1) => {
        if (!ensureAuth()) return;

        console.log("[CartContext] Adding to cart:", product.title, "Qty:", quantity);

        const key = getItemKey(product);
        const existingItem = cartItems.find(item => getItemKey(item) === key);
        
        if (existingItem) {
            const currentQty = Number(existingItem.quantity || (existingItem as any).qty || 1);
            const addedQty = Number(quantity || 1);
            const newQty = currentQty + addedQty;
            
            console.log(`[CartContext] Incrementing qty for ${product.title}: ${currentQty} + ${addedQty} = ${newQty}`);
            toast.success('Quantity updated in cart');
            return updateQuantity(existingItem, newQty);
        }

        let itemPrice = product.price;

        // If product has variants, try to resolve the specific price for this variant
        if (product.variants && product.variantId) {
            const variant = product.variants.find((v: any) => String(v._id) === String(product.variantId));
            if (variant) {
                itemPrice = variant.prices?.INR?.priceAfterDiscount || 
                            variant.prices?.INR?.price || 
                            variant.price || 
                            product.price;
                console.log(`[CartContext] Resolved variant price for ${product.title}: ${itemPrice}`);
            }
        }

        // Resolve weight: variant weight > product weight
        let itemWeight = Number(product.weight) || 0;
        if (product.variants && product.variantId) {
            const variant = product.variants.find((v: any) => String(v._id) === String(product.variantId));
            if (variant) {
                const variantWeight = Number(variant.attributes?.weight || variant.weight) || 0;
                if (variantWeight > 0) itemWeight = variantWeight;
            }
        }
        
        // KG to Grams conversion heuristic
        if (itemWeight > 0 && itemWeight < 20) {
            itemWeight = itemWeight * 1000;
        }

        const newItem: CartItem = {
            id: String(product.id || product._id),
            variantId: product.variantId ? String(product.variantId) : undefined,
            title: product.title,
            price: itemPrice,
            image: product.image,
            quantity: Number(quantity) || 1,
            size: product.size,
            color: product.color,
            category: product.category,
            type: product.type,
            weight: itemWeight
        };

        setCartItems(prev => {
            const grouped = groupItems(prev);
            return [...grouped, newItem];
        });
        toast.success('Product added to cart');
    };

    const removeFromCart = async (product: any) => {
        if (!ensureAuth()) return;

        setCartItems(prev => {
            const key = getItemKey(product);
            return prev.filter(item => getItemKey(item) !== key);
        });
        toast.error('Item removed from cart', { id: 'cart-remove' });
    };

    const updateQuantity = async (product: any, quantity: number) => {
        if (!ensureAuth()) return;
        if (quantity < 1) return;

        console.log("[CartContext] Updating quantity for:", product.title, "to:", quantity);

        setCartItems(prev => {
            const grouped = groupItems(prev);
            const key = getItemKey(product);
            return grouped.map(item =>
                getItemKey(item) === key
                    ? { ...item, quantity: Number(quantity) }
                    : item
            );
        });
        toast.success('Cart updated successfully', { id: 'cart-update' });
    };

    const clearCart = () => {
        setCartItems([]);
        if (cartId) {
            updateCart(cartId, []);
        }
    };

    const totals = useMemo(() => {
        // Compute weight-based shipping from local state
        const local = calculateCartTotals(cartItems);
        
        // Use API values for subtotal/total if they exist, otherwise local
        const finalSubtotal = apiSubtotal > 0 ? apiSubtotal : local.subtotal;
        
        // Shipping Logic: 
        // 1. If API provides a shipping amount that is DIFFERENT from our default/placeholder (50), use it.
        // 2. Otherwise, use our calculated weight-based shipping.
        // 3. Free shipping threshold still applies globally.
        let finalShipping = (shippingAmount > 0 && shippingAmount !== 50) ? shippingAmount : local.shipping;

        // Apply free shipping threshold if not already free
        if (finalSubtotal >= FREE_SHIPPING_THRESHOLD && finalSubtotal > 0) {
            finalShipping = 0;
        }

        const finalGrandTotal = apiGrandTotal > 0 ? apiGrandTotal : (finalSubtotal + finalShipping);

        return {
            subtotal: finalSubtotal,
            totalQty: local.totalQty,
            shipping: finalShipping,
            grandTotal: finalGrandTotal
        };
    }, [cartItems, shippingAmount, apiSubtotal, apiGrandTotal]);

    const { subtotal, totalQty, grandTotal, shipping } = totals;

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            cartCount: cartItems.length,
            totalQty,
            cartTotal: subtotal,
            shippingAmount: shipping,
            grandTotal,
            cartId,
            isSyncing
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
