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
    stock?: number;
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
    setPhoneNumber: (phone: string) => void;
    phoneNumber: string;
    currency: 'INR' | 'USD';
    currencySymbol: string;
    formatPrice: (amount: number) => string;
}

/** 
 * REQUIREMENT 8: mapCartItems function 
 * Handles Case A (Variant) and Case B (No variant)
 */
const mapCartItems = (items: any[]): CartItem[] => {
    return (items || []).map((apiItem: any) => {
        const p = apiItem.productId;
        const v = apiItem.productVariantId;
        
        let resolvedVariant = v;
        if (typeof v === 'string' && p?.variants) {
            resolvedVariant = p.variants.find((vr: any) => vr._id === v || vr.id === v) || v;
        }
        
        if (!v && p?.variants?.length > 0) {
            resolvedVariant = p.variants[0];
        }

        // REQUIREMENT: Sync pricing source with shopApi.ts and backend items
        // Priority: apiItem.price (explicit in cart) > priceAfterDiscount > other fields
        let itemPrice = Number(apiItem.price || 0);
        if (itemPrice === 0) {
            if (resolvedVariant && typeof resolvedVariant === 'object') {
                itemPrice = Number(resolvedVariant.prices?.INR?.priceAfterDiscount || resolvedVariant.price || resolvedVariant.prices?.INR?.price || p?.price || 0);
            } else {
                itemPrice = Number(p?.prices?.INR?.priceAfterDiscount || p?.price || 0);
            }
        }

        const q = Number(apiItem.quantity || (apiItem as any).qty || 1);
        const vId = resolvedVariant?._id || resolvedVariant?.id || resolvedVariant;

        // REQUIREMENT 3: Item Weight Source
        // Variant exists -> productVariantId.attributes.weight
        // ELSE -> productId.weight
        let itemWeight = 0;
        if (resolvedVariant && typeof resolvedVariant === 'object') {
            itemWeight = parseWeight(resolvedVariant.attributes?.weight);
        } else {
            itemWeight = parseWeight(p?.weight);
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
            weight: itemWeight,
            stock: Number(p?.stock || (apiItem as any).stock || 0)
        };
    });
};

/**
 * REQUIREMENT 8: Functions to Create
 */

export const getItemWeight = (item: CartItem): number => {
    return Number(item?.weight) || 0;
};

/**
 * Utility to parse weight strings like "500g", "1kg", "0.5kg" into grams (number)
 */
const parseWeight = (weight: any): number => {
    if (weight === null || weight === undefined) return 0;
    const weightStr = String(weight).toLowerCase().replace(/,/g, '').trim();
    if (!weightStr) return 0;

    const numericMatch = weightStr.match(/[\d.]+/);
    if (!numericMatch) return 0;
    
    const value = parseFloat(numericMatch[0]);
    if (isNaN(value)) return 0;

    // Detect KG units
    if (weightStr.includes('kg') || weightStr.includes('kilo')) {
        return value * 1000;
    }
    
    // Heuristic: If no unit is specified and value is < 20, assume KG
    // (Common for users to enter 1 instead of 1000)
    if (!/[a-z]/.test(weightStr) && value > 0 && value < 20) {
        return value * 1000;
    }

    return value; // Default to grams (500, 500g, 500gms)
};

export const calculateTotalWeight = (cartItems: CartItem[]): number => {
    return (cartItems || []).reduce((sum, item) => {
        const weight = getItemWeight(item);
        const qty = Number(item.quantity) || 0;
        return sum + (weight * qty);
    }, 0);
};

export const calculateSubtotal = (cartItems: CartItem[]): number => {
    return (cartItems || []).reduce((sum, item) => {
        const price = typeof item.price === 'number' ? item.price : parseFloat(String(item.price).replace(/[₹,]/g, '')) || 0;
        const qty = Number(item.quantity) || 0;
        return sum + (price * qty);
    }, 0);
};

const FREE_SHIPPING_THRESHOLD = 5000;

export const calculateShipping = (subtotalINR: number, apiShipping?: number, phoneNumber?: string): number => {
    // If subtotal is 0, no shipping should be charged
    if (subtotalINR === 0) return 0;

    // 1. If shipping_charge exists in API response, use it
    if (apiShipping !== undefined && apiShipping !== null && apiShipping > 0) {
        return Number(apiShipping);
    }

    // 2. International Check (Custom logic preserved)
    const isInternational = phoneNumber && phoneNumber.startsWith('+') && !phoneNumber.startsWith('+91');
    if (isInternational) {
        return 2500;
    }

    // 3. Fallback: If subtotal < 500 → shipping = 50, Else → 0
    return subtotalINR < 500 ? 50 : 0;
};

