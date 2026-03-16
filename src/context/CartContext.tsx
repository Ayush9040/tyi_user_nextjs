"use client";
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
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
}

interface CartContextType {
    cartItems: CartItem[];
    addToCart: (item: any, quantity?: number) => void;
    removeFromCart: (id: number | string) => void;
    updateQuantity: (id: number | string, quantity: number) => void;
    clearCart: () => void;
    cartCount: number;
    cartTotal: number;
    cartId: string | null;
    isSyncing: boolean;
}

import { getActiveCart, createCart, updateCart, getAuthToken, CartItemPayload } from '@/services/cartApi';
import { useRouter, usePathname } from 'next/navigation';

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const router = useRouter();
    const pathname = usePathname();
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [cartId, setCartId] = useState<string | null>(null);
    const [isSyncing, setIsSyncing] = useState(false);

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
        const savedCart = localStorage.getItem('tyi-cart');
        const savedCartId = localStorage.getItem('tyi-cart-id');
        
        if (savedCart) {
            try {
                setCartItems(JSON.parse(savedCart));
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
                        // If we have items in API, we might want to sync them? 
                        // For now, let's just ensure we have the ID.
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
    }, [pathname]); // Re-run on navigation to catch login redirects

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

            console.log("Cart Syncing Payload:", payloads);

            // 4. Add To Cart Flow (Strict Implementation)
            // Step 1: Call GET /cart/activeCart to check if a cart exists.
            let currentCart = await getActiveCart();
            console.log("Current Active Cart:", currentCart);
            
            if (!currentCart) {
                console.log("Creating new cart...");
                // Step 2: If cart does not exist -> call POST /cart (Create Cart).
                const newCart = await createCart(payloads);
                console.log("New Cart Created:", newCart);
                setCartId(newCart._id);
            } else {
                console.log("Updating existing cart:", currentCart._id);
                // Step 3: If cart exists -> call PUT /cart/{cartId} (Update Cart).
                const updatedCart = await updateCart(currentCart._id, payloads);
                console.log("Cart Updated:", updatedCart);
                setCartId(updatedCart._id);
            }
        } catch (err: any) {
            console.error("Sync to API failed", err);
            if (err.response) {
                console.error("Error Response Data:", err.response.data);
                console.error("Error Status:", err.response.status);
            }
        } finally {
            setIsSyncing(false);
        }
    };

    const parsePrice = (price: string | number): number => {
        if (typeof price === 'number') return price;
        // Remove currency symbols and commas
        const cleaned = price.replace(/[₹,]/g, '').trim();
        return parseFloat(cleaned) || 0;
    };

    const addToCart = async (product: any, quantity: number = 1) => {
        // 1. Login Check
        if (!ensureAuth()) return;

        setCartItems(prev => {
            const existingItem = prev.find(
                item =>
                    item.id === product.id &&
                    item.variantId === product.variantId && // Include variantId in comparison
                    item.size === product.size &&
                    item.color === product.color
            );
            
            let newItems;
            if (existingItem) {
                newItems = prev.map(item =>
                    item.id === product.id &&
                        item.variantId === product.variantId &&
                        item.size === product.size &&
                        item.color === product.color
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            } else {
                toast.success('Product added to cart', { id: 'cart-add' });
                newItems = [...prev, {
                    id: product.id,
                    variantId: product.variantId,
                    title: product.title,
                    price: product.price,
                    image: product.image,
                    category: product.category,
                    type: product.type,
                    size: product.size,
                    color: product.color,
                    quantity: quantity
                }];
            }
            
            // Trigger sync
            syncToApi(newItems);
            return newItems;
        });
    };

    const removeFromCart = (id: number | string) => {
        if (!ensureAuth()) return;
        
        setCartItems(prev => {
            const newItems = prev.filter(item => item.id !== id);
            syncToApi(newItems);
            return newItems;
        });
        toast.error('Item removed from cart', { id: 'cart-remove' });
    };

    const updateQuantity = (id: number | string, quantity: number) => {
        if (!ensureAuth()) return;
        if (quantity < 1) return;
        
        setCartItems(prev => {
            const newItems = prev.map(item =>
                item.id === id ? { ...item, quantity } : item
            );
            syncToApi(newItems);
            return newItems;
        });
        toast.success('Cart updated successfully', { id: 'cart-update' });
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const cartTotal = cartItems.reduce((sum, item) => sum + (parsePrice(item.price) * item.quantity), 0);

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            cartCount,
            cartTotal,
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
