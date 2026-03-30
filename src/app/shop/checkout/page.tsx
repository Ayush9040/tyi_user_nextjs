"use client";
import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './checkout.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { getAuthToken } from '@/services/cartApi';

const FALLBACK_IMG = '/assets/header/shop-icon.svg';
const safeImageSrc = (src: unknown): string => {
    if (typeof src !== 'string' || src.length === 0) return FALLBACK_IMG;
    if (src.startsWith('/') || src.startsWith('http') || src.startsWith('data:')) return src;
    return FALLBACK_IMG;
};

// Razorpay Interface Definition
declare global {
    interface Window {
        Razorpay: any;
    }
}

const CheckoutPage = () => {
    const { 
        cartItems, 
        cartTotal, 
        removeFromCart, 
        cartId, 
        clearCart, 
        grandTotal,
        shippingAmount,
        isSyncing,
        setPhoneNumber,
        phoneNumber,
        formatPrice
    } = useCart();
    const router = useRouter();

    // Total should reflect the final grand total from CartContext
    const finalOrderAmount = grandTotal;
    const isFreeOrder = finalOrderAmount === 0 && cartItems.length > 0;

    const [isOrderPlaced, setIsOrderPlaced] = useState(false);
    const [isPlacingOrder, setIsPlacingOrder] = useState(false);

    // Billing form state
    const [billing, setBilling] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        country: '',
        state: '',
        city: '',
        pincode: '',
        addressLine1: '',
        addressLine2: '',
        notes: '',
    });

    // Helper to parse price reliably
    const parsePrice = (price: string | number): number => {
        if (typeof price === 'number') return price;
        const stringPrice = String(price);
        const match = stringPrice.replace(/[₹,]/g, '').match(/[\d.]+/);
        return match ? parseFloat(match[0]) : 0;
    };

    // Derived subtotal for display
    const subtotal = cartItems.reduce((sum, item) => {
        return sum + parsePrice(item.price) * (item.quantity);
    }, 0);

    // Pre-fill form from stored user data
    useEffect(() => {
        if (typeof window !== 'undefined') {
            try {
                const userData = localStorage.getItem('userData');
                if (userData) {
                    const user = JSON.parse(userData);
                    setBilling(prev => ({
                        ...prev,
                        firstName: user.firstName || '',
                        lastName: user.lastName || '',
                        email: user.email || '',
                        phone: user.phoneNumber || '',
                        city: user.city || '',
                        state: user.state || '',
                        pincode: user.pincode || '',
                        country: user.country || 'India',
                        addressLine1: user.addressLine1 || '',
                        addressLine2: user.addressLine2 || '',
                    }));
                }
            } catch { }
        }
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setBilling(prev => ({ ...prev, [name]: value }));
        
        if (name === 'phone') {
            setPhoneNumber(value);
        }
    };

    // Ensure Razorpay script is in DOM if not already there 
    useEffect(() => {
        const scriptId = 'razorpay-checkout-js';
        if (!document.getElementById(scriptId)) {
            const script = document.createElement('script');
            script.id = scriptId;
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.async = true;
            document.body.appendChild(script);
        }
    }, []);

    const handlePlaceOrder = async () => {
        // Validate required fields
        if (!billing.firstName || !billing.lastName || !billing.email || !billing.phone || !billing.city || !billing.state || !billing.pincode || !billing.addressLine1) {
            toast.error('Please fill in all required fields', { id: 'checkout-validation' });
            return;
        }

        if (isSyncing) {
            toast.error('Syncing your cart... please wait a second.');
            return;
        }

        const token = getAuthToken();
        if (!token) {
            toast.error('Session expired. Please login again.', { id: 'checkout-auth-order' });
            router.push(`/sign-in?returnUrl=${encodeURIComponent('/shop/checkout')}`);
            return;
        }

        setIsPlacingOrder(true);

        if (isFreeOrder) {
            try {
                // For free orders, simulate an API call and show success
                await new Promise(resolve => setTimeout(resolve, 1500));
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setIsOrderPlaced(true);
                clearCart();
                toast.success('Order placed successfully! 🎉', { id: 'order-success' });
            } catch (err) {
                console.error('Failed to place free order:', err);
                toast.error('Failed to process order. Please try again.');
            } finally {
                setIsPlacingOrder(false);
            }
            return;
        }

        // For paid orders, trigger Razorpay
        try {
            const isRazorpayLoaded = await new Promise((resolve) => {
                const checkCount = 0;
                const checkScript = () => {
                    if (window.Razorpay) {
                        resolve(true);
                    } else if (checkCount > 10) { // Approx 2 seconds
                        resolve(false);
                    } else {
                        setTimeout(checkScript, 200);
                    }
                };
                checkScript();
            });

            if (!isRazorpayLoaded) {
                toast.error('Payment gateway is taking longer than expected. Please check your connection and try again.');
                setIsPlacingOrder(false);
                return;
            }

            const amountInPaise = Math.round(finalOrderAmount * 100);

            const options = {
                key: 'rzp_test_hWMewRlYQKgJIk',
                amount: amountInPaise,
                currency: grandTotal > 0 ? (phoneNumber.startsWith('+') && !phoneNumber.startsWith('+91') ? 'USD' : 'INR') : 'INR',
                name: 'The Yoga Institute',
                description: 'Shop Order Purchase',
                image: '/assets/header/logo.svg',
                handler: async function (response: any) {
                    if (response.razorpay_payment_id) {
                        toast.success('Payment Successful! Processing Order... 🎉', { id: 'payment-processing' });
                        
                        setTimeout(() => {
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                            setIsOrderPlaced(true);
                            clearCart();
                            setIsPlacingOrder(false);
                        }, 1000);
                    } else {
                        toast.error('Payment verification failed.');
                        setIsPlacingOrder(false);
                    }
                },
                modal: {
                    ondismiss: function() {
                        setIsPlacingOrder(false);
                    }
                },
                prefill: {
                    name: `${billing.firstName} ${billing.lastName}`,
                    email: billing.email,
                    contact: billing.phone,
                },
                notes: {
                    address: billing.addressLine1,
                    notes: billing.notes,
                },
                theme: {
                    color: '#FF6347',
                },
            };

            const rzp = new window.Razorpay(options);
            rzp.on('payment.failed', ((response: any) => {
                console.error('Payment failed:', response);
                toast.error(`Payment Failed: ${response.error.description || 'Transaction could not be completed.'}`, { 
                    duration: 6000 
                });
                setIsPlacingOrder(false);
            }) as any);

            rzp.open();
        } catch (err) {
            console.error('Razorpay initialization error:', err);
            toast.error('An error occurred while opening the payment gateway.');
            setIsPlacingOrder(false);
        }
    };

    return (
        <div className={styles.pageWrapper}>
            <Header />

            <main className={styles.checkoutHero}>
                {isOrderPlaced ? (
                    <div className={styles.successContainer}>
                        <div className={styles.successCard}>
                            <div className={styles.successIconWrapper}>
                                <div className={styles.successCheckmark}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                </div>
                            </div>
                            <h1 className={styles.successTitle}>Thank you for your order!</h1>
                            <p className={styles.successSubtitle}>Your order has been placed successfully. A confirmation email has been sent to <strong>{billing.email}</strong></p>
                            
                            <div className={styles.successGrid}>
                                <div className={styles.successInfoBlock}>
                                    <h3>Shipping Address</h3>
                                    <p>{billing.firstName} {billing.lastName}</p>
                                    <p>{billing.addressLine1}</p>
                                    {billing.addressLine2 && <p>{billing.addressLine2}</p>}
                                    <p>{billing.city}, {billing.state} {billing.pincode}</p>
                                    <p>{billing.country}</p>
                                </div>
                                <div className={styles.successInfoBlock}>
                                    <h3>Order Summary</h3>
                                    <div className={styles.successSummaryRow}>
                                        <span>Subtotal:</span>
                                        <span>{formatPrice(subtotal)}</span>
                                    </div>
                                    <div className={styles.successSummaryRow}>
                                        <span>Shipping:</span>
                                        <span>{shippingAmount === 0 ? 'Free' : formatPrice(shippingAmount)}</span>
                                    </div>
                                    <div className={`${styles.successSummaryRow} ${styles.successTotal}`}>
                                        <span>Total:</span>
                                        <span>{formatPrice(grandTotal)}</span>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.successActions}>
                                <Link href="/shop" className={styles.btnContinue}>
                                    Continue Shopping
                                </Link>
                            </div>
                        </div>
                    </div>
                ) : cartItems.length === 0 ? (
                    <div className={styles.emptyStateContainer}>
                        <div className={styles.emptyStateTitle}>Your cart is empty</div>
                        <p className={styles.emptyStateText}>
                            Looks like you haven&apos;t added anything to your cart yet.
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
                            <div className={styles.billingForm}>
                                <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label>First Name *</label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={billing.firstName}
                                            onChange={handleChange}
                                            placeholder="Enter first name"
                                        />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label>Last Name *</label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={billing.lastName}
                                            onChange={handleChange}
                                            placeholder="Enter last name"
                                        />
                                    </div>
                                </div>

                                <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label>Email Address *</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={billing.email}
                                            onChange={handleChange}
                                            placeholder="Enter email"
                                        />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label>Phone Number *</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={billing.phone}
                                            onChange={handleChange}
                                            placeholder="Enter phone number"
                                        />
                                    </div>
                                </div>

                                <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label>Country / Region</label>
                                        <input
                                            type="text"
                                            name="country"
                                            value={billing.country}
                                            onChange={handleChange}
                                            placeholder="Enter the region"
                                        />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label>State / Province *</label>
                                        <input
                                            type="text"
                                            name="state"
                                            value={billing.state}
                                            onChange={handleChange}
                                            placeholder="Enter the state"
                                        />
                                    </div>
                                </div>

                                <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label>City *</label>
                                        <input
                                            type="text"
                                            name="city"
                                            value={billing.city}
                                            onChange={handleChange}
                                            placeholder="Enter the city"
                                        />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label>Pincode *</label>
                                        <input
                                            type="text"
                                            name="pincode"
                                            value={billing.pincode}
                                            onChange={handleChange}
                                            placeholder="Enter the pincode"
                                        />
                                    </div>
                                </div>

                                <div className={styles.formGroupFull}>
                                    <label>Address Line 1 *</label>
                                    <textarea
                                        name="addressLine1"
                                        value={billing.addressLine1}
                                        onChange={handleChange}
                                        placeholder="House number, Building name"
                                    />
                                </div>

                                <div className={styles.formGroupFull}>
                                    <label>Address Line 2 (Optional)</label>
                                    <textarea
                                        name="addressLine2"
                                        value={billing.addressLine2}
                                        onChange={handleChange}
                                        placeholder="Street name, Area, Landmark"
                                    />
                                </div>

                                <div className={styles.formGroupFull}>
                                    <label>Order Notes (Optional)</label>
                                    <textarea
                                        name="notes"
                                        value={billing.notes}
                                        onChange={handleChange}
                                        placeholder="Notes about your order, e.g. special notes for delivery."
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Order Summary */}
                        <div className={styles.summarySection}>
                            <div className={styles.summaryCard}>
                                <h2 className={styles.summaryTitle}>Order Summary</h2>

                                <div className={styles.orderItemsList}>
                                    {cartItems.map(item => {
                                        const price = parsePrice(item.price);
                                        return (
                                            <div key={item.id} className={styles.orderItemRow}>
                                                <div className={styles.itemImageWrapper}>
                                                    <Image
                                                        src={safeImageSrc(item.image)}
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
                                                                {' '}•
                                                                {item.size && ` Size: ${item.size}`}
                                                                {item.color && ` Color: ${item.color}`}
                                                            </>
                                                        )}
                                                    </h3>
                                                    <span className={styles.itemQty}>x{item.quantity}</span>
                                                    <span className={styles.itemPrice}>
                                                        {formatPrice(price * item.quantity)}
                                                    </span>
                                                </div>
                                                <button
                                                    type="button"
                                                    className={styles.removeIcon}
                                                    onClick={() => removeFromCart(item)}
                                                    aria-label="Remove item from order"
                                                >
                                                    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                        <path d="M18 6L6 18M6 6l12 12" />
                                                    </svg>
                                                </button>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className={styles.divider} />

                                <div className={styles.costsTable}>
                                    <div className={styles.costRow}>
                                        <span className={styles.costLabel}>Subtotal:</span>
                                        <span className={styles.costValue}>{formatPrice(cartTotal)}</span>
                                    </div>
                                    <div className={`${styles.costRow} ${styles.shippingRow}`}>
                                        <span className={styles.costLabel}>Shipping:</span>
                                        <span className={styles.costValue}>
                                            {shippingAmount === 0 ? 'Free' : formatPrice(shippingAmount)}
                                        </span>
                                    </div>
                                    <div className={styles.totalRow}>
                                        <span className={styles.totalLabel}>Total:</span>
                                        <span className={styles.totalValue}>{formatPrice(grandTotal)}</span>
                                    </div>
                                </div>

                                <div className={styles.summaryActions}>
                                    <Link href="/shop/cart" className={styles.btnReturn}>
                                        Return to Cart
                                    </Link>
                                    <button
                                        className={styles.btnPlaceOrder}
                                        onClick={handlePlaceOrder}
                                        disabled={isPlacingOrder}
                                    >
                                        {isPlacingOrder ? 'Placing...' : (isFreeOrder ? 'Confirm Order' : 'Place Order')}
                                    </button>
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
