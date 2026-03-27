"use client";
import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './styles.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { toast } from 'react-hot-toast';
import { fetchShopProducts, ShopProduct, fetchProductsByCategoryId } from '@/services/shopApi';

/* ============================================================
   DATA
   ============================================================ */

const heroSlides = [
    {
        id: 0,
        heading: 'Curated Yogic Texts for Study, Practice, and Teaching',
        description:
            'Explore authentic yoga books covering asana, pranayama, philosophy, and lifestyle—handpicked to support learning from beginner to teacher level.',
        image: '/shop/patanjali-yoga-sutra.webp',
        imageAlt: 'Patanjali Yoga Sutra Book',
        targetCategory: 'Books'
    },
    {
        id: 1,
        heading: 'Authentic Yoga Merchandise Crafted for Practitioners',
        description:
            'Wear your practice—comfortable, breathable yoga apparel designed by The Yoga Institute for every session, from sunrise flow to deep meditation.',
        image: '/shop/yellow-man.webp',
        imageAlt: 'Yoga Institute Apparel',
        targetCategory: 'T-Shirts'
    },
];

// Categories are now derived dynamically from the products dataset.

// NOTE: legacy static arrays are preserved below for reference
// but the actual data that powers the UI now comes from the API
// via `fetchShopProducts` to keep the implementation API‑driven.

const AUTO_SCROLL_INTERVAL = 4000;

/* ============================================================
   PRODUCT CAROUSEL COMPONENT (mobile dots)
   ============================================================ */
