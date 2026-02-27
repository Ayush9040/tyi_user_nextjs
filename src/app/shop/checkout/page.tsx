"use client";
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './checkout.module.scss';
import Image from 'next/image';
import Link from 'next/link';

const CheckoutPage = () => {
    // Mock data for order summary (matching the user's provided cart items)
    const orderItems = [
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
    ];

    const subtotal = orderItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    return (
        <div className={styles.pageWrapper}>
            <Header />

            <main className={styles.checkoutHero}>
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
                                {orderItems.map(item => (
                                    <div key={item.id} className={styles.orderItemRow}>
                                        <div className={styles.itemImageWrapper}>
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                width={80}
                                                height={72}
                                                className={styles.itemImage}
                                            />
                                        </div>
                                        <div className={styles.itemInfo}>
                                            <h3 className={styles.itemName}>{item.name}</h3>
                                            <span className={styles.itemQty}>x{item.quantity}</span>
                                            <span className={styles.itemPrice}>₹{item.price.toFixed(2)}</span>
                                        </div>
                                        <div className={styles.removeIcon}>
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                <circle cx="12" cy="12" r="12" fill="#FF6347" />
                                                <path d="M15 9L9 15M9 9L15 15" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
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
                                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                        <path d="M9 1.5C10.5 1.5 12 2.5 12 4.5V6H6V4.5C6 2.5 7.5 1.5 9 1.5ZM13.5 6H15V15H3V6H4.5V4.5C4.5 2 6.5 0 9 0C11.5 0 13.5 2 13.5 4.5V6ZM10.5 10.5C10.5 9.67157 9.82843 9 9 9C8.17157 9 7.5 9.67157 7.5 10.5C7.5 11.3284 8.17157 12 9 12C9.82843 12 10.5 11.3284 10.5 10.5Z" fill="#999999" fillRule="evenodd" clipRule="evenodd" />
                                    </svg>
                                    <span>Secure Payments</span>
                                </div>
                                <div className={styles.trustBadge}>
                                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                        <path d="M12.75 6V3C12.75 1.34315 11.4069 0 9.75 0H3.75C2.09315 0 0.75 1.34315 0.75 3V9.75C0.75 11.4069 2.09315 12.75 3.75 12.75H12.75C14.4069 12.75 15.75 11.4069 15.75 9.75V3C15.75 1.34315 14.4069 0 12.75 0M9.75 1.5H12.75C13.5784 1.5 14.25 2.17157 14.25 3V9.75C14.25 10.5784 13.5784 11.25 12.75 11.25H3.75C2.92157 11.25 2.25 10.5784 2.25 9.75V3C2.25 2.17157 2.92157 1.5 3.75 1.5H9.75Z" fill="#999999" />
                                    </svg>
                                    <span>Easy Returns</span>
                                </div>
                                <div className={styles.trustBadge}>
                                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                        <circle cx="9" cy="9" r="7.5" stroke="#999999" strokeWidth="1.5" />
                                        <path d="M6 9L8.25 11.25L12 6.75" stroke="#999999" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <span>Trusted by Practitioners</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default CheckoutPage;