import { getActiveCart, createCart, updateCart, getAuthToken, CartItemPayload } from '@/services/cartApi';
import { useRouter, usePathname } from 'next/navigation';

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
    const [phoneNumber, setPhoneNumber] = useState(() => {
        if (typeof window === 'undefined') return '';
        try {
            const userData = localStorage.getItem('userData');
            if (userData) return JSON.parse(userData).phoneNumber || '';
        } catch (e) {}
        return '';
    });
    
    // REQUIREMENT: Currency switching based on phone number
    const isInternational = phoneNumber.startsWith('+') && !phoneNumber.startsWith('+91');
    const currency = isInternational ? 'USD' : 'INR';
    const currencySymbol = isInternational ? '$' : '₹';
    const conversionRate = isInternational ? (1 / 83) : 1; // Heuristic: 1 USD = 83 INR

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
                        setApiGrandTotal(Number((apiCart as any).total || (apiCart as any).grandTotal || (apiCart as any).totalPrice || 0));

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
                setApiGrandTotal(Number((newCart as any).total || (newCart as any).grandTotal || (newCart as any).totalPrice || 0));
            } else {
                const updatedCart = await updateCart(currentCart._id, payloads);
                setCartId(updatedCart._id);
                setShippingAmount(Number((updatedCart as any).shippingAmount || 0));
                setApiSubtotal(Number((updatedCart as any).subTotal || 0));
                setApiGrandTotal(Number((updatedCart as any).total || (updatedCart as any).grandTotal || (updatedCart as any).totalPrice || 0));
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
            const stockLimit = Number(existingItem.stock || product.stock || 0);

            if (stockLimit > 0 && newQty > stockLimit) {
                toast.error(`Cannot add more. Only ${stockLimit} items available in stock.`, { id: 'stock-limit' });
                return;
            }
            
            console.log(`[CartContext] Incrementing qty for ${product.title}: ${currentQty} + ${addedQty} = ${newQty}`);
            return updateQuantity(existingItem, newQty);
        }

        const stockLimit = Number(product.stock || 0);
        if (stockLimit > 0 && quantity > stockLimit) {
            toast.error(`Only ${stockLimit} items available in stock.`, { id: 'stock-limit' });
            return;
        }

        // REQUIREMENT 5 & 10: Price Handling
        let itemPrice = product.price;
        if (product.variants && product.variantId) {
            const variant = product.variants.find((v: any) => String(v._id) === String(product.variantId));
            if (variant) {
                itemPrice = variant.prices?.INR?.priceAfterDiscount || variant.price || product.price;
                if (!itemPrice || itemPrice === 0) {
                    itemPrice = variant.price || product.price;
                }
                console.log(`[CartContext] Resolved variant price for ${product.title}: ${itemPrice}`);
            }
        } else {
            itemPrice = product.price;
        }

        // REQUIREMENT 3: Item Weight Source
        let itemWeight = 0;
        if (product.variantId) {
            const variant = product.variants?.find((v: any) => String(v._id) === String(product.variantId));
            itemWeight = parseWeight(variant?.attributes?.weight);
        } else {
            itemWeight = parseWeight(product.weight);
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
            weight: itemWeight,
            stock: Number(product.stock || 0)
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
            
            const existingItem = grouped.find(item => getItemKey(item) === key);
            const stockLimit = Number(existingItem?.stock || product.stock || 0);

            if (stockLimit > 0 && quantity > stockLimit) {
                toast.error(`Maximum stock limit reached (${stockLimit})`, { id: 'cart-qty-stock-limit' });
                return prev;
            }

            const result = grouped.map(item =>
                getItemKey(item) === key
                    ? { ...item, quantity: Number(quantity) }
                    : item
            );
            toast.success('Quantity Updated', { id: 'cart-qty-update' });
            return result;
        });
    };

    const clearCart = () => {
        setCartItems([]);
        if (cartId) {
            updateCart(cartId, []);
        }
    };

    const totals = useMemo(() => {
        // REQUIREMENT: Prioritize API-driven pricing
        const subtotalINR = apiSubtotal > 0 ? apiSubtotal : calculateSubtotal(cartItems);
        const totalQty = (cartItems || []).reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
        
        let shippingINR = 0;
        if (cartItems.length > 0 && subtotalINR > 0) {
            // Priority 1: API shipping charge
            if (shippingAmount > 0) {
                shippingINR = shippingAmount;
            } else {
                // Priority 2: Intl check
                const isIntl = phoneNumber && phoneNumber.startsWith('+') && !phoneNumber.startsWith('+91');
                if (isIntl) {
                    shippingINR = 2500;
                } else if (apiSubtotal === 0 && subtotalINR < 500) {
                    // Priority 3: Fallback ONLY if subtotal < 500 AND we don't have API subtotal yet
                    shippingINR = 50;
                }
                // Note: If apiSubtotal > 0 and shippingAmount is 0, it means the backend declared free shipping.
            }
        }

        // REQUIREMENT: If subtotal is 0, Grand Total must be 0
        const grandTotalINR = subtotalINR > 0 
            ? (apiGrandTotal > 0 ? apiGrandTotal : (subtotalINR + shippingINR)) 
            : 0;

        return {
            subtotal: subtotalINR * conversionRate,
            totalQty,
            shipping: shippingINR * conversionRate,
            grandTotal: grandTotalINR * conversionRate
        };
    }, [cartItems, phoneNumber, conversionRate, shippingAmount, apiSubtotal, apiGrandTotal]);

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
            isSyncing,
            phoneNumber,
            setPhoneNumber,
            currency,
            currencySymbol,
            formatPrice: (amount: number) => `${currencySymbol}${amount.toFixed(2)}`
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
