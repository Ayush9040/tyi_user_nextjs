"use client";
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { toast } from 'react-hot-toast';

export interface CartItem {
    id: number | string;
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
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);

    // Load cart from localStorage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem('tyi-cart');
        if (savedCart) {
            try {
                setCartItems(JSON.parse(savedCart));
            } catch (e) {
                console.error("Failed to parse cart from localStorage", e);
            }
        }
    }, []);

    // Save cart to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('tyi-cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const parsePrice = (price: string | number): number => {
        if (typeof price === 'number') return price;
        // Remove currency symbols and commas
        const cleaned = price.replace(/[₹,]/g, '').trim();
        return parseFloat(cleaned) || 0;
    };

    const addToCart = (product: any, quantity: number = 1) => {
        setCartItems(prev => {
            const existingItem = prev.find(
                item =>
                    item.id === product.id &&
                    item.size === product.size &&
                    item.color === product.color
            );
            if (existingItem) {
                toast.success('Cart updated successfully', { id: 'cart-update' });
                return prev.map(item =>
                    item.id === product.id &&
                        item.size === product.size &&
                        item.color === product.color
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }
            toast.success('Product added to cart', { id: 'cart-add' });
            return [...prev, {
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
                category: product.category,
                type: product.type,
                size: product.size,
                color: product.color,
                quantity: quantity
            }];
        });
    };

    const removeFromCart = (id: number | string) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
        toast.error('Item removed from cart', { id: 'cart-remove' });
    };

    const updateQuantity = (id: number | string, quantity: number) => {
        if (quantity < 1) return;
        setCartItems(prev => prev.map(item =>
            item.id === id ? { ...item, quantity } : item
        ));
        toast('Quantity updated', { id: 'cart-quantity' });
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
            cartTotal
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
