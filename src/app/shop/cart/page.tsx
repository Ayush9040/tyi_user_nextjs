"use client";
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './styles.module.scss';
import Image from 'next/image';
import Link from 'next/link';

const CartPage = () => {
    const [cartItems, setCartItems] = useState([
        {
            id: 1,
            name: 'Sattvik Kitchen',
            price: 50.00,
            quantity: 1,
            image: '/shop/sattvik-kitchen.webp'
        },
        {
            id: 2,
            name: 'Sattvik Kitchen',
            price: 50.00,
            quantity: 1,
            image: '/shop/red-girl.webp'
        }
    ]);

    const updateQuantity = (id: number, delta: number) => {
        setCartItems(prev => prev.map(item => 
            item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
        ));
    };

    const removeItem = (id: number) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
    };

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    return (
        <div className={styles.pageWrapper}>
            <Header />
            
            <main className={styles.cartHero}>
                <div className={styles.cartMainLayout}>
                    {/* Items Column */}
                    <div className={styles.itemsColumn}>
                        <div className={styles.cartItemsTable}>
                            {/* Header */}
                            <div className={styles.tableHeader}>
                                <div className={styles.headerLabels}>
                                    <span className={styles.headerLabel}>Product</span>
                                    <span className={styles.headerLabel}>Price</span>
                                    <span className={styles.headerLabel}>Quantity</span>
                                    <span className={styles.headerLabel}>Subtotal</span>
                                </div>
                            </div>

                            {/* Cart Rows */}
                            {cartItems.map(item => (
                                <div key={item.id} className={styles.cartItemRow}>
                                    <div className={styles.productCell}>
                                        <div className={styles.productImageWrapper}>
                                            <div className={styles.cancelIcon} onClick={() => removeItem(item.id)} />
                                            <Image 
                                                src={item.image} 
                                                alt={item.name} 
                                                width={49} 
                                                height={45} 
                                                className={styles.productImage}
                                            />
                                        </div>
                                        <span className={styles.productName}>{item.name}</span>
                                    </div>
                                    
                                    <div className={styles.priceCell}>₹{item.price.toFixed(2)}</div>
                                    
                                    <div className={styles.quantityCell}>
                                        <div className={styles.quantityInput}>
                                            <span className={styles.qtyValue}>{item.quantity.toString().padStart(2, '0')}</span>
                                            <div className={styles.qtyArrows}>
                                                <button className={styles.arrowBtn} onClick={() => updateQuantity(item.id, 1)}>
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                        <path d="M4 10L8 6L12 10" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                                    </svg>
                                                </button>
                                                <button className={styles.arrowBtn} onClick={() => updateQuantity(item.id, -1)}>
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                        <path d="M4 6L8 10L12 6" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className={styles.subtotalCell}>₹{(item.price * item.quantity).toFixed(2)}</div>
                                </div>
                            ))}
                        </div>

                        {/* Bottom Actions */}
                        <div className={styles.bottomActions}>
                            <Link href="/shop" style={{ textDecoration: 'none' }}>
                                <button className={styles.btnAction}>Return To Shop</button>
                            </Link>
                            <button className={styles.btnAction}>Update Cart</button>
                        </div>
                    </div>

                    {/* Summary Column */}
                    <div className={styles.summaryColumn}>
                        <div className={styles.cartTotalCard}>
                            <h2 className={styles.totalTitle}>Cart Total</h2>
                            
                            <div className={styles.summaryRows}>
                                <div className={styles.summaryRow}>
                                    <span className={styles.summaryLabel}>Subtotal:</span>
                                    <span className={styles.summaryValue}>₹{subtotal.toFixed(2)}</span>
                                </div>
                                <div className={styles.summaryRow}>
                                    <span className={styles.summaryLabel}>Shipping:</span>
                                    <span className={styles.summaryValue}>Free</span>
                                </div>
                                <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                                    <span className={styles.summaryLabel}>Total:</span>
                                    <span className={styles.summaryValue}>₹{subtotal.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className={styles.couponSection}>
                                <div className={styles.couponInputWrapper}>
                                    <input 
                                        type="text" 
                                        placeholder="Coupon Code" 
                                        className={styles.couponInput}
                                    />
                                    <div className={styles.couponArrow}>
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                            <path d="M6 12L10 8L6 4" stroke="#CDCDCD" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </div>
                                </div>
                                <button className={styles.btnCheckout}>Proceed to checkout</button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default CartPage;
