"use client";
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './checkout.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

const CheckoutPage = () => {
    const { cartItems, cartTotal, removeFromCart } = useCart();

    const subtotal = cartTotal;

    return (
        <div className={styles.pageWrapper}>
            <Header />

            <main className={styles.checkoutHero}>
                {cartItems.length === 0 ? (
                    <div className={styles.emptyStateContainer}>
                        <div className={styles.emptyStateTitle}>Your cart is empty</div>
                        <p className={styles.emptyStateText}>
                            Looks like you haven't added anything to your cart yet.
                        </p>
                        <Link href="/shop" className={styles.btnShop}>
                            Return To Shop
                        </Link>
                    </div>
                ) : (
                    <div className={styles.checkoutContainer}>
                        {/* Left Column: Billing Details */}
                        <div className={styles.billingSection}>
                            <h1 className={styles.sectionTitle}>Billing Details</h1>
                            <form className={styles.billingForm}>
                                <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label>First Name</label>
                                        <input type="text" placeholder="Enter first name" />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label>Last Name</label>
                                        <input type="text" placeholder="Enter last name" />
                                    </div>
                                </div>

                                <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label>Email Address</label>
                                        <input type="email" placeholder="Enter the mail id" />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label>Phone Number</label>
                                        <input type="tel" placeholder="Enter the Phone Number" />
                                    </div>
                                </div>

                                <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label>Country / Region</label>
                                        <input type="text" placeholder="Enter the region" />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label>State / Province</label>
                                        <input type="text" placeholder="Enter the state" />
                                    </div>
                                </div>

                                <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label>City</label>
                                        <input type="text" placeholder="Enter the city" />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label>Pincode</label>
                                        <input type="text" placeholder="Enter the pincode" />
                                    </div>
                                </div>

                                <div className={styles.formGroupFull}>
                                    <label>Address Line 1</label>
                                    <textarea placeholder="House number, Building name" />
                                </div>

                                <div className={styles.formGroupFull}>
                                    <label>Address Line 2 (Optional)</label>
                                    <textarea placeholder="Street name, Area, Landmark" />
                                </div>

                                <div className={styles.formGroupFull}>
                                    <label>Order Notes (Optional)</label>
                                    <textarea placeholder="Notes about your order, e.g. special notes for delivery." />
                                </div>
                            </form>
                        </div>

                        {/* Right Column: Order Summary */}
                        <div className={styles.summarySection}>
                            <div className={styles.summaryCard}>
                                <h2 className={styles.summaryTitle}>Order Summary</h2>

                                <div className={styles.orderItemsList}>
                                    {cartItems.map(item => (
                                        <div key={item.id} className={styles.orderItemRow}>
                                            <div className={styles.itemImageWrapper}>
                                                <Image
                                                    src={item.image}
                                                    alt={item.title}
                                                    width={80}
                                                    height={72}
                                                    className={styles.itemImage}
                                                />
                                            </div>
                                            <div className={styles.itemInfo}>
                                                <h3 className={styles.itemName}>
                                                    {item.title}
                                                    {(item.size || item.color) && (
                                                        <>
                                                            {' '}
                                                            •
                                                            {item.size && ` Size: ${item.size}`}
                                                            {item.color && ` Color: ${item.color}`}
                                                        </>
                                                    )}
                                                </h3>
                                                <span className={styles.itemQty}>x{item.quantity}</span>
                                                <span className={styles.itemPrice}>
                                                    ₹{(typeof item.price === 'number' ? item.price : parseFloat(String(item.price).replace(/[₹,]/g, ''))).toFixed(2)}
                                                </span>
                                            </div>
                                            <button
                                                type="button"
                                                className={styles.removeIcon}
                                                onClick={() => removeFromCart(item.id)}
                                                aria-label="Remove item from order"
                                            >
                                                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M18 6L6 18M6 6l12 12" />
                                                </svg>
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                <div className={styles.divider} />

                                <div className={styles.costsTable}>
                                    <div className={styles.costRow}>
                                        <span className={styles.costLabel}>Subtotal:</span>
                                        <span className={styles.costValue}>₹{subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className={`${styles.costRow} ${styles.shippingRow}`}>
                                        <span className={styles.costLabel}>Shipping:</span>
                                        <span className={styles.costValue}>Free</span>
                                    </div>
                                    <div className={styles.totalRow}>
                                        <span className={styles.totalLabel}>Total:</span>
                                        <span className={styles.totalValue}>₹{subtotal.toFixed(2)}</span>
                                    </div>
                                </div>

                                <div className={styles.summaryActions}>
                                    <Link href="/shop/cart" className={styles.btnReturn}>
                                        Return to Cart
                                    </Link>
                                    <button className={styles.btnPlaceOrder}>Place Order</button>
                                </div>

                                <div className={styles.trustBadges}>
                                    <div className={styles.trustBadge}>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                            <path d="m9 12 2 2 4-4" />
                                        </svg>
                                        <span>Secure Payments</span>
                                    </div>
                                    <div className={styles.trustBadge}>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="m3 9 3-3-3-3" />
                                            <path d="M18 13V9a2 2 0 0 0-2-2H6" />
                                            <path d="m3 11 3-3-3-3" />
                                            <circle cx="12" cy="13" r="8" />
                                        </svg>
                                        <span>Easy Returns</span>
                                    </div>
                                    <div className={styles.trustBadge}>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                            <polyline points="22 4 12 14.01 9 11.01" />
                                        </svg>
                                        <span>Trusted by Practitioners</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default CheckoutPage;
