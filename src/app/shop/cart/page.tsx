"use client";
import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './styles.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { ShopProduct } from '@/services/shopApi';

const CartPage = () => {
    const { cartItems, updateQuantity, removeFromCart, cartTotal, shippingAmount, grandTotal, formatPrice } = useCart();
    const router = useRouter();



    // Price Parser helper to ensure consistency
    const parsePrice = (price: string | number): number => {
        if (typeof price === 'number') return price;
        const stringPrice = String(price);
        const match = stringPrice.replace(/[₹,]/g, '').match(/[\d.]+/);
        return match ? parseFloat(match[0]) : 0;
    };

    const handleQuantityUpdate = (item: any, newQty: number) => {
        if (newQty < 1) return;
        
        const stockLimit = Number(item.stock || 0);
        if (stockLimit > 0 && newQty > stockLimit) {
            toast.error(`Maximum stock limit reached (${stockLimit})`, { id: 'cart-qty-limit' });
            return;
        }

        updateQuantity(item, newQty);
    };

    const safeToFixed = (val: any) => {
        const num = Number(val);
        return isNaN(num) ? "0.00" : num.toFixed(2);
    };

    const displaySubtotal = formatPrice(cartTotal);
    const displayShippingLimit = formatPrice(shippingAmount);
    const displayGrandTotal = formatPrice(grandTotal);

    return (
        <div className={styles.pageWrapper}>
            <Header />

            <main className={styles.cartHero}>
                <div className={styles.cartMainLayout}>
                    {/* Items Column */}
                    <div className={styles.itemsColumn}>
                        {cartItems.length === 0 ? (
                            <div className={styles.emptyCartContainer}>
                                <div className={styles.emptyCartContent}>
                                    <div className={styles.emptyCartIcon}>
                                        <Image 
                                            src="/shop/icon/blackcart.svg" 
                                            width={100} 
                                            height={100} 
                                            alt="Empty Cart"
                                            className={styles.emptyIllustration}
                                        />
                                    </div>
                                    <h2 className={styles.emptyTitle}>Your cart is currently empty</h2>
                                    <p className={styles.emptyText}>Before you proceed to checkout, you must add some products to your shopping cart. You will find a lot of interesting products on our "Shop" page.</p>
                                    <Link href="/shop" style={{ textDecoration: 'none' }}>
                                        <button className={styles.btnReturn}>Return To Shop</button>
                                    </Link>
                                </div>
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

                                    {/* Cart Rows with Scrollable Container if > 5 */}
                                    <div className={`${styles.scrollableItems} ${cartItems.length > 5 ? styles.withScroll : ''}`}>
                                        {cartItems.map((item, idx) => {
                                            const qty = item.quantity;
                                            const price = parsePrice(item.price);
                                            const rowKey = `${item.id}-${idx}`;
                                            return (
                                                <div key={rowKey} className={styles.cartItemRow}>
                                                    <div className={styles.productCell}>
                                                        <div className={styles.productImageWrapper}>
                                                            <div className={styles.cancelIcon} onClick={() => removeFromCart(item)} />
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

                                                    <div className={styles.priceCell}>{formatPrice(price)}</div>

                                                    <div className={styles.quantityCell}>
                                                        <div className={styles.quantityInput}>
                                                            <span className={styles.qtyValue}>{qty.toString().padStart(2, '0')}</span>
                                                            <div className={styles.qtyArrows}>
                                                                <button
                                                                    className={styles.arrowBtn}
                                                                    onClick={(e) => {
                                                                        e.stopPropagation();
                                                                        handleQuantityUpdate(item, qty + 1);
                                                                    }}
                                                                >
                                                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                                                        <path d="M10.5 8.75L7 5.25L3.5 8.75" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                                    </svg>
                                                                </button>
                                                                <button
                                                                    className={styles.arrowBtn}
                                                                    onClick={(e) => {
                                                                        e.stopPropagation();
                                                                        handleQuantityUpdate(item, Math.max(1, qty - 1));
                                                                    }}
                                                                >
                                                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                                                        <path d="M10.5 5.25L7 8.75L3.5 5.25" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                                    </svg>
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className={styles.subtotalCell}>
                                                        {formatPrice(price * qty)}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Bottom Actions */}
                                <div className={styles.bottomActions}>
                                    <Link href="/shop" style={{ textDecoration: 'none' }}>
                                        <button className={styles.btnAction}>Return To Shop</button>
                                    </Link>
                                    <Link href="/shop" className={styles.addProduct}>
                                        <span>+ Add product</span>
                                    </Link>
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
                                        <span className={styles.summaryValue}>{displaySubtotal}</span>
                                    </div>
                                    <div className={styles.summaryRow}>
                                        <span className={styles.summaryLabel}>Shipping:</span>
                                        <span className={styles.summaryValue}>
                                            {shippingAmount === 0 ? 'Free' : displayShippingLimit}
                                        </span>
                                    </div>
                                    <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                                        <span className={styles.summaryLabel}>Total:</span>
                                        <span className={styles.summaryValue}>{displayGrandTotal}</span>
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
                                    <button 
                                        className={styles.btnCheckout}
                                        onClick={(e) => {
                                            if (grandTotal === 0) {
                                                e.preventDefault();
                                                toast.error("Orders with ₹0 price cannot be placed.");
                                                return;
                                            }
                                            router.push('/shop/checkout');
                                        }}
                                    >
                                        Proceed to checkout
                                    </button>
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
