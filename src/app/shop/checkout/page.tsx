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
                                    <label>State/Province</label>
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
                                <textarea placeholder="House number, Building name" rows={3} />
                            </div>

                            <div className={styles.formGroupFull}>
                                <label>Address Line 2 (Optional)</label>
                                <textarea placeholder="Street name, Area, Landmark" rows={3} />
                            </div>

                            <div className={styles.formGroupFull}>
                                <label>Order Notes (Optional)</label>
                                <textarea placeholder="Notes about your order, e.g. special notes for delivery." rows={3} />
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
                                                width={110}
                                                height={100}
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
                                <div className={styles.costRow}>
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
                                    <Image src="/shop/checkout/securepayment.svg" alt="" width={18} height={18} />
                                    <span>Secure Payments</span>
                                </div>
                                <div className={styles.trustBadge}>
                                    <Image src="/shop/checkout/easyreturn.svg" alt="" width={18} height={18} />
                                    <span>Easy Returns</span>
                                </div>
                                <div className={styles.trustBadge}>
                                    <Image src="/shop/checkout/trusted.svg" alt="" width={18} height={18} />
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
