"use client";
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './styles.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';

const CartPage = () => {
    const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
    const router = useRouter();

    const subtotal = cartTotal;

    return (
        <div className={styles.pageWrapper}>
            <Header />

            <main className={styles.cartHero}>
                <div className={styles.cartMainLayout}>
                    {/* Items Column */}
                    <div className={styles.itemsColumn}>
                        {cartItems.length === 0 ? (
                            <div className={styles.emptyCartMessage}>
                                <h2>Your cart is empty</h2>
                                <p>Looks like you haven't added anything to your cart yet.</p>
                                <Link href="/shop">
                                    <button className={styles.btnAction}>Return To Shop</button>
                                </Link>
                            </div>
                        ) : (
                            <>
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
                                                    <div className={styles.cancelIcon} onClick={() => removeFromCart(item.id)} />
                                                    <Image
                                                        src={item.image}
                                                        alt={item.title}
                                                        width={51}
                                                        height={47}
                                                        className={styles.productImage}
                                                    />
                                                </div>
                                                <span className={styles.productName}>
                                                    {item.title}
                                                    {(item.size || item.color) && (
                                                        <>
                                                            {' '}
                                                            •
                                                            {item.size && ` Size: ${item.size}`}
                                                            {item.color && ` Color: ${item.color}`}
                                                        </>
                                                    )}
                                                </span>
                                            </div>

                                            <div className={styles.priceCell}>₹{typeof item.price === 'number' ? item.price.toFixed(2) : item.price}</div>

                                            <div className={styles.quantityCell}>
                                                <div className={styles.quantityInput}>
                                                    <span className={styles.qtyValue}>{item.quantity.toString().padStart(2, '0')}</span>
                                                    <div className={styles.qtyArrows}>
                                                        <button className={styles.arrowBtn} onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                                                <path d="M10.5 8.75L7 5.25L3.5 8.75" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                            </svg>
                                                        </button>
                                                        <button className={styles.arrowBtn} onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}>
                                                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                                                <path d="M10.5 5.25L7 8.75L3.5 5.25" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className={styles.subtotalCell}>
                                                ₹{(parseFloat(String(item.price).replace(/[₹,]/g, '')) * item.quantity).toFixed(2)}
                                            </div>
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
                            </>
                        )}
                    </div>

                    {/* Summary Column */}
                    {cartItems.length > 0 && (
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
                                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                                <path d="M4.5 9L7.5 6L4.5 3" stroke="#CDCDCD" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                    </div>
                                    <Link href="/shop/checkout">
                                        <button className={styles.btnCheckout}>Proceed to checkout</button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default CartPage;