const ProductCarousel = ({ products, onSelect, selectedProductId }: { products: any[]; onSelect: (p: any) => void; selectedProductId?: number | string }) => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [activeIdx, setActiveIdx] = useState(0);
    const [itemsPerView, setItemsPerView] = useState(1);
    const [numDots, setNumDots] = useState(products.length);

    useEffect(() => {
        const update = () => {
            const width = window.innerWidth;
            let ipv = 1;
            if (width > 1100) ipv = 3;
            else if (width > 768) ipv = 2;
            else ipv = 1;

            setItemsPerView(ipv);
            setNumDots(Math.ceil(products.length / ipv));
        };
        update();
        window.addEventListener('resize', update);
        return () => window.removeEventListener('resize', update);
    }, [products.length]);

    const handleScroll = useCallback(() => {
        const el = scrollRef.current;
        if (!el) return;

        const firstCard = el.firstElementChild as HTMLElement;
        if (!firstCard) return;

        const cardWidth = firstCard.offsetWidth + 16;
        const idx = Math.round(el.scrollLeft / (cardWidth * itemsPerView));
        const newIdx = Math.max(0, Math.min(idx, numDots - 1));
        if (newIdx !== activeIdx) setActiveIdx(newIdx);
    }, [numDots, activeIdx, itemsPerView]);

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;
        el.addEventListener('scroll', handleScroll, { passive: true });
        return () => el.removeEventListener('scroll', handleScroll);
    }, [handleScroll]);

    const goTo = (idx: number) => {
        const el = scrollRef.current;
        if (!el) return;
        const firstCard = el.firstElementChild as HTMLElement;
        if (!firstCard) return;

        const cardWidth = firstCard.offsetWidth + 16;
        el.scrollTo({ left: idx * cardWidth * itemsPerView, behavior: 'smooth' });
        setActiveIdx(idx);
    };

    return (
        <div className={styles.carouselWrapper}>
            <div className={styles.carouselGrid} ref={scrollRef}>
                {products.map((p) => (
                    <ProductCard
                        key={`${p.id}-${p.title}`}
                        {...p}
                        isSelected={selectedProductId != null && selectedProductId === p.id}
                        onSelect={onSelect}
                    />
                ))}
            </div>
            {/* Dots — only visible on mobile via CSS, and only if multiple products */}
            {products.length > 1 && (
                <div className={styles.carouselDots}>
                    {Array.from({ length: numDots }).map((_, idx) => (
                        <button
                            key={idx}
                            className={`${styles.carouselDot} ${activeIdx === idx ? styles.carouselDotActive : styles.carouselDotInactive}`}
                            onClick={() => goTo(idx)}
                            aria-label={`Go to page ${idx + 1}`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

/* ============================================================
   CATEGORY PRODUCT GRID (with mobile carousel dots)
   ============================================================ */
const CategoryProductGrid = ({ products, isTShirt, onSelect, selectedProductId, lastItemRef }: { products: any[]; isTShirt: boolean; onSelect: (p: any) => void; selectedProductId?: number | string, lastItemRef?: (node: any) => void }) => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [activeIdx, setActiveIdx] = useState(0);

    const onScroll = useCallback(() => {
        const el = scrollRef.current;
        if (!el || window.innerWidth > 768) return; 

        const cards = el.children;
        if (cards.length < 2) return;
        const firstCard = cards[0] as HTMLElement;
        const cardWidth = firstCard.offsetWidth + 20; // 20px gap

        const idx = Math.round(el.scrollLeft / cardWidth);
        const nextIdx = Math.max(0, Math.min(idx, products.length - 1));
        if (nextIdx !== activeIdx) {
            setActiveIdx(nextIdx);
        }
    }, [activeIdx, products.length]);

    const goTo = (idx: number) => {
        const el = scrollRef.current;
        if (!el) return;
        const card = el.children[idx] as HTMLElement;
        if (card) {
            el.scrollTo({ left: card.offsetLeft - 20, behavior: 'smooth' }); // Adjust for side padding hint
            setActiveIdx(idx);
        }
    };

    return (
        <div className={styles.carouselWrapper}>
            <div 
                className={isTShirt ? styles.tShirtGrid : styles.productGrid} 
                ref={scrollRef}
                onScroll={onScroll}
            >
                {products.map((p) => (
                    isTShirt ? (
                        <TShirtCard
                            key={p.id}
                            {...p}
                            isSelected={selectedProductId != null && selectedProductId === p.id}
                            onSelect={onSelect}
                        />
                    ) : (
                        <ProductCard
                            key={`${p.id}-${p.title}`}
                            {...p}
                            isSelected={selectedProductId != null && selectedProductId === p.id}
                            onSelect={onSelect}
                        />
                    )
                ))}
                {/* Sentinel for infinite scroll */}
                <div ref={lastItemRef} style={{ width: '1px', flexShrink: 0, opacity: 0 }} />
            </div>

            {/* Dots — only visible on mobile via CSS, and only if multiple products */}
            {products.length > 1 && (
                <div className={styles.carouselDots}>
                    {products.slice(0, 15).map((_, idx) => ( // Cap dots if list is very long
                        <button
                            key={idx}
                            className={`${styles.carouselDot} ${activeIdx === idx ? styles.carouselDotActive : styles.carouselDotInactive}`}
                            onClick={() => goTo(idx)}
                            aria-label={`Go to item ${idx + 1}`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

/* ============================================================
   SAFE IMAGE HELPER — ensures invalid src strings never reach <Image>
   ============================================================ */
const FALLBACK_IMG = '/assets/header/shop-icon.svg';
const safeImageSrc = (src: unknown): string => {
    if (typeof src !== 'string' || src.length === 0) return FALLBACK_IMG;
    if (src.startsWith('/') || src.startsWith('http') || src.startsWith('data:')) return src;
    return FALLBACK_IMG;
};

/* ============================================================
   TRUNCATE HELPER — limits text to max length with dots
   ============================================================ */
const truncate = (text: string, limit: number = 1000): string => {
    if (!text || text.length <= limit) return text;
    return text.substring(0, limit) + '...';
};

/* ============================================================
   PRODUCT CARD COMPONENT
   ============================================================ */
interface ProductCardProps {
    id: string | number;
    title: string;
    desc: string;
    price: string | number;
    image: string;
    featured?: boolean;
    bestSelling?: boolean;
    special?: boolean;
    category?: string;
    type?: string;
    variants?: any[];
    weight?: number;
    stock?: number;
    onSelect?: (product: any) => void;
    isSelected?: boolean;
}

const ProductCard = (props: ProductCardProps) => {
    const {
        id, title, desc, price, image: rawImage,
        featured, bestSelling, special, type, category,
        variants = [], weight, stock, onSelect, isSelected
    } = props;
    const { addToCart, cartItems, formatPrice } = useCart();
    const image = safeImageSrc(rawImage);
    const router = useRouter();
    const [isAdding, setIsAdding] = useState(false);

    const isInCart = cartItems.some(item => String(item.id) === String(id));

    const handleAddToCart = async (e: React.MouseEvent) => {
        e.stopPropagation();
        if (isInCart) {
            router.push('/shop/cart');
            return;
        }
        if (isAdding) return;
        setIsAdding(true);
        try {
            const firstVariant = (variants && variants.length > 0) ? variants[0] : null;
            const variantId = firstVariant?._id;
            const size = firstVariant?.attributes?.size;
            const color = firstVariant?.attributes?.color;
            const variantWeight = firstVariant?.attributes?.weight ? Number(firstVariant.attributes.weight) : undefined;

            await addToCart({ 
                id, title, desc, price, image, type, category, 
                variantId, size, color, weight: variantWeight || weight,
                variants
            }, 1);
        } finally {
            setIsAdding(false);
        }
    };

    const handleBuyNow = async (e: React.MouseEvent) => {
        e.stopPropagation();
        if (isAdding) return;
        setIsAdding(true);
        try {
            const firstVariant = (variants && variants.length > 0) ? variants[0] : null;
            const variantId = firstVariant?._id;
            const size = firstVariant?.attributes?.size;
            const color = firstVariant?.attributes?.color;
            const variantWeight = firstVariant?.attributes?.weight ? Number(firstVariant.attributes.weight) : undefined;

            await addToCart({ 
                id, title, desc, price, image, type, category, 
                variantId, size, color, weight: variantWeight || weight,
                variants
            }, 1);
            router.push('/shop/cart');
        } finally {
            setIsAdding(false);
        }
    };

    const cardClassName = `${styles.productCard} ${featured ? styles.productCardFeatured : ''} ${isSelected ? styles.productCardSelected : ''}`;

    return (
        <div className={cardClassName}>
            <div 
                className={styles.clickArea} 
                onClick={() => onSelect && onSelect(props)}
                style={{ cursor: 'pointer' }}
            >
                <div className={styles.productImageBox}>
                    <div className={styles.productImageBg} />
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className={styles.productImage}
                        sizes="(max-width: 768px) 100vw, 379px"
                    />
                    {(bestSelling || special) && (
                        <div className={styles.bestSellingBadgeRight}>
                            <span className={styles.badgeFireIcon}>🔥</span>
                            <span className={styles.badgeText}>Best Selling</span>
                        </div>
                    )}
                </div>

                <div className={styles.productInfo}>
                    <h3 className={styles.productTitle}>{truncate(title, 70)}</h3>

                    <p className={styles.productDesc}>{truncate(desc, 70)}</p>
                    {(price !== undefined && price !== null) && (
                        <div className={styles.productPriceRow}>
                            <span className={styles.productPrice}>
                                {formatPrice(Number(price))}
                            </span>
                        </div>
                    )}
                </div>
            </div>

            <div className={styles.productActionsArea} style={{ paddingTop: '10px' }}>
                <div className={styles.productActions}>
                    <button
                        className={`${styles.cardBtnCart} ${isSelected ? styles.cardBtnCartSelected : styles.cardBtnCartInactive} ${isInCart ? styles.cardBtnCartActive : ''}`}
                        onClick={handleAddToCart}
                    >
                        <span className={styles.cardCartIcon}>
                            <Image
                                src="/shop/icon/blackcart.svg"
                                alt=""
                                width={18}
                                height={16}
                                className={styles.cartIconDefault}
                            />
                        </span>
                        <span className={styles.btnTextCart}>
                            {isInCart ? 'Go Cart' : 'Add'}
                        </span>
                    </button>

                    <button
                        className={`${styles.cardBtnBuy} ${isSelected ? styles.cardBtnBuySelected : styles.cardBtnBuyInactive}`}
                        onClick={handleBuyNow}
                    >
                        <span className={styles.cardBuyText}>Buy Now</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

/* ============================================================
   T-SHIRT CARD COMPONENT
   ============================================================ */
const TShirtCard = ({ id, title, desc, price, image: rawTShirtImage, special, bestSelling, variants, onSelect, isSelected, stock }: any) => {
    const image = safeImageSrc(rawTShirtImage);
    const { addToCart, cartItems, formatPrice } = useCart();
    const router = useRouter();

    const isInCart = cartItems.some(item => item.id === id);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (isInCart) {
            router.push('/shop/cart');
            return;
        }
        const firstVariant = (variants && variants.length > 0) ? variants[0] : null;
        const variantId = firstVariant?._id;
        const size = firstVariant?.attributes?.size;
        const color = firstVariant?.attributes?.color;
        const variantWeight = firstVariant?.attributes?.weight ? Number(firstVariant.attributes.weight) : undefined;

        addToCart({ 
            id, title, desc, price, image, type: 'tshirt', 
            variantId, size, color, weight: variantWeight,
            variants, stock
        }, 1);
    };

    const handleBuyNow = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!isInCart) {
            const firstVariant = (variants && variants.length > 0) ? variants[0] : null;
            const variantId = firstVariant?._id;
            const size = firstVariant?.attributes?.size;
            const color = firstVariant?.attributes?.color;
            const variantWeight = firstVariant?.attributes?.weight ? Number(firstVariant.attributes.weight) : undefined;

            addToCart({ 
                id, title, desc, price, image, type: 'tshirt', 
                variantId, size, color, weight: variantWeight,
                variants, stock
            }, 1);
        }
        router.push('/shop/cart');
    };

    const cardClassName = `${styles.tShirtCard} ${special ? styles.cardSpecial : ''} ${isSelected ? styles.tShirtCardSelected : ''}`;

    return (
        <div className={cardClassName}>
            <div 
                className={styles.clickArea} 
                onClick={() => onSelect && onSelect({ id, title, desc, price, image, special, type: 'tshirt' })}
                style={{ cursor: 'pointer' }}
            >
                <div className={styles.cardImageWrapper}>
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className={styles.cardImage}
                        sizes="(max-width: 768px) 100vw, 326px"
                    />

                    {(special || bestSelling) && (
                        <div className={styles.bestSellingBadgeRight}>
                            <span className={styles.badgeFireIcon}>🔥</span>
                            <span className={styles.badgeText}>Best Selling</span>
                        </div>
                    )}
                </div>
                <div className={styles.cardInfo}>
                    <h3 className={styles.cardTitle}>{truncate(title, 70)}</h3>
                    <p className={styles.cardDesc}>{truncate(desc, 70)}</p>
                    {(price !== undefined && price !== null) && (
                        <span className={styles.cardPrice}>
                            {formatPrice(Number(price))}
                        </span>
                    )}
                </div>
            </div>

            <div className={styles.cardActionsArea} style={{ padding: '0 16px 16px' }}>
                <div className={styles.cardActions}>
                    <button
                        className={`${styles.cardBtn} ${isSelected ? styles.cardBtnCartSelected : styles.cardBtnCartInactive} ${isInCart ? styles.cardBtnCartActive : ''}`}
                        onClick={handleAddToCart}
                    >
                        <Image
                            src="/shop/icon/blackcart.svg"
                            alt=""
                            width={14}
                            height={14}
                            className={styles.cartIcon}
                        />
                        <span className={`${styles.btnText} ${isInCart ? styles.btnTextActive : ''}`}>
                            {isInCart ? 'Go Cart' : 'Add'}
                        </span>
                    </button>
                    <button
                        className={`${styles.cardBtn} ${isSelected ? styles.cardBtnBuySelected : styles.cardBtnBuyInactive}`}
                        onClick={handleBuyNow}
                    >
                        <span className={styles.cardBuyText}>Buy Now</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

/* ============================================================
   T-SHIRT DETAILED VIEW
   ============================================================ */
const TShirtDetailedView = ({ product, onBack, onSelect, relatedProducts }: any) => {
    const { addToCart, cartItems, formatPrice } = useCart();
    const router = useRouter();
    const defaultImages = [
        safeImageSrc(product.image) || '/shop/tshirt/detailedcart/yellowtshirt.webp',
        '/shop/tshirt/detailedcart/yellow-shirt.webp',
        '/shop/tshirt/detailedcart/yellowfront.webp',
        '/shop/tshirt/detailedcart/yellowback.webp',
    ];
    const [images, setImages] = useState<string[]>(() => {
        if (product && Array.isArray(product.gallery) && product.gallery.length > 0) {
            return product.gallery.map((img: string) => safeImageSrc(img));
        }
        return defaultImages;
    });
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [selectedColor, setSelectedColor] = useState<number | null>(null);
    const [quantity, setQuantity] = useState(1);
    const isOptionsSelected = selectedSize !== null && selectedColor !== null;
    const [showSizeChart, setShowSizeChart] = useState(false);
    const [relatedActiveIdx, setRelatedActiveIdx] = useState(0);
    const [itemsPerView, setItemsPerView] = useState(1);
    const [numDots, setNumDots] = useState(relatedProducts.length);
    const [isAdding, setIsAdding] = useState(false);
    const [showMore, setShowMore] = useState(false);

    const leftDetails = [
        { key: "Color", value: "Black" },
        { key: "Length", value: "Full Length" },
        { key: "Package Contains", value: "1 T Shirt" },
        { key: "Fabric", value: "Polyester / Cotton Blend" },
        // Repeat
        { key: "Color", value: "Black" },
        { key: "Length", value: "Full Length" },
        { key: "Package Contains", value: "1 T Shirt" },
        { key: "Fabric", value: "Polyester / Cotton Blend" }
    ];

    const rightDetails = [
        { key: "Wash Care", value: "Machine Wash" },
        { key: "Fabric", value: "Polyester" },
        { key: "Product Code", value: "7026593302" },
        { key: "Pattern", value: "Printed / Solid" },
        // { key: "Fit", value: "Regular Fit" }, 
        // { key: "Occasion", value: "Casual" },
        // Repeat
        { key: "Wash Care", value: "Machine Wash" },
        { key: "Fabric", value: "Polyester" },
        { key: "Product Code", value: "7026593302" },
        { key: "Pattern", value: "Printed / Solid" }
        // { key: "Fit", value: "Regular Fit" }, 
        // { key: "Occasion", value: "Casual" } 
    ];

    useEffect(() => {
        const update = () => {
            const isTablet = window.innerWidth > 768 && window.innerWidth <= 1100;
            if (isTablet && relatedProducts.length > 1) {
                setItemsPerView(Math.ceil(relatedProducts.length / 2));
                setNumDots(2);
            } else {
                setItemsPerView(1);
                setNumDots(relatedProducts.length);
            }
        };
        update();
        window.addEventListener('resize', update);
        return () => window.removeEventListener('resize', update);
    }, [relatedProducts.length]);
    const relatedScrollRef = useRef<HTMLDivElement>(null);

    const getCurrentVariantId = () => {
        if (!product.variants || !Array.isArray(product.variants)) return undefined;
        const colorName = colorVariants.find((v: any) => v.id === selectedColor)?.color;
        const match = product.variants.find((v: any) =>
            v.attributes?.size === selectedSize &&
            v.attributes?.color === colorName
        );
        return match?._id;
    };

    const currentPrice = useMemo(() => {
        const vid = getCurrentVariantId();
        if (vid && product.variants) {
            const v = product.variants.find((vr: any) => vr._id === vid);
            if (v) return v.prices?.INR?.priceAfterDiscount || v.prices?.INR?.price || v.price || product.price;
        }
        return product.price;
    }, [selectedSize, selectedColor, product]);

    // Sync state when product changes
    useEffect(() => {
        if (product) {
            if (Array.isArray(product.gallery) && product.gallery.length > 0) {
                setImages(product.gallery.map((img: string) => safeImageSrc(img)));
            } else {
                setImages([
                    safeImageSrc(product.image) || '/shop/tshirt/detailedcart/yellowtshirt.webp',
                    '/shop/tshirt/detailedcart/yellow-shirt.webp',
                    '/shop/tshirt/detailedcart/yellowfront.webp',
                    '/shop/tshirt/detailedcart/yellowback.webp',
                ]);
            }
            setQuantity(1);
            setSelectedColor(null);
            setSelectedSize(null);
        }
    }, [product]);

    const handleRelatedScroll = useCallback(() => {
        const el = relatedScrollRef.current;
        if (!el) return;
        const grid = el.firstElementChild as HTMLElement;
        const firstCard = grid?.firstElementChild as HTMLElement;
        if (!firstCard) return;

        const cardWidth = firstCard.offsetWidth + 12;
        const idx = Math.round(el.scrollLeft / (cardWidth * itemsPerView));
        const newIdx = Math.max(0, Math.min(idx, numDots - 1));
        if (newIdx !== relatedActiveIdx) {
            setRelatedActiveIdx(newIdx);
        }
    }, [numDots, relatedActiveIdx, itemsPerView]);

    const scrollToRelated = (idx: number) => {
        const el = relatedScrollRef.current;
        if (!el) return;
        const grid = el.firstElementChild as HTMLElement;
        const firstCard = grid?.firstElementChild as HTMLElement;
        if (!firstCard) return;

        const cardWidth = firstCard.offsetWidth + 12;
        el.scrollTo({
            left: idx * cardWidth * itemsPerView,
            behavior: 'smooth'
        });
    };

    const handleSwapImage = (index: number) => {
        if (index === 0) return;
        const newImages = [...images];
        const temp = newImages[0];
        newImages[0] = newImages[index];
        newImages[index] = temp;
        setImages(newImages);
    };

    const selectedImage = images[0];

    const colorVariants = product && Array.isArray(product.colors) && product.colors.length > 0
        ? product.colors.map((c: string, index: number) => ({
            id: index + 1,
            color: c,
            img: images[index + 1] || images[0],
        }))
        : [
            { id: 1, color: 'Yellow', img: '/shop/tshirt/detailedcart/yellow.webp' },
            { id: 2, color: 'Green', img: '/shop/tshirt/detailedcart/green.webp' },
            { id: 3, color: 'Red', img: '/shop/tshirt/detailedcart/red.webp' },
            { id: 4, color: 'Blue', img: '/shop/tshirt/detailedcart/blue.webp' },
            { id: 5, color: 'Purple', img: '/shop/tshirt/detailedcart/purple.webp' },
        ];

    // Check if the current configuration is in the cart
    const selectedColorName = colorVariants.find((v: { id: number; color: string; img: string }) => v.id === selectedColor)?.color;
    const isInCart = cartItems.some(
        (item: any) =>
            item.id === product.id &&
            item.size === selectedSize &&
            item.color === selectedColorName
    );


    return (
        <div className={styles.detailedViewContainer}>
            <div className={styles.backSection}>
                <button className={styles.backBtn} onClick={onBack}>
                    <span>‹</span> Back to Shop
                </button>
            </div>
            <section className={styles.tShirtDetailedHero}>
                <div className={styles.tShirtGallery}>
                    <div className={styles.tShirtThumbnails}>
                        {images.slice(1).map((thumb, idx) => (
                            <div
                                key={idx + 1}
                                className={styles.tShirtThumb}
                                onClick={() => handleSwapImage(idx + 1)}
                            >
                                <Image
                                    src={thumb}
                                    alt=""
                                    fill
                                    className={styles.mainTShirtImg}
                                    sizes="(max-width: 768px) 100px, 170px"
                                    style={{ objectFit: 'contain' }}
                                />
                            </div>
                        ))}
                    </div>
                    <div className={styles.tShirtMainView}>
                        <Image
                            src={selectedImage}
                            alt={product.title}
                            fill
                            className={styles.mainTShirtImg}
                            priority
                            sizes="(max-width: 768px) 100vw, 500px"
                            style={{ objectFit: 'contain' }}
                        />
                    </div>
                </div>

                <div className={styles.tShirtDetailsCol}>
                    <div className={styles.tShirtHeaderCol}>
                        <h1 className={styles.tShirtName}>{product.title || "Round-Neck Comfort Fit T-Shirt"}</h1>
                        <div className={styles.tShirtPriceRatingRow}>
                            <span className={styles.tShirtPriceLarge}>
                                {formatPrice(Number(currentPrice || 0))}
                            </span>
                            <div className={styles.tShirtRatingRow}>
                                <div className={styles.ratingBox}>
                                     <Image src="/shop/icon/star.svg" alt="" width={22} height={21} className={styles.starIcon} />
                                     <span className={styles.ratingValue}>4.3</span>
                                 </div>
                                 <div className={styles.stockDivider} />
                                 <span className={styles.inStockText}>In Stock</span>
                            </div>
                        </div>
                    </div>

                    <p className={styles.tShirtLongDesc}>
                        {truncate(product.desc || "A soft, breathable t-shirt designed for all-day comfort. Featuring a classic round neck and relaxed fit, it’s perfect for effortless everyday style.", 1500)}
                    </p>

                    <div className={styles.detailsDivider} />

                    <div className={styles.selectorGroup}>
                        <div className={styles.selectorLabelRow}>
                            <span className={styles.selectorTitle}>Size</span>
                            <span className={styles.sizeGuideLink} onClick={() => setShowSizeChart(true)}>Size Guide ›</span>
                        </div>
                        <div className={styles.sizeOptions}>
                            {['S', 'M', 'L', 'XL', 'XXL'].map((size: string) => (
                                <div
                                    key={size}
                                    className={`${styles.sizeBox} ${selectedSize === size ? styles.sizeActive : ''}`}
                                    onClick={() => setSelectedSize(size)}
                                >
                                    {size}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className={styles.selectorGroup}>
                        <span className={styles.selectorTitle}>Colors</span>
                        <div className={styles.colorOptions}>
                            {colorVariants.map((variant: { id: number; color: string; img: string }) => (
                                <div
                                    key={variant.id}
                                    className={`${styles.colorBox} ${selectedColor === variant.id ? styles.colorActive : ''}`}
                                    onClick={() => {
                                        setSelectedColor(variant.id);
                                        const imgIndex = images.indexOf(variant.img);
                                        if (imgIndex !== -1) {
                                            handleSwapImage(imgIndex);
                                        } else {
                                            const newImages = [...images];
                                            newImages[0] = variant.img;
                                            setImages(newImages);
                                        }
                                    }}
                                >
                                    <Image src={variant.img} alt="" width={67} height={60} className={styles.colorThumbImg} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Product Details Section */}
                    <div className={styles.productDetailsContainer}>
                        <h3 className={styles.productDetailsTitle}>Product Details</h3>
                        <div className={styles.detailsGrid}>
                            {/* Left Column */}
                            <div className={styles.detailsColumn}>
                                {(showMore ? leftDetails : leftDetails.slice(0, 4)).map((item, index) => (
                                    <div key={index} className={styles.detailItem}>
                                        <span className={styles.detailKey}>{item.key}:</span>{" "}
                                        <span className={styles.detailValue}>{item.value}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Right Column */}
                            <div className={styles.detailsColumn}>
                                {(showMore ? rightDetails : rightDetails.slice(0, 4)).map(
                                    (item, index) => (
                                        <div key={index} className={styles.detailItem}>
                                            <span className={styles.detailKey}>{item.key}:</span>{" "}
                                            <span className={styles.detailValue}>{item.value}</span>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>

                        {/* Toggle Button */}
                        <p
                            className={styles.toggle}
                            onClick={() => setShowMore(!showMore)}
                        >
                            {showMore ? "View less" : "View more"}
                        </p>
                    </div>

                    <div className={styles.quantityActionsRow}>
                        <div className={styles.quantityPicker}>
                            <button className={`${styles.qtyBtn} ${styles.minus}`} onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
                            <div className={styles.qtyValue}>{quantity}</div>
                            <button className={`${styles.qtyBtn} ${styles.plus}`} onClick={() => {
                                if (product.stock && quantity >= product.stock) {
                                    toast.error(`Only ${product.stock} items available`);
                                    return;
                                }
                                setQuantity(q => q + 1);
                            }}>+</button>
                        </div>
                        <div className={styles.tShirtActionBtns}>
                            <button
                                className={`${styles.btnTShirtAction} ${styles.btnTShirtAdd} ${isOptionsSelected ? styles.btnTShirtAddSelected : styles.btnTShirtAddInactive}`}

                                disabled={isAdding}
                                onClick={async (e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    if (!selectedSize || !selectedColor) {
                                        toast.error("Please select Size and Color first");
                                        return;
                                    }
                                    setIsAdding(true);
                                    const colorName = colorVariants.find((v: { id: number; color: string; img: string }) => v.id === selectedColor)?.color;
                                    const variantId = getCurrentVariantId();
                                    try {
                                        await addToCart(
                                            {
                                                ...product,
                                                image: selectedImage,
                                                price: currentPrice,
                                                variantId: variantId,
                                                size: selectedSize,
                                                color: colorName,
                                                stock: product.stock
                                            },
                                            Number(quantity)
                                        );
                                    } finally {
                                        setIsAdding(false);
                                    }
                                }}
                            >
                                <Image 
                                    src="/shop/icon/blackcart.svg" 
                                    alt="" 
                                    width={18} 
                                    height={18} 
                                    style={{ opacity: 0.4 }}
                                />
                                <span>
                                    Add Cart
                                </span>

                            </button>
                            <button
                                className={`${styles.btnTShirtAction} ${styles.btnTShirtBuy} ${isOptionsSelected ? styles.btnTShirtBuySelected : styles.btnTShirtBuyInactive}`}
                                onClick={async () => {
                                    if (!selectedSize || !selectedColor) {
                                        toast.error("Please select Size and Color first");
                                        return;
                                    }
                                    const colorName = colorVariants.find((v: { id: number; color: string; img: string }) => v.id === selectedColor)?.color;
                                    const variantId = getCurrentVariantId();
                                    await addToCart(
                                        {
                                            ...product,
                                            image: selectedImage,
                                            price: currentPrice,
                                            variantId: variantId,
                                            size: selectedSize,
                                            color: colorName,
                                            stock: product.stock
                                        },
                                        quantity
                                    );
                                    router.push('/shop/cart');
                                }}
                            >
                                Buy Now
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Items Section */}
            <div className={styles.tShirtRelatedItemsSection}>
                <div className={styles.relatedSectionHeader}>
                    <div className={styles.orangeIndicator} />
                    <h2 className={styles.relatedHeading}>Related Item</h2>
                </div>

                <div className={styles.relatedScrollWrapper} ref={relatedScrollRef} onScroll={handleRelatedScroll}>
                    <div className={styles.relatedGrid}>
                        {relatedProducts.map((rp: any) => (
                            <div key={rp.id} className={styles.relatedCard} onClick={() => onSelect && onSelect(rp)}>
                                <div className={styles.relatedImgArea}>
                                    <div className={styles.relatedCardBg} />
                                    <Image src={safeImageSrc(rp.image)} alt={rp.title} width={326} height={297} className={styles.relatedProductImg} />
                                    {(rp.special || rp.bestSelling) && (
                                        <div className={styles.bestSellingBadgeRight}>
                                            <span className={styles.badgeFireIcon}>🔥</span>
                                            <span className={styles.badgeText}>Best Selling</span>
                                        </div>
                                    )}
                                </div>
                                <div className={styles.relatedInfo}>
                                    <div className={styles.relatedTextMain}>
                                        <h3 className={styles.relatedTitle}>{truncate(rp.title, 70)}</h3>
                                        <p className={styles.relatedSubtitle}>{truncate(rp.desc, 70)}</p>
                                    </div>
                                    <div className={styles.relatedPriceGroup}>
                                        <span className={styles.relatedPrice}>
                                            {formatPrice(Number(rp.price || 0))}
                                        </span>
                                    </div>
                                </div>
                                <div className={styles.relatedBtnRow}>
                                    <button
                                        className={`${styles.btnRelated} ${styles.btnRelatedAdd} ${cartItems.some((item: any) => item.id === rp.id) ? styles.btnRelatedAddActive : ''}`}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            if (cartItems.some((item: any) => item.id === rp.id)) {
                                                router.push('/shop/cart');
                                                return;
                                            }
                                            const vid = (rp.variants && rp.variants.length > 0) ? rp.variants[0]._id : undefined;
                                            addToCart({ ...rp, variantId: vid, stock: rp.stock });
                                        }}
                                    >
                                        <Image src={cartItems.some((item: any) => item.id === rp.id) ? "/shop/icon/blackcart.svg" : "/shop/icon/blackcart.svg"} alt="" width={18} height={18} style={{ opacity: 0.4 }} />
                                        <span className={cartItems.some((item: any) => item.id === rp.id) ? styles.btnRelatedAddTextActive : ''}>
                                            {cartItems.some((item: any) => item.id === rp.id) ? 'Go Cart' : 'Add Cart'}
                                        </span>
                                    </button>
                                    <button
                                        className={`${styles.btnRelated} ${styles.btnRelatedBuy}`}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            const pIsInCart = cartItems.some((item: any) => item.id === rp.id);
                                            if (!pIsInCart) {
                                                const vid = (rp.variants && rp.variants.length > 0) ? rp.variants[0]._id : undefined;
                                                addToCart({ ...rp, variantId: vid });
                                            }
                                            router.push('/shop/cart');
                                        }}
                                    >
                                        <span>Buy Now</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Tablet/Mobile Pagination Dots */}
                <div className={styles.relatedPagination}>
                    {relatedProducts.length > 1 && Array.from({ length: numDots }).map((_, idx: number) => (
                        <div
                            key={idx}
                            className={`${styles.relatedDot} ${relatedActiveIdx === idx ? styles.relatedDotActive : styles.relatedDotInactive}`}
                            onClick={() => scrollToRelated(idx)}
                        />
                    ))}
                </div>
            </div>

            {/* Size Chart Modal */}
            {
                showSizeChart && (
                    <div className={styles.modalOverlay} onClick={() => setShowSizeChart(false)}>
                        <div className={styles.sizeChartModal} onClick={(e) => e.stopPropagation()}>
                            <div className={styles.modalHeaderRow}>
                                <h2 className={styles.modalTitle}>Size Chart</h2>
                                <button className={styles.modalCloseBtn} onClick={() => setShowSizeChart(false)}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                            </div>

                            <div className={styles.sizeChartTableArea}>
                                <div className={styles.tableHeadRow}>
                                    <div className={styles.tableCellHead}>Brand Size</div>
                                    <div className={styles.tableCellHead}>Neck (Inch)</div>
                                    <div className={styles.tableCellHead}>Chest (Inch)</div>
                                    <div className={styles.tableCellHead}>Waist (Inch)</div>
                                </div>

                                <div className={styles.tableBody}>
                                    {[
                                        { s: '2XS', n: '13.5', c: '31 -32', w: '25.5 - 26.5' },
                                        { s: 'XS', n: '14', c: '33 -34', w: '27.5 - 28.5' },
                                        { s: 'S', n: '14.5', c: '35 -37', w: '29.5 - 31.5' },
                                        { s: 'M', n: '15 -15.5', c: '38 -40', w: '32.5 - 34.5' },
                                        { s: 'L', n: '16 -16.5', c: '42 -44', w: '36.5 - 38.5' },
                                        { s: 'XL', n: '17 -17.5', c: '46 -48', w: '40.5 - 42.5' }
                                    ].map((row, i) => (
                                        <div key={row.s} className={styles.tableDataRow}>
                                            <div className={styles.tableCellBrand}>{row.s}</div>
                                            <div className={styles.tableCellVal}>{row.n}</div>
                                            <div className={styles.tableCellVal}>{row.c}</div>
                                            <div className={styles.tableCellVal}>{row.w}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }

            {/* Soft background glow from Figma */}
            <div className={styles.bgEllipse} />
        </div>
    );
};

/* ============================================================
   GENERIC PRODUCT DETAILED VIEW
   ============================================================ */
const GenericProductDetailedView = ({ product, onBack, onSelect, relatedProducts }: any) => {
    const { addToCart, cartItems, formatPrice } = useCart();
    const router = useRouter();
    const safeProductImage = safeImageSrc(product.image);
    const [mainImage, setMainImage] = useState(safeProductImage);
    const [quantity, setQuantity] = useState(1);
    const [relatedActiveIdx, setRelatedActiveIdx] = useState(0);
    const [itemsPerView, setItemsPerView] = useState(1);
    const [isAdding, setIsAdding] = useState(false);
    const [numDots, setNumDots] = useState(relatedProducts.length);
    const [showMore, setShowMore] = useState(false);

    useEffect(() => {
        const update = () => {
            const isTablet = window.innerWidth > 768 && window.innerWidth <= 1100;
            if (isTablet && relatedProducts.length > 1) {
                setItemsPerView(Math.ceil(relatedProducts.length / 2));
                setNumDots(2);
            } else {
                setItemsPerView(1);
                setNumDots(relatedProducts.length);
            }
        };
        update();
        window.addEventListener('resize', update);
        return () => window.removeEventListener('resize', update);
    }, [relatedProducts.length]);

    const relatedScrollRef = useRef<HTMLDivElement>(null);

    // Sync state when product changes
    useEffect(() => {
        if (product) {
            setMainImage(safeImageSrc(product.image));
            setQuantity(1);
        }
    }, [product]);

    const handleRelatedScroll = useCallback(() => {
        const el = relatedScrollRef.current;
        if (!el) return;
        const grid = el.firstElementChild as HTMLElement;
        const firstCard = grid?.firstElementChild as HTMLElement;
        if (!firstCard) return;

        const cardWidth = firstCard.offsetWidth + 12;
        const idx = Math.round(el.scrollLeft / (cardWidth * itemsPerView));
        const newIdx = Math.max(0, Math.min(idx, numDots - 1));
        if (newIdx !== relatedActiveIdx) {
            setRelatedActiveIdx(newIdx);
        }
    }, [numDots, relatedActiveIdx, itemsPerView]);

    const scrollToRelated = (idx: number) => {
        const el = relatedScrollRef.current;
        if (!el) return;
        const grid = el.firstElementChild as HTMLElement;
        const firstCard = grid?.firstElementChild as HTMLElement;
        if (!firstCard) return;

        const cardWidth = firstCard.offsetWidth + 12;
        el.scrollTo({
            left: idx * cardWidth * itemsPerView,
            behavior: 'smooth'
        });
    };

    const thumbnails = [
        safeProductImage,
        safeProductImage,
        safeProductImage,
    ];

    const bookDetails = [
        { label: 'Reading age', value: 'age: 15 years and above', icon: '/assets/header/alumni-icon.svg' },
        { label: 'Print Length', value: '300 pages reading content.', icon: '/assets/header/subscribe-icon.svg' },
        { label: 'Language', value: 'English', icon: '/assets/header/volunteer-icon.svg' },
        { label: 'Dimensions', value: '13.4 x 2.2 x 18.4 cm', icon: '/assets/header/corporate-icon.svg' },
        { label: 'Publisher', value: 'The Yoga Institute', icon: '/assets/header/donate-icon.svg' },
    ];

    const bookTechnicalSpecs = {
        left: [
            { key: "ASIN", value: "B0FJ8SCQPZ" },
            { key: "Publication date", value: "July 20, 2026" },
            { key: "Print Length", value: "200 Pages" },
            { key: "Dimensions", value: "5.5 × 0.7 × 8.5 inches" },
            // Repeat for intentional duplication
            { key: "ASIN", value: "B0FJ8SCQPZ" },
            { key: "Publication date", value: "July 20, 2026" },
            { key: "Print Length", value: "200 Pages" },
            { key: "Dimensions", value: "5.5 × 0.7 × 8.5 inches" }
        ],
        right: [
            { key: "Publisher", value: "The Yoga Institute" },
            { key: "Language", value: "English" },
            { key: "Item Weight", value: "12.6 ounces" },
            { key: "ISBN -13", value: "979-8293119592" },
            // Repeat for intentional duplication
            { key: "Publisher", value: "The Yoga Institute" },
            { key: "Language", value: "English" },
            { key: "Item Weight", value: "12.6 ounces" },
            { key: "ISBN -13", value: "979-8293119592" }
        ]
    };


    const isBook = product.type === 'book' || product.category?.toLowerCase() === 'books' || product.category?.toLowerCase() === 'book' || product.type?.toLowerCase().includes('book');
    const isInCart = cartItems.some((item: any) => String(item.id) === String(product.id));

    const isOptionsSelected = true; // Generic products like books don't have variants to select


    return (
        <div className={styles.detailedViewContainer}>
            <div className={styles.backSection}>
                <button className={styles.backBtn} onClick={onBack}>
                    <span>‹</span> Back to Shop
                </button>
            </div>
            <section className={styles.bookDetailedHero}>
                <div className={styles.bookGallery}>
                    <div className={styles.bookThumbnails}>
                        {thumbnails.map((thumb, idx) => (
                            <div
                                key={idx}
                                className={`${styles.bookThumb} ${mainImage === thumb ? styles.activeBookThumb : ''}`}
                                onClick={() => setMainImage(thumb)}
                            >
                                <Image
                                    src={thumb}
                                    alt=""
                                    fill
                                    sizes="(max-width: 768px) 100px, 170px"
                                    style={{ objectFit: 'contain' }}
                                />
                            </div>
                        ))}
                    </div>
                    <div className={styles.bookMainView}>
                        <Image
                            src={mainImage}
                            alt={product.title}
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, 500px"
                            style={{ objectFit: 'contain' }}
                        />
                    </div>
                </div>

                <div className={styles.bookDetailsCol}>
                    <div className={styles.tShirtHeaderCol}>
                        <h1 className={styles.tShirtName}>{product.title}</h1>
                        <div className={styles.tShirtPriceRatingRow}>
                            <span className={styles.tShirtPriceLarge}>
                                {formatPrice(Number(product.price || 0))}
                            </span>
                            <div className={styles.tShirtRatingRow}>
                                 <span className={product.stock > 0 ? styles.inStockText : styles.outOfStockText}>
                                     {product.stock > 0 ? (product.stock < 10 ? `Only ${product.stock} left` : 'In Stock') : 'Out of Stock'}
                                 </span>
                            </div>
                        </div>
                    </div>

                    <p className={styles.bookLongDesc}>
                        {truncate(product.desc || `This product from The Yoga Institute is designed with the highest quality standards to support your practice and lifestyle.`, 1500)}
                    </p>

                    <div className={styles.bookUnderline} />

                    {isBook && (
                        <>
                            {/* Horizontal Spec Cards Row */}
                            <div className={styles.productDetailsGrid}>
                                <div className={styles.scrollWrapper}>
                                    <div className={styles.specCardsRow} id="specCardsScroll">
                                        {bookDetails.map((detail, idx) => (
                                            <div key={idx} className={styles.detailCard}>
                                                <div className={styles.detailCardInner}>
                                                    <span className={styles.detailLabel}>{detail.label}</span>
                                                    <div className={styles.detailContent}>
                                                        <div className={styles.detailIcon}>
                                                            <Image src={detail.icon} alt="" width={24} height={24} style={{ filter: 'invert(48%) sepia(87%) saturate(1915%) hue-rotate(338deg) brightness(101%) contrast(101%)' }} />
                                                        </div>
                                                        <span className={styles.detailValueSmall}>{detail.value}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <button
                                        className={styles.rightChevron}
                                        onClick={() => {
                                            const el = document.getElementById('specCardsScroll');
                                            if (el) el.scrollBy({ left: 160, behavior: 'smooth' });
                                        }}
                                        aria-label="Scroll right"
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="9 18 15 12 9 6" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            {/* Technical Details Box */}
                            <div className={styles.productDetailsContainer}>
                                <h3 className={styles.productDetailsTitle}>Product Details</h3>
                                <div className={styles.detailsGrid}>
                                    <div className={styles.detailsColumn}>
                                        {bookTechnicalSpecs.left.slice(0, showMore ? undefined : 4).map((item, index) => (
                                            <div key={index} className={styles.detailItemRow}>
                                                <span className={styles.detailKeyBold}>{item.key}:</span>{" "}
                                                <span className={styles.detailValueSlim}>{item.value}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className={styles.detailsColumn}>
                                        {bookTechnicalSpecs.right.slice(0, showMore ? undefined : 4).map((item, index) => (
                                            <div key={index} className={styles.detailItemRow}>
                                                <span className={styles.detailKeyBold}>{item.key}:</span>{" "}
                                                <span className={styles.detailValueSlim}>{item.value}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <p
                                    className={styles.viewMoreToggle}
                                    onClick={() => setShowMore(!showMore)}
                                >
                                    {showMore ? "View Less" : "View More"}
                                </p>
                            </div>
                        </>
                    )}

                    {!isBook && (
                        <div className={styles.trustBadgesRow}>
                            <div className={styles.trustBadgeItem}>
                                <Image src="/shop/checkout/securepayment.svg" alt="" width={24} height={24} />
                                <span>Secure Payment</span>
                            </div>
                            <div className={styles.trustBadgeItem}>
                                <Image src="/shop/checkout/easyreturn.svg" alt="" width={24} height={24} />
                                <span>Easy Returns</span>
                            </div>
                            <div className={styles.trustBadgeItem}>
                                <Image src="/shop/checkout/trusted.svg" alt="" width={24} height={24} />
                                <span>Trusted Brand</span>
                            </div>
                        </div>
                    )}

                    <div className={styles.bookQuantityPicker}>
                        <div className={styles.quantityPicker}>
                            <button className={`${styles.qtyBtn} ${styles.minus}`} onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
                            <div className={styles.qtyValue}>{quantity}</div>
                            <button className={`${styles.qtyBtn} ${styles.plus}`} onClick={() => {
                                if (product.stock && quantity >= product.stock) {
                                    toast.error(`Only ${product.stock} items available`);
                                    return;
                                }
                                setQuantity(q => q + 1);
                            }}>+</button>
                        </div>
                    </div>

                    <div className={styles.bookFinalActions}>
                        <button
                            className={`${styles.btnBookAction} ${styles.btnBookAdd} ${isOptionsSelected ? styles.btnBookAddSelected : styles.btnBookAddInactive}`}
                            disabled={!isOptionsSelected || isAdding}
                            onClick={async (e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setIsAdding(true);
                                try {
                                    const vid = (product.variants && product.variants.length > 0) ? product.variants[0]._id : undefined;
                                    await addToCart(
                                        {
                                            ...product,
                                            image: mainImage,
                                            variantId: vid
                                        },
                                        quantity
                                    );
                                } finally {
                                    setIsAdding(false);
                                }
                            }}
                        >
                            <Image
                                src="/shop/icon/blackcart.svg"
                                alt=""
                                width={18}
                                height={18}
                            />
                            <span>
                                Add Cart
                            </span>
                        </button>
                        <button
                            className={`${styles.btnBookAction} ${styles.btnBookBuy} ${isOptionsSelected ? styles.btnBookBuySelected : styles.btnBookBuyInactive}`}
                            onClick={async () => {
                                const vid = (product.variants && product.variants.length > 0) ? product.variants[0]._id : undefined;
                                await addToCart(
                                    {
                                        ...product,
                                        image: mainImage,
                                        variantId: vid
                                    },
                                    quantity
                                );
                                router.push('/shop/cart');
                            }}
                            disabled={!isOptionsSelected}
                        >
                            Buy Now
                        </button>
                    </div>
                </div>
            </section>

            {/* Related Items Section for Books */}
            <div className={styles.relatedItemsSection}>
                <div className={styles.relatedSectionHeader}>
                    <div className={styles.orangeIndicator} />
                    <h2 className={styles.relatedHeading}>Related Item</h2>
                </div>

                {/* Desktop Grid / Mobile Carousel Container */}
                <div className={styles.relatedScrollWrapper} ref={relatedScrollRef} onScroll={handleRelatedScroll}>
                    <div className={styles.relatedGrid}>
                        {relatedProducts.map((p: any) => (
                            <div key={p.id} className={styles.relatedCard} onClick={() => onSelect && onSelect(p)}>
                                <div className={styles.relatedImgArea}>
                                    <div className={styles.relatedCardBg} />
                                    <Image src={safeImageSrc(p.image)} alt={p.title} width={326} height={297} className={styles.relatedProductImg} />
                                    {p.special && (
                                        <div className={styles.bestSellingBadgeRight}>
                                            <span className={styles.badgeFireIcon}>🔥</span>
                                            <span className={styles.badgeText}>Best Selling</span>
                                        </div>
                                    )}
                                </div>
                                <div className={styles.relatedInfo}>
                                    <div className={styles.relatedTextMain}>
                                        <h3 className={styles.relatedTitle}>{truncate(p.title, 70)}</h3>
                                        <p className={styles.relatedSubtitle}>{truncate(p.desc, 70)}</p>
                                    </div>
                                    <div className={styles.relatedPriceGroup}>
                                        <span className={styles.relatedPrice}>
                                            {formatPrice(Number(p.price || 0))}
                                        </span>
                                    </div>
                                </div>
                                <div className={styles.relatedBtnRow}>
                                    <button
                                        className={`${styles.btnRelated} ${styles.btnRelatedAdd} ${cartItems.some((item: any) => item.id === p.id) ? styles.btnRelatedAddActive : ''}`}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            if (cartItems.some((item: any) => item.id === p.id)) {
                                                router.push('/shop/cart');
                                                return;
                                            }
                                            const vid = (p.variants && p.variants.length > 0) ? p.variants[0]._id : undefined;
                                            addToCart({ ...p, variantId: vid, stock: p.stock });
                                        }}
                                    >
                                        <Image src={cartItems.some((item: any) => item.id === p.id) ? "/shop/icon/blackcart.svg" : "/shop/icon/blackcart.svg"} alt="" width={18} height={18} style={{ opacity: 0.4 }} />
                                        <span className={cartItems.some((item: any) => item.id === p.id) ? styles.btnRelatedAddTextActive : ''}>
                                            {cartItems.some((item: any) => item.id === p.id) ? 'Go Cart' : 'Add Cart'}
                                        </span>
                                    </button>
                                    <button
                                        className={`${styles.btnRelated} ${styles.btnRelatedBuy}`}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            const pIsInCart = cartItems.some((item: any) => item.id === p.id);
                                            if (!pIsInCart) {
                                                const vid = (p.variants && p.variants.length > 0) ? p.variants[0]._id : undefined;
                                                addToCart({ ...p, variantId: vid });
                                            }
                                            router.push('/shop/cart');
                                        }}
                                    >
                                        <span>Buy Now</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Tablet/Mobile Pagination Dots */}
                <div className={styles.relatedPagination}>
                    {relatedProducts.length > 1 && Array.from({ length: numDots }).map((_, idx: number) => (
                        <div
                            key={idx}
                            className={`${styles.relatedDot} ${relatedActiveIdx === idx ? styles.relatedDotActive : styles.relatedDotInactive}`}
                            onClick={() => scrollToRelated(idx)}
                        />
                    ))}
                </div>
            </div>

            <div className={styles.bgEllipse} />
        </div>
    );
};

/* ============================================================
   PAGE
   ============================================================ */
const ShopPage = () => {
    const router = useRouter();
    const { addToCart, cartCount, cartItems } = useCart();
    const [activeSlide, setActiveSlide] = useState(0);
    const [activeCategory, setActiveCategory] = useState<string | null>(null);
    const [selectedProduct, setSelectedProduct] = useState<any>(null);

    // Scroll to top when a product is selected for detailed view
    useEffect(() => {
        if (selectedProduct) {
            window.scrollTo({ top: 0, behavior: 'instant' });
        }
    }, [selectedProduct]);

    const [searchTerm, setSearchTerm] = useState('');
    const [products, setProducts] = useState<ShopProduct[]>([]);
    const [allProducts, setAllProducts] = useState<ShopProduct[]>([]); // stores initial load for category extraction
    const [loading, setLoading] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);

    const observer = useRef<IntersectionObserver | null>(null);
    const lastProductRef = useCallback((node: HTMLDivElement) => {
        if (loading || loadingMore) return;
        if (observer.current) observer.current.disconnect();

        observer.current = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && hasMore) {
                loadMore();
            }
        });

        if (node) observer.current.observe(node);
    }, [loading, loadingMore, hasMore]);

    // Initial Fetch (Page 1)
    useEffect(() => {
        let isMounted = true;
        setLoading(true);
        setError(null);
        setPage(1);
        setHasMore(true);

        fetchShopProducts(12, 1)
            .then(data => {
                if (isMounted) {
                    setProducts(data);
                    setAllProducts(data);
                    if (data.length < 12) setHasMore(false);
                }
            })
            .catch(err => {
                if (isMounted) {
                    setError('Failed to load products');
                    console.error(err);
                }
            })
            .finally(() => {
                if (isMounted) setLoading(false);
            });
        return () => { isMounted = false; };
    }, []);

    // Step 2: Extract unique categories dynamically from product data
    const derivedCategories = useMemo(() => {
        const unique = Array.from(new Set(allProducts.map(p => p.category))).filter(Boolean);
        return ['All Products', ...unique.sort()];
    }, [allProducts]);

    // Step 3: Build categoryId mapping from product data
    const categoryMap = useMemo(() => {
        const map: Record<string, string> = {};
        allProducts.forEach(p => {
            if (p.category && p.categoryId) {
                map[p.category] = p.categoryId;
            }
        });
        return map;
    }, [allProducts]);

    const filterSectionRef = useRef<HTMLDivElement>(null);

    // Step 4 & 6: Handle category selection — API call on every click
    const handleCategoryClick = useCallback(async (cat: string | null) => {
        const targetCat = cat || 'All Products';
        setActiveCategory(cat);
        setSelectedProduct(null);
        setLoading(true);
        setError(null);
        setPage(1);
        setHasMore(true);

        // Scroll to the filter section so results are visible
        if (filterSectionRef.current) {
            filterSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        try {
            if (targetCat === 'All Products') {
                const data = await fetchShopProducts(12, 1);
                setProducts(data);
                if (data.length < 12) setHasMore(false);
            } else {
                const catId = categoryMap[targetCat];
                if (!catId) {
                    setError(`Category "${targetCat}" not found`);
                    setLoading(false);
                    return;
                }
                const data = await fetchProductsByCategoryId(catId, 12, 1);
                setProducts(data);
                if (data.length < 12) setHasMore(false);
            }
        } catch (err: any) {
            setError(err.message || 'Failed to load products');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [categoryMap]);

    const loadMore = useCallback(async () => {
        if (loading || loadingMore || !hasMore) return;

        setLoadingMore(true);
        const nextPage = page + 1;

        try {
            let data: ShopProduct[] = [];
            const targetCat = activeCategory || 'All Products';
            if (targetCat === 'All Products') {
                data = await fetchShopProducts(12, nextPage);
            } else {
                const catId = categoryMap[targetCat];
                if (catId) {
                    data = await fetchProductsByCategoryId(catId, 12, nextPage);
                }
            }

            if (data.length === 0) {
                setHasMore(false);
            } else {
                setProducts(prev => [...prev, ...data]);
                setPage(nextPage);
                if (data.length < 12) setHasMore(false);
            }
        } catch (err) {
            console.error("Error loading more products:", err);
        } finally {
            setLoadingMore(false);
        }
    }, [loading, loadingMore, hasMore, page, activeCategory, categoryMap]);

    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    // Dynamic slides based on category
    const getHeroSlides = () => {
        switch (activeCategory) {
            case 'T-Shirts':
                return [
                    {
                        id: 100,
                        heading: 'Authentic Yoga Merchandise Crafted for Practitioners',
                        description: 'Wear your practice—comfortable, breathable yoga apparel designed by The Yoga Institute for every session.',
                        image: '/shop/yellow-man.webp',
                        imageAlt: 'Yoga Apparel',
                        targetCategory: 'T-Shirts'
                    },
                    {
                        id: 101,
                        heading: 'Sustainable Apparel for Conscious Living',
                        description: 'High-quality cotton t-shirts that reflect the philosophy of yoga—simple, elegant, and durable.',
                        image: '/shop/red-girl.webp',
                        imageAlt: 'Yoga Apparel',
                        targetCategory: 'T-Shirts'
                    }
                ];
            case 'Books':
                return [
                    {
                        id: 200,
                        heading: 'Curated Yogic Texts for Study, Practice, and Teaching',
                        description: 'Explore authentic yoga books covering asana, pranayama, philosophy, and lifestyle.',
                        image: '/shop/patanjali-yoga-sutra.webp',
                        imageAlt: 'Yoga Books',
                        targetCategory: 'Books'
                    },
                    {
                        id: 201,
                        heading: 'Timeless Wisdom for Modern Living',
                        description: 'Deepen your understanding with literature handpicked by The Yoga Institute.',
                        image: '/shop/sattvik-kitchen.webp',
                        imageAlt: 'Yoga Books',
                        targetCategory: 'Books'
                    }
                ];
            case 'Bags':
                return [
                    {
                        id: 300,
                        heading: 'Functional & Eco-Friendly Bags',
                        description: 'Versatile carry bags perfect for yoga class, shopping, or everyday errands.',
                        image: '/shop/bag.webp',
                        imageAlt: 'Yoga Bags',
                        targetCategory: 'Bags'
                    }
                ];
            default:
                return heroSlides;
        }
    };

    const currentHeroSlides = getHeroSlides();

    const nextSlide = useCallback(() => {
        if (currentHeroSlides.length > 0) {
            setActiveSlide((prev) => (prev + 1) % currentHeroSlides.length);
        }
    }, [currentHeroSlides.length]);

    const startTimer = useCallback(() => {
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = setInterval(nextSlide, AUTO_SCROLL_INTERVAL);
    }, [nextSlide]);

    useEffect(() => {
        setActiveSlide(0);
        setSelectedProduct(null);
        startTimer();
        return () => { if (timerRef.current) clearInterval(timerRef.current); };
    }, [activeCategory, startTimer]);

    const handleDotClick = (index: number) => {
        setActiveSlide(index);
        startTimer();
    };

    const current = currentHeroSlides[activeSlide] || heroSlides[0];

    // Pool for related products: combine initial load with currently loaded products
    const relatedPool = useMemo(() => {
        const combined = [...allProducts];
        products.forEach(p => {
            if (!combined.some(item => item.id === p.id)) {
                combined.push(p);
            }
        });
        return combined;
    }, [allProducts, products]);

    const bestSellerBooksList = useMemo(
        () => products.filter(p => p.group === 'bestSellerBooks'),
        [products]
    );

    // Compute the featured product for the current hero slide
    const heroFeaturedProduct = useMemo(() => {
        const targetCat = (current as any).targetCategory;
        const currentImage = current.image.toLowerCase();

        if (!targetCat) return relatedPool[0] || allProducts[0] || null;

        // Normalize category for comparison
        const catLower = targetCat.toLowerCase().replace(/s$/, '');

        // Filter products matching the hero slide's category
        const matched = relatedPool.filter(
            (p: ShopProduct) => {
                if (!p.category) return false;
                const pCatLower = p.category.toLowerCase().replace(/s$/, '');
                return p.category === targetCat || pCatLower === catLower || pCatLower.startsWith(catLower) || catLower.startsWith(pCatLower);
            }
        );

        if (matched.length === 0) {
            return relatedPool[0] || allProducts[0] || null;
        }

        // Extract keyword from the hero image filename (e.g. 'patanjali-yoga-sutra' or 'yellow-man')
        const imageFilename = currentImage.split('/').pop()?.split('.')[0]?.replace(/[-_]/g, ' ') || '';
        const imageKeywords = imageFilename.split(' ').filter(w => w.length > 2); // meaningful words

        // Try to find the best match by checking if any product title contains image keywords
        const bestMatch = matched.find(p => {
            const title = p.title.toLowerCase();
            // Check if ANY image keyword appears in the product title
            return imageKeywords.some(keyword => title.includes(keyword));
        });

        if (bestMatch) return bestMatch;

        // Fallback: return the first matched product in the category
        return matched[0];
    }, [current, relatedPool, allProducts]);

    const heroProductInCart = useMemo(() => {
        if (!heroFeaturedProduct) return false;
        const heroId = String(heroFeaturedProduct.id || '');
        const heroVid = (heroFeaturedProduct.variants && heroFeaturedProduct.variants.length > 0) 
            ? String(heroFeaturedProduct.variants[0]._id || '') 
            : '';
        // Check if any cart item matches by product ID (with or without variant)
        return cartItems.some(item => {
            const itemId = String(item.id || '');
            return itemId === heroId;
        });
    }, [heroFeaturedProduct, cartItems]);

    const newReleasesList = useMemo(
        () => products.filter(p => p.group === 'newReleases'),
        [products]
    );

    const popularProductsList = useMemo(
        () => products.filter(p => p.group === 'popularProducts'),
        [products]
    );

    const instituteRecommendedList = useMemo(
        () => products.filter(p => p.group === 'instituteRecommended'),
        [products]
    );

    // Pool for related products: combine initial load with currently loaded products

    const getFilteredProducts = () => {
        let baseProducts: ShopProduct[] = [];
        if (activeCategory === 'All Products' || activeCategory === '') {
            baseProducts = products; // Using local products state which is already ShopProduct[]
        } else {
            baseProducts = products.filter((p: ShopProduct) => p.category === activeCategory);
        }

        if (searchTerm.trim() === '') return baseProducts;

        const term = searchTerm.toLowerCase();
        return baseProducts.filter((p: ShopProduct) =>
            p.title.toLowerCase().includes(term) ||
            p.desc.toLowerCase().includes(term)
        );
    };

    const displayProducts = getFilteredProducts();
    const uniqueDisplayProducts = useMemo(() => {
        return Array.from(new Map(displayProducts.map(item => [item.id + item.title, item])).values());
    }, [displayProducts]);

    const hasItems = uniqueDisplayProducts.length > 0;

    return (
        <div className={styles.pageWrapper}>
            <Header />
            <main>
                {/* ── UNIFIED HERO SECTION ── */}
                {!selectedProduct && (
                    <section className={activeCategory === 'All Products' ? styles.heroSection : styles.tShirtHeroSection}>
                        <div className={styles.heroWrapper} style={{ background: 'transparent' }}>
                            <div className={styles.heroContainer}>
                                <div className={styles.heroContent}>
                                    <div className={styles.heroTextGroup}>
                                        <h1 className={styles.heroHeading} key={`h-${activeSlide}-${activeCategory}`}>
                                            {typeof current.heading === 'string' && current.heading.includes('Teaching') ? (
                                                <>
                                                    {current.heading.split('Teaching')[0]}
                                                    <span style={{ color: '#FF6347' }}>Teaching</span>
                                                    {current.heading.split('Teaching')[1]}
                                                </>
                                            ) : (
                                                current.heading
                                            )}
                                        </h1>
                                        <p className={styles.heroDescription} key={`d-${activeSlide}-${activeCategory}`}>
                                            {truncate(current.description, activeSlide === 0 ? 210 : 250)}
                                        </p>
                                    </div>
                                    <div className={styles.heroActions}>
                                        <button
                                            className={activeCategory === 'All Products' ? styles.btnOutline : styles.btnOutlineTShirt}
                                            onClick={() => {
                                                if (!heroFeaturedProduct) {
                                                    toast.error("Product not available currently");
                                                    return;
                                                }
                                                if (heroProductInCart) {
                                                    toast.success("Item already in cart!");
                                                    router.push('/shop/cart');
                                                    return;
                                                }
                                                const vid = (heroFeaturedProduct.variants && heroFeaturedProduct.variants.length > 0) ? heroFeaturedProduct.variants[0]._id : undefined;
                                                addToCart({ ...heroFeaturedProduct, variantId: vid });
                                            }}
                                        >
                                            <span className={styles.btnIconWrapper}>
                                                <Image src="/shop/icon/orangecart.svg" alt="" width={20} height={20} />
                                            </span>
                                            <span className={`${styles.btnText} ${styles.btnTextOrange}`}>
                                                {heroProductInCart ? 'Go Cart' : 'Add Cart'}
                                            </span>
                                        </button>
                                        <button
                                            className={activeCategory === 'All Products' ? styles.btnFilled : styles.btnFilledTShirt}
                                            onClick={() => {
                                                if (!heroFeaturedProduct) {
                                                    toast.error("Product not available currently");
                                                    return;
                                                }
                                                if (!heroProductInCart) {
                                                    const vid = (heroFeaturedProduct.variants && heroFeaturedProduct.variants.length > 0) ? heroFeaturedProduct.variants[0]._id : undefined;
                                                    addToCart({ ...heroFeaturedProduct, variantId: vid });
                                                }
                                                router.push('/shop/cart');
                                            }}
                                        >
                                            <span className={styles.btnTextWhite}>Buy Now</span>
                                        </button>
                                    </div>
                                </div>

                                <div className={styles.heroImagePanel}>
                                    <Image
                                        src={current.image}
                                        alt={current.imageAlt || 'Hero Image'}
                                        fill
                                        className={styles.heroSlideImage}
                                        priority
                                        sizes="(max-width: 768px) 100vw, 554px"
                                    />
                                    <div className={styles.heroImageOverlay} />
                                </div>
                            </div>

                            <div className={styles.paginationDots}>
                                {currentHeroSlides.map((_, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => handleDotClick(idx)}
                                        className={`${styles.dot} ${activeSlide === idx ? styles.dotActive : styles.dotInactive}`}
                                    />
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* ── CONDITIONAL CONTENT ── */}
                {selectedProduct ? (
                    <section className={selectedProduct.type === 'tshirt' ? styles.tShirtViewWrapper : styles.bookViewWrapper}>
                        {selectedProduct.type === 'tshirt' ? (
                            <TShirtDetailedView
                                product={selectedProduct}
                                relatedProducts={[
                                    ...relatedPool.filter(p => p.id !== selectedProduct.id && (p.category === selectedProduct.category || p.type === 'tshirt')),
                                    ...relatedPool.filter(p => p.id !== selectedProduct.id && p.category !== selectedProduct.category && p.type !== 'tshirt')
                                ].slice(0, 10)}
                                onBack={() => setSelectedProduct(null)}
                                onSelect={(p: any) => {
                                    setSelectedProduct(p);
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                            />
                        ) : (
                            <GenericProductDetailedView
                                product={selectedProduct}
                                relatedProducts={[
                                    ...relatedPool.filter(p => p.id !== selectedProduct.id && p.category === selectedProduct.category),
                                    ...relatedPool.filter(p => p.id !== selectedProduct.id && p.category !== selectedProduct.category)
                                ].slice(0, 10)}
                                onBack={() => setSelectedProduct(null)}
                                onSelect={(p: any) => {
                                    setSelectedProduct(p);
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                            />
                        )}
                    </section>
                ) : (
                    <section className={styles.tShirtViewWrapper}>
                        <div className={styles.tShirtContent}>
                            <div className={styles.shopFilterSection} ref={filterSectionRef}>
                                <div className={styles.shopUnifiedFilterRow}>
                                    {/* Search bar — left */}
                                    <div className={styles.shopSearchContainer}>
                                        <div className={styles.shopSearchBox}>
                                            <svg className={styles.searchIcon} width="18" height="18" viewBox="0 0 24 24" fill="none">
                                                <circle cx="11" cy="11" r="8" stroke="#474D6A" strokeWidth="2" />
                                                <path d="M21 21l-4.35-4.35" stroke="#474D6A" strokeWidth="2" strokeLinecap="round" />
                                            </svg>
                                            <input
                                                type="text"
                                                placeholder="Search here"
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                            />
                                            {searchTerm && (
                                                <button
                                                    className={styles.clearSearchBtn}
                                                    onClick={() => setSearchTerm('')}
                                                    aria-label="Clear search"
                                                >
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                                                        <path d="M18 6L6 18M6 6L18 18" stroke="#474D6A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                </button>
                                            )}
                                        </div>
                                    </div>



                                    {/* Category pills — middle */}
                                    <div className={styles.categoryNavigationWrapper}>
                                        <div className={styles.categoryPillsBox}>
                                            {derivedCategories.map((cat) => (
                                                <button
                                                    key={cat}
                                                    className={`${styles.categoryPill} ${cat === activeCategory ? styles.pillActive : ''}`}
                                                    onClick={() => handleCategoryClick(cat)}
                                                >
                                                    {cat}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Filter icon — rigth */}
                                    <button
                                        className={`${styles.filterIconButton} ${(!activeCategory || activeCategory === 'All Products') ? styles.filterIconPlain : ''}`}
                                        aria-label="Filter"
                                    >
                                        <Image src="/shop/icon/filter.svg" alt="Filter" width={24} height={24} />
                                        {(activeCategory && activeCategory !== 'All Products') && (
                                            <div className={styles.filterBadge}>1</div>
                                        )}
                                    </button>
                                </div>

                                <p className={styles.showingText}>
                                    {searchTerm
                                        ? `Found ${uniqueDisplayProducts.length} items for "${searchTerm}"${(activeCategory && activeCategory !== 'All') ? ` in ${activeCategory}` : ''}`
                                        : (activeCategory === 'All' || !activeCategory)
                                            ? 'Showing all items'
                                            : `Showing all items in ${activeCategory}`
                                    }
                                </p>
                            </div>

                            {loading ? (
                                <div className={styles.loadingContainer}>
                                    <div className={styles.spinner} />
                                    <p>Loading products...</p>
                                </div>
                            ) : error ? (
                                <div className={styles.errorMessage}>
                                    <p>{error}</p>
                                    <button onClick={() => handleCategoryClick(activeCategory)} className={styles.retryBtn}>
                                        Retry
                                    </button>
                                </div>
                            ) : (!activeCategory) && !searchTerm.trim() ? (
                                <div id="landing-page-view" style={{ width: '100%' }}>
                                    <div style={{ marginBottom: '24px' }}></div>

                                    {bestSellerBooksList.length > 0 && (
                                        <div className={styles.productGroup}>
                                            <div className={styles.groupHeader}>
                                                <h2 className={styles.groupTitle}>Best Seller Books</h2>
                                                <button className={styles.viewAllBtn} onClick={() => handleCategoryClick('Books')}>
                                                    <span className={styles.viewAllText}>View all ›</span>
                                                </button>
                                            </div>
                                            <ProductCarousel
                                                products={bestSellerBooksList}
                                                selectedProductId={selectedProduct?.id}
                                                onSelect={(product: any) => setSelectedProduct(product)}
                                            />
                                        </div>
                                    )}
                                    {newReleasesList.length > 0 && (
                                        <div className={styles.productGroup}>
                                            <div className={styles.groupHeader}>
                                                <h2 className={styles.groupTitle}>New Release</h2>
                                                <button className={styles.viewAllBtn} onClick={() => handleCategoryClick('Bags')}>
                                                    <span className={styles.viewAllText}>View All ›</span>
                                                </button>
                                            </div>
                                            <ProductCarousel
                                                products={newReleasesList}
                                                selectedProductId={selectedProduct?.id}
                                                onSelect={(product: any) => setSelectedProduct(product)}
                                            />
                                        </div>
                                    )}

                                    <section className={styles.bestSellingBanner}>
                                        <div className={styles.bannerInner}>
                                            <div className={styles.bannerImageWrapper}>
                                                <div className={styles.rectBackground} />
                                                {/* Responsive images: values-of-life for desktop, heart for mobile */}
                                                <div className={styles.desktopOnly}>
                                                    <Image src="/shop/values-of-life.webp" alt="Best Selling Book" fill className={styles.bannerImageSide} />
                                                </div>
                                                <div className={styles.mobileOnly}>
                                                    <Image src="/shop/heart.webp" alt="Best Selling Book" fill className={styles.bannerImageSide} />
                                                </div>
                                            </div>

                                            <div className={styles.bannerContent}>
                                                <div className={styles.bannerTags}>
                                                    <h2 className={styles.bannerTagTitle}>
                                                        <span className={styles.desktopOnly}>Best Selling Book</span>
                                                        <span className={styles.mobileOnly}>Find You Favorite <span className={styles.authorHighlight}>Book Here!</span></span>
                                                    </h2>
                                                    <p className={`${styles.bannerAuthor} ${styles.desktopOnly}`}>by <span className={styles.authorHighlight}>The Yoga Institute</span></p>
                                                </div>

                                                <div className={styles.bannerSubject}>
                                                    <h3 className={`${styles.bannerBookTitle} ${styles.desktopOnly}`}>Yoga - Values of Life</h3>
                                                    <p className={styles.bannerDescription}>
                                                        <span className={styles.desktopOnly}>{truncate(`Lorem ipsum dolor sit amet consectetur. Aliquam enim nibh sed cursus ultrices at. Eu elementum nisi ut curabitur lacus sed. Cum vel arcu in nulla id vulputate fames mollis lacus. In quam tristique rutrum lectus ut egestas non sagittis oihdiferddyerhierhygyeyyyfeyyerkjdv`, 100)}</span>
                                                        <span className={styles.mobileOnly}>{truncate(`Explore thoughtfully curated books designed to support your learning and deepen your practice. Each title is carefully selected to guide, inspire, and enhance your understanding.`, 100)}</span>
                                                    </p>
                                                </div>

                                                <div className={styles.bannerStatsRowDesktop}>
                                                    <div className={styles.statGroup}>
                                                        <span className={styles.statNumber}>10K+</span>
                                                        <span className={styles.statLabel}>Book Listing</span>
                                                    </div>
                                                    <div className={styles.statDivider} />
                                                    <div className={styles.statGroup}>
                                                        <span className={styles.statNumber}>1K+</span>
                                                        <span className={styles.statLabel}>Register User</span>
                                                    </div>
                                                    <div className={styles.statDivider} />
                                                    <div className={styles.statGroup}>
                                                        <span className={styles.statNumber}>1200+</span>
                                                        <span className={styles.statLabel}>Publications</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </section>

                                    {popularProductsList.length > 0 && (
                                        <div className={styles.productGroup}>
                                            <div className={styles.groupHeader}>
                                                <h2 className={styles.groupTitle}>Popular Products</h2>
                                                <button className={styles.viewAllBtn} onClick={() => handleCategoryClick('All Products')}>
                                                    <span className={styles.viewAllText}>View all ›</span>
                                                </button>
                                            </div>
                                            <ProductCarousel
                                                products={popularProductsList}
                                                selectedProductId={selectedProduct?.id}
                                                onSelect={(product: any) => setSelectedProduct(product)}
                                            />
                                        </div>
                                    )}
                                    {instituteRecommendedList.length > 0 && (
                                        <div className={styles.productGroup}>
                                            <div className={styles.groupHeader}>
                                                <h2 className={styles.groupTitle}>Institute Recommended</h2>
                                                <button className={styles.viewAllBtn} onClick={() => handleCategoryClick('Books')}>
                                                    <span className={styles.viewAllText}>View all ›</span>
                                                </button>
                                            </div>
                                            <ProductCarousel
                                                products={instituteRecommendedList}
                                                selectedProductId={selectedProduct?.id}
                                                onSelect={(product: any) => setSelectedProduct(product)}
                                            />
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div style={{ width: '100%' }}>
                                    <div className={styles.categoryHeaderRow}>
                                        {(activeCategory !== '') && !searchTerm && (
                                            <button 
                                            className={styles.backToHomeBtn}
                                            onClick={() => handleCategoryClick(null)}
                                        >
                                            <span>‹</span> Back to Home
                                        </button>
                                        )}
                                        <h1 className={styles.tShirtMainHeading}>
                                            {searchTerm 
                                                ? `Search Results for "${searchTerm}"` 
                                                : (!activeCategory || activeCategory === 'All Products') 
                                                    ? 'All Products' 
                                                    : `All ${(activeCategory || '').endsWith('s') ? activeCategory : activeCategory + 's'}`}
                                        </h1>
                                    </div>
                                    {!hasItems ? (
                                        <div className={styles.noItemsMessage}>
                                            <p>No items found{searchTerm ? ` for "${searchTerm}"` : ''} in {activeCategory || 'this'} category.</p>
                                        </div>
                                    ) : (
                                        <CategoryProductGrid
                                            products={uniqueDisplayProducts}
                                            isTShirt={(activeCategory || '').toLowerCase().startsWith('t-shirt')}
                                            selectedProductId={selectedProduct?.id}
                                            onSelect={(product: any) => setSelectedProduct(product)}
                                            lastItemRef={lastProductRef}
                                        />
                                    )}
                                    {loadingMore && (
                                        <div className={styles.loadingMoreContainer}>
                                            <div className={styles.smallSpinner} />
                                            <span>Loading more...</span>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </section>
                )}
            </main>
            <Footer />
        </div>
    );
};


export default ShopPage;
