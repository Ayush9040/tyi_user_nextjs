"use client";
import React, { useState, useEffect, useRef, useCallback } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './styles.module.scss';
import Image from 'next/image';
import Link from 'next/link';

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
    },
    {
        id: 1,
        heading: 'Authentic Yoga Merchandise Crafted for Practitioners',
        description:
            'Wear your practice—comfortable, breathable yoga apparel designed by The Yoga Institute for every session, from sunrise flow to deep meditation.',
        image: '/shop/yellow-man.webp',
        imageAlt: 'Yoga Institute Apparel',
    },
];

const CATEGORIES = ['All', 'Books', 'T-Shirts', 'Track Pants', 'Bags', 'Mat Bags', 'Diaries', 'Folder'];

const bestSellerBooks = [
    {
        id: 0,
        title: 'Sattvik Kitchen - The Yoga Institute',
        desc: 'A beautifully curated guide to sattvic cooking—wholesome recipes rooted in yogic principles for a balanced, mindful lifestyle.',
        price: '₹ 50.00',
        image: '/shop/sattvik-kitchen.webp',
        featured: false,
        bestSelling: false,
        category: 'Books',
        type: 'book'
    },
    {
        id: 1,
        title: 'Better Humans - The Yoga Institute',
        desc: 'A transformative read on building character, cultivating habits, and living with purpose—inspired by 103 years of yogic wisdom.',
        price: '₹ 50.00',
        image: '/shop/better-humans.webp',
        featured: true,
        bestSelling: false,
        category: 'Books',
        type: 'book'
    },
    {
        id: 2,
        title: 'Yoga Cyclopedia Volume - The Yoga Institute',
        desc: 'An encyclopaedic reference covering all major asanas, pranayamas, and yogic practices—an essential companion for every practitioner.',
        price: '₹ 50.00',
        image: '/shop/yoga-cyclopedia-volume.webp',
        featured: false,
        bestSelling: false,
        category: 'Books',
        type: 'book'
    },
];

const newReleases = [
    {
        id: 0,
        title: 'Stylish, Functional, Affordable Tricota Bag',
        desc: 'A versatile jute carry bag perfect for shopping, yoga class, or everyday errands—eco-friendly and durable.',
        price: '₹ 50.00',
        image: '/shop/bag.webp',
        featured: false,
        bestSelling: false,
        category: 'Bags',
        type: 'book'
    },
    {
        id: 1,
        title: 'The Yoga Institute Cotton T-Shirt',
        desc: 'Breathable, soft cotton tee with The Yoga Institute emblem—ideal for practice, leisure, or gifting.',
        price: '₹ 50.00',
        image: '/shop/red-girl.webp',
        featured: false,
        bestSelling: true,
        category: 'T-Shirts',
        type: 'tshirt'
    },
    {
        id: 2,
        title: 'Values of Life - The Yoga Institute',
        desc: 'A graceful green ensemble for the mindful yogi—sustainable fabric, elegant design, and everyday comfort.',
        price: '₹ 50.00',
        image: '/shop/values-of-life.webp',
        featured: false,
        bestSelling: false,
        category: 'Books',
        type: 'book'
    },
];

const popularProducts = [
    {
        id: 0,
        title: 'Stylish, Functional, Affordable Tricota Bag',
        desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
        price: '₹ 50.00',
        image: '/shop/bag.webp',
        featured: false,
        bestSelling: false,
        category: 'Bags',
        type: 'book'
    },
    {
        id: 1,
        title: 'Sattvik Kitchen - The Yoga Institute',
        desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
        price: '₹ 50.00',
        image: '/shop/yoga-cyclopedia-volume.webp',
        featured: false,
        bestSelling: false,
        category: 'Books',
        type: 'book'
    },
    {
        id: 2,
        title: 'Stylish, Functional, Affordable Tricota Bag',
        desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
        price: '₹ 50.00',
        image: '/shop/red-girl.webp',
        featured: true,
        bestSelling: true,
        category: 'T-Shirts',
        type: 'tshirt'
    },
];

const instituteRecommended = [
    {
        id: 0,
        title: 'Sattvik Kitchen - The Yoga Institute',
        desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
        price: '₹ 50.00',
        image: '/shop/sattvik-kitchen.webp',
        featured: false,
        bestSelling: false,
        category: 'Books',
        type: 'book'
    },
    {
        id: 1,
        title: 'Classic Yoga T-Shirt',
        desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
        price: '₹ 50.00',
        image: '/shop/green-girl.webp',
        featured: false,
        bestSelling: false,
        category: 'T-Shirts',
        type: 'tshirt'
    },
    {
        id: 2,
        title: 'Stylish Tricota Bag',
        desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
        price: '₹ 50.00',
        image: '/shop/tranquility.webp',
        featured: false,
        bestSelling: false,
        category: 'Bags',
        type: 'bag'
    },
];

const tShirtProducts = [
    { id: 10, title: 'Stylish, Functional, Affordable Tricota Bag', desc: 'A versatile jute carry bag perfect for shopping, yoga class, or everyday errands—eco-friendly and durable.', price: '₹ 50.00', image: '/shop/tshirt/red-girl.webp', special: false, category: 'T-Shirts', type: 'tshirt' },
    { id: 11, title: 'Stylish, Functional, Affordable Tricota Bag', desc: 'A versatile jute carry bag perfect for shopping, yoga class, or everyday errands—eco-friendly and durable.', price: '₹ 50.00', image: '/shop/tshirt/yellow-shirt.webp', special: true, category: 'T-Shirts', type: 'tshirt' },
    { id: 12, title: 'Sattvik Kitchen - The Yoga Institute', desc: 'A beautifully curated guide to sattvic cooking—wholesome recipes rooted in yogic principles for a balanced, mindful lifestyle.', price: '₹ 50.00', image: '/shop/tshirt/darkgrey-shirt.webp', special: false, category: 'T-Shirts', type: 'tshirt' },
    { id: 13, title: 'Stylish, Functional, Affordable Tricota Bag', desc: 'A versatile jute carry bag perfect for shopping, yoga class, or everyday errands—eco-friendly and durable.', price: '₹ 50.00', image: '/shop/tshirt/green-shirt.webp', special: false, category: 'T-Shirts', type: 'tshirt' },
    { id: 14, title: 'Sattvik Kitchen - The Yoga Institute', desc: 'A beautifully curated guide to sattvic cooking—wholesome recipes rooted in yogic principles for a balanced, mindful lifestyle.', price: '₹ 50.00', image: '/shop/tshirt/grey-shirt.webp', special: false, category: 'T-Shirts', type: 'tshirt' },
    { id: 15, title: 'Sattvik Kitchen - The Yoga Institute', desc: 'A beautifully curated guide to sattvic cooking—wholesome recipes rooted in yogic principles for a balanced, mindful lifestyle.', price: '₹ 50.00', image: '/shop/tshirt/white-shirt.webp', special: false, category: 'T-Shirts', type: 'tshirt' },
    { id: 16, title: 'Stylish, Functional, Affordable Tricota Bag', desc: 'A versatile jute carry bag perfect for shopping, yoga class, or everyday errands—eco-friendly and durable.', price: '₹ 50.00', image: '/shop/tshirt/maroon-shirt.webp', special: false, category: 'T-Shirts', type: 'tshirt' },
    { id: 17, title: 'Sattvik Kitchen - The Yoga Institute', desc: 'A beautifully curated guide to sattvic cooking—wholesome recipes rooted in yogic principles for a balanced, mindful lifestyle.', price: '₹ 50.00', image: '/shop/tshirt/darkred-shirt.webp', special: false, category: 'T-Shirts', type: 'tshirt' },
    { id: 18, title: 'Sattvik Kitchen - The Yoga Institute', desc: 'A beautifully curated guide to sattvic cooking—wholesome recipes rooted in yogic principles for a balanced, mindful lifestyle.', price: '₹ 50.00', image: '/shop/tshirt/red-shirt-full.webp', special: false, category: 'T-Shirts', type: 'tshirt' },
    { id: 19, title: 'Sattvik Kitchen - The Yoga Institute', desc: 'A beautifully curated guide to sattvic cooking—wholesome recipes rooted in yogic principles for a balanced, mindful lifestyle.', price: '₹ 50.00', image: '/shop/tshirt/grey-shirt.webp', special: false, category: 'T-Shirts', type: 'tshirt' },
    { id: 20, title: 'Stylish, Functional, Affordable Tricota Bag', desc: 'A versatile jute carry bag perfect for shopping, yoga class, or everyday errands—eco-friendly and durable.', price: '₹ 50.00', image: '/shop/tshirt/green-shirt.webp', special: false, category: 'T-Shirts', type: 'tshirt' },
    { id: 21, title: 'Stylish, Functional, Affordable Tricota Bag', desc: 'A versatile jute carry bag perfect for shopping, yoga class, or everyday errands—eco-friendly and durable.', price: '₹ 50.00', image: '/shop/tshirt/red-girl.webp', special: false, category: 'T-Shirts', type: 'tshirt' },
];

const trackPantsProducts = [
    { id: 20, title: 'Yoga Track Pants - Black', desc: 'Stretchable fabric for maximum comfort.', price: '₹ 250.00', image: '/shop/red-girl.webp', category: 'Track Pants', type: 'trackpants' },
    { id: 21, title: 'Yoga Track Pants - Grey', desc: 'Grey mélange breathable fabric.', price: '₹ 250.00', image: '/shop/green-girl.webp', category: 'Track Pants', type: 'trackpants' },
];

const matBagsProducts = [
    { id: 30, title: 'Canvas Mat Bag', desc: 'Durable canvas with adjustable strap.', price: '₹ 120.00', image: '/shop/bag.webp', category: 'Mat Bags', type: 'bag' },
];

const diariesProducts = [
    { id: 40, title: 'Yoga Journal 2024', desc: 'Daily practice planner for yogis.', price: '₹ 80.00', image: '/shop/better-humans.webp', category: 'Diaries', type: 'diary' },
];

const folderProducts = [
    { id: 50, title: 'Certificate Folder', desc: 'Store your diploma and certificates.', price: '₹ 40.00', image: '/shop/sattvik-kitchen.webp', category: 'Folder', type: 'folder' },
];

const AUTO_SCROLL_INTERVAL = 4000;

/* ============================================================
   PRODUCT CAROUSEL COMPONENT (mobile dots)
   ============================================================ */
const ProductCarousel = ({ products, onSelect }: { products: any[]; onSelect: (p: any) => void }) => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [activeIdx, setActiveIdx] = useState(0);

    const handleScroll = useCallback(() => {
        const el = scrollRef.current;
        if (!el) return;

        const firstCard = el.firstElementChild as HTMLElement;
        if (!firstCard) return;

        // card width + gap on mobile is ~ 343 + 16 or calc(100vw - 32px) + 16
        const cardWidth = firstCard.offsetWidth + 16;
        const idx = Math.round(el.scrollLeft / cardWidth);
        const newIdx = Math.max(0, Math.min(idx, products.length - 1));
        if (newIdx !== activeIdx) setActiveIdx(newIdx);
    }, [products.length, activeIdx]);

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
        el.scrollTo({ left: idx * cardWidth, behavior: 'smooth' });
        setActiveIdx(idx);
    };

    return (
        <div className={styles.carouselWrapper}>
            <div className={styles.productGrid} ref={scrollRef}>
                {products.map((p) => (
                    <ProductCard
                        key={`${p.id}-${p.title}`}
                        {...p}
                        onSelect={onSelect}
                    />
                ))}
            </div>
            {/* Dots — only visible on mobile via CSS, and only if multiple products */}
            {products.length > 1 && (
                <div className={styles.carouselDots}>
                    {products.map((_, idx) => (
                        <button
                            key={idx}
                            className={`${styles.carouselDot} ${activeIdx === idx ? styles.carouselDotActive : styles.carouselDotInactive}`}
                            onClick={() => goTo(idx)}
                            aria-label={`Go to product ${idx + 1}`}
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
const CategoryProductGrid = ({ products, isTShirt, onSelect }: { products: any[]; isTShirt: boolean; onSelect: (p: any) => void }) => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [activeIdx, setActiveIdx] = useState(0);

    const handleScroll = useCallback(() => {
        const el = scrollRef.current;
        if (!el) return;
        const firstCard = el.firstElementChild as HTMLElement;
        if (!firstCard) return;
        const cardWidth = firstCard.offsetWidth + 16; // card width + gap
        const idx = Math.round(el.scrollLeft / cardWidth);
        const newIdx = Math.max(0, Math.min(idx, products.length - 1));
        if (newIdx !== activeIdx) setActiveIdx(newIdx);
    }, [products.length, activeIdx]);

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
        el.scrollTo({ left: idx * cardWidth, behavior: 'smooth' });
        setActiveIdx(idx);
    };

    return (
        <div className={styles.carouselWrapper}>
            <div className={isTShirt ? styles.tShirtGrid : styles.productGrid} ref={scrollRef}>
                {products.map((p) => (
                    isTShirt ? (
                        <TShirtCard
                            key={p.id}
                            {...p}
                            onSelect={onSelect}
                        />
                    ) : (
                        <ProductCard
                            key={`${p.id}-${p.title}`}
                            {...p}
                            onSelect={onSelect}
                        />
                    )
                ))}
            </div>
            {/* Pagination dots — only visible on mobile, and only if multiple products */}
            {products.length > 1 && (
                <div className={styles.carouselDots}>
                    {products.map((_, idx) => (
                        <button
                            key={idx}
                            className={`${styles.carouselDot} ${activeIdx === idx ? styles.carouselDotActive : styles.carouselDotInactive}`}
                            onClick={() => goTo(idx)}
                            aria-label={`Go to product ${idx + 1}`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

/* ============================================================
   PRODUCT CARD COMPONENT
   ============================================================ */
interface ProductCardProps {
    id: number;
    title: string;
    desc: string;
    price: string;
    image: string;
    featured?: boolean;
    bestSelling?: boolean;
    category?: string;
    type?: string;
    onSelect?: (product: any) => void;
}

const ProductCard = ({ id, title, desc, price, image, featured, bestSelling, type, category, onSelect }: ProductCardProps) => (
    <div
        className={`${styles.productCard} ${featured ? styles.productCardFeatured : ''}`}
        onClick={() => onSelect && onSelect({ id, title, desc, price, image, featured, bestSelling, type, category })}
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
            {bestSelling && (
                <div className={styles.bestSellingBadge}>
                    <span className={styles.badgeFireIcon}>🔥</span>
                    <span className={styles.badgeText}>Best Selling</span>
                </div>
            )}
            <div className={styles.ratingBadge}>
                <span className={styles.tagStarSmall}>★</span>
                <span className={styles.ratingValueText}>4.3</span>
            </div>
        </div>

        <div className={styles.productInfo}>
            <div className={styles.productMeta}>
                <h3 className={styles.productTitle}>{title}</h3>
                <p className={styles.productDesc}>{desc}</p>
            </div>

            <div className={styles.productPriceRow}>
                <span className={styles.productPrice}>{price}</span>
            </div>

            <div className={styles.productActions}>
                {/* Add Cart */}
                <button className={`${styles.cardBtnCart} ${featured ? styles.cardBtnCartFeatured : ''}`}>
                    <span className={styles.cardCartIcon}>
                        <Image
                            src={featured ? '/shop/icon/blackcart.svg' : '/shop/icon/greycart.svg'}
                            alt=""
                            width={18}
                            height={18}
                        />
                    </span>
                    <span className={`${styles.cardCartText} ${featured ? styles.cardCartTextFeatured : ''}`}>
                        Add Cart
                    </span>
                </button>

                {/* Buy Now */}
                <button className={`${styles.cardBtnBuy} ${featured ? styles.cardBtnBuyFeatured : ''}`}>
                    <span className={`${styles.cardBuyText} ${featured ? styles.cardBuyTextFeatured : ''}`}>
                        Buy Now
                    </span>
                </button>
            </div>
        </div>
    </div>
);

/* ============================================================
   T-SHIRT CARD COMPONENT
   ============================================================ */
const TShirtCard = ({ id, title, desc, price, image, special, onSelect }: any) => (
    <div
        className={`${styles.tShirtCard} ${special ? styles.cardSpecial : ''}`}
        onClick={() => onSelect && onSelect({ id, title, desc, price, image, special, type: 'tshirt' })}
        style={{ cursor: 'pointer' }}
    >
        <div className={styles.cardImageWrapper}>
            <Image
                src={image}
                alt={title}
                width={326}
                height={297}
                className={styles.cardImage}
            />
            <div className={styles.ratingBadge}>
                <span className={styles.tagStarSmall}>★</span>
                <span className={styles.ratingValueText}>4.3</span>
            </div>
        </div>
        <div className={styles.cardInfo}>
            <div className={styles.cardTextContent}>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardDesc}>{desc}</p>
            </div>
            <span className={styles.cardPrice}>{price}</span>
            <div className={styles.cardActions}>
                <button
                    className={`${styles.cardBtn} ${styles.btnCart}`}
                    onClick={(e) => { e.stopPropagation(); /* Add to cart logic */ }}
                >
                    <Image src={special ? "/shop/icon/blackcart.svg" : "/shop/icon/greycart.svg"} alt="" width={18} height={18} />
                    <span>Add Cart</span>
                </button>
                <button
                    className={`${styles.cardBtn} ${styles.btnBuy}`}
                    onClick={(e) => { e.stopPropagation(); /* Buy now logic */ }}
                >
                    <span>Buy Now</span>
                </button>
            </div>
        </div>
    </div>
);

/* ============================================================
   T-SHIRT DETAILED VIEW
   ============================================================ */
const TShirtDetailedView = ({ product, onBack, onSelect }: any) => {
    const [images, setImages] = useState([
        '/shop/tshirt/detailedcart/yellowtshirt.webp',
        '/shop/tshirt/detailedcart/yellow-shirt.webp',
        '/shop/tshirt/detailedcart/yellowfront.webp',
        '/shop/tshirt/detailedcart/yellowback.webp',

    ]);
    const [selectedSize, setSelectedSize] = useState('S');
    const [selectedColor, setSelectedColor] = useState(1);
    const [quantity, setQuantity] = useState(1);
    const [showSizeChart, setShowSizeChart] = useState(false);
    const [relatedActiveIdx, setRelatedActiveIdx] = useState(0);
    const relatedScrollRef = useRef<HTMLDivElement>(null);

    const relatedProducts = [
        { id: 101, title: 'Stylish, Functional, Affordable Tricota Bag', desc: 'A serene rooftop space connecting practice with nature, light, and stillness.', price: '₹ 99.00', image: '/shop/bag.webp', special: false, category: 'T-Shirts', type: 'tshirt' },
        { id: 102, title: 'Stylish, Functional, Affordable Tricota Bag', desc: 'A serene rooftop space connecting practice with nature, light, and stillness.', price: '₹ 50.00', image: '/shop/red-girl.webp', special: true, category: 'T-Shirts', type: 'tshirt' },
        { id: 103, title: 'Stylish, Functional, Affordable Tricota Bag', desc: 'A serene rooftop space connecting practice with nature, light, and stillness.', price: '₹ 50.00', image: '/shop/green-girl.webp', special: false, category: 'T-Shirts', type: 'tshirt' },
        { id: 104, title: 'Stylish, Functional, Affordable Tricota Bag', desc: 'A serene rooftop space connecting practice with nature, light, and stillness.', price: '₹ 50.00', image: '/shop/bag.webp', special: false, category: 'T-Shirts', type: 'tshirt' },
    ];

    const handleRelatedScroll = useCallback(() => {
        const el = relatedScrollRef.current;
        if (!el) return;
        const firstCard = el.firstElementChild as HTMLElement;
        if (!firstCard) return;
        const cardWidth = firstCard.offsetWidth + 12; // card width + margin/gap on mobile
        const idx = Math.round(el.scrollLeft / cardWidth);
        const newIdx = Math.max(0, Math.min(idx, relatedProducts.length - 1));
        setRelatedActiveIdx(newIdx);
    }, [relatedProducts.length]);

    const handleSwapImage = (index: number) => {
        if (index === 0) return;
        const newImages = [...images];
        const temp = newImages[0];
        newImages[0] = newImages[index];
        newImages[index] = temp;
        setImages(newImages);
    };

    const selectedImage = images[0];

    const colorVariants = [
        { id: 1, color: 'Yellow', img: '/shop/tshirt/detailedcart/yellow.webp' },
        { id: 2, color: 'Green', img: '/shop/tshirt/detailedcart/green.webp' },
        { id: 3, color: 'Red', img: '/shop/tshirt/detailedcart/red.webp' },
        { id: 4, color: 'Blue', img: '/shop/tshirt/detailedcart/blue.webp' },
        { id: 5, color: 'Purple', img: '/shop/tshirt/detailedcart/purple.webp' },
    ];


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
                                <Image src={thumb} alt="" width={170} height={196} className={styles.mainTShirtImg} style={{ objectFit: 'contain' }} />
                            </div>
                        ))}
                    </div>
                    <div className={styles.tShirtMainView}>
                        <Image src={selectedImage} alt={product.title} width={500} height={622} className={styles.mainTShirtImg} priority style={{ objectFit: 'contain' }} />
                    </div>
                </div>

                <div className={styles.tShirtDetailsCol}>
                    <div className={styles.tShirtHeaderRow}>
                        <div className={styles.tShirtMainInfo}>
                            <div className={styles.titleRatingRow}>
                                <h1 className={styles.tShirtName}>{product.title || "Round-Neck Comfort Fit T-Shirt"}</h1>
                                <div className={styles.tShirtRatingRow}>
                                    <div className={styles.ratingBox}>
                                        <div className={styles.starIcon} />
                                        <span className={styles.ratingValue}>4.3</span>
                                    </div>
                                    <div className={styles.stockDivider} />
                                    <span className={styles.inStockText}>In Stock</span>
                                </div>
                            </div>
                            <span className={styles.tShirtPriceLarge}>{product.price || "₹50.00"}</span>
                        </div>
                    </div>

                    <p className={styles.tShirtLongDesc}>
                        A soft, breathable t-shirt designed for all-day comfort. Featuring a classic round neck and relaxed fit, it’s perfect for effortless everyday style. A soft, breathable t-shirt designed for all-day comfort. Featuring a classic round neck and relaxed fit, it’s perfect for effortless everyday style.A soft, breathable t-shirt designed for all-day comfort. Featuring a classic round neck and relaxed fit, it’s perfect for effortless everyday style.
                    </p>

                    <div className={styles.detailsDivider} />

                    <div className={styles.selectorGroup}>
                        <div className={styles.selectorLabelRow}>
                            <span className={styles.selectorTitle}>Size</span>
                            <span className={styles.sizeGuideLink} onClick={() => setShowSizeChart(true)}>Size Guide ›</span>
                        </div>
                        <div className={styles.sizeOptions}>
                            {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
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
                            {colorVariants.map((variant) => (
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

                    <div className={styles.quantityActionsRow}>
                        <div className={styles.quantityPicker}>
                            <button className={`${styles.qtyBtn} ${styles.minus}`} onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
                            <div className={styles.qtyValue}>{quantity}</div>
                            <button className={`${styles.qtyBtn} ${styles.plus}`} onClick={() => setQuantity(q => q + 1)}>+</button>
                        </div>
                        <div className={styles.tShirtActionBtns}>
                            <button className={`${styles.btnTShirtAction} ${styles.btnTShirtAdd}`}>
                                <Image src="/shop/icon/blackcart.svg" alt="" width={18} height={18} />
                                Add
                            </button>
                            <button className={`${styles.btnTShirtAction} ${styles.btnTShirtBuy}`}>
                                Buy Now
                            </button>
                        </div>
                    </div>

                </div>
            </section>

            {/* Related Items Section (Figma Spec) */}
            <div className={styles.relatedItemsSection}>
                <div className={styles.sectionHeadingRow}>
                    <div className={styles.orangeIndicator} />
                    <h2 className={styles.relatedHeading}>Related Item</h2>
                </div>

                <div className={styles.relatedScrollWrapper} ref={relatedScrollRef} onScroll={handleRelatedScroll}>
                    <div className={styles.relatedGrid}>
                        {relatedProducts.map((rp) => (
                            <div key={rp.id} className={styles.relatedCard} onClick={() => onSelect(rp)}>
                                <div className={styles.relatedImgArea}>
                                    <Image src={rp.image} alt={rp.title} width={326} height={297} className={styles.relatedProductImg} />
                                    {rp.special && (
                                        <div className={styles.bestSellingBadge}>
                                            <span className={styles.badgeFireIcon}>🔥</span>
                                            <span className={styles.badgeText}>Best Selling</span>
                                        </div>
                                    )}
                                    <div className={styles.tagRating}>
                                        <div className={styles.tagStar}>★</div>
                                        <span className={styles.tagRatingVal}>4.3</span>
                                    </div>
                                </div>
                                <div className={styles.relatedInfo}>
                                    <h3 className={styles.relatedTitle}>{rp.title}</h3>
                                    <p className={styles.relatedSubtitle}>{rp.desc}</p>
                                    <div className={styles.relatedPriceGroup}>
                                        <span className={styles.relatedPrice}>{rp.price}</span>
                                        <div className={styles.relatedBtnRow}>
                                            <div className={`${styles.btnRelated} ${styles.btnRelatedAdd}`}>
                                                <Image src="/shop/icon/blackcart.svg" alt="" width={18} height={18} />
                                                <span>Add Cart</span>
                                            </div>
                                            <div className={`${styles.btnRelated} ${styles.btnRelatedBuy}`}>
                                                <span>Buy Now</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Mobile-only Pagination Dots */}
                <div className={styles.relatedPagination}>
                    {relatedProducts.length > 1 && relatedProducts.map((_, idx) => (
                        <div
                            key={idx}
                            className={`${styles.relatedDot} ${relatedActiveIdx === idx ? styles.relatedDotActive : styles.relatedDotInactive}`}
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
const GenericProductDetailedView = ({ product, onBack, onSelect }: any) => {
    const [mainImage, setMainImage] = useState(product.image);
    const [quantity, setQuantity] = useState(1);
    const [relatedActiveIdx, setRelatedActiveIdx] = useState(0);
    const relatedScrollRef = useRef<HTMLDivElement>(null);

    const relatedProducts = [
        { id: 201, title: 'Yoga Cyclopedia Volume', desc: 'An encyclopaedic reference covering all major asanas.', price: '₹ 50.00', image: '/shop/yoga-cyclopedia-volume.webp', special: false, category: 'Books', type: 'book' },
        { id: 202, title: 'Sattvik Kitchen', desc: 'Wholesome recipes rooted in yogic principles.', price: '₹ 50.00', image: '/shop/sattvik-kitchen.webp', special: true, category: 'Books', type: 'book' },
        { id: 203, title: 'Values of Life', desc: 'Deepen your understanding with literature.', price: '₹ 50.00', image: '/shop/values-of-life.webp', special: false, category: 'Books', type: 'book' },
        { id: 204, title: 'Stylish Tricota Bag', desc: 'Functional & Eco-Friendly carry bag.', price: '₹ 50.00', image: '/shop/bag.webp', special: false, category: 'Bags', type: 'bag' },
    ];

    const handleRelatedScroll = useCallback(() => {
        const el = relatedScrollRef.current;
        if (!el) return;
        const firstCard = el.firstElementChild as HTMLElement;
        if (!firstCard) return;
        const cardWidth = firstCard.offsetWidth + 12;
        const idx = Math.round(el.scrollLeft / cardWidth);
        const newIdx = Math.max(0, Math.min(idx, relatedProducts.length - 1));
        setRelatedActiveIdx(newIdx);
    }, [relatedProducts.length]);

    const thumbnails = [
        product.image,
        product.image,
        product.image,
    ];

    const bookDetails = [
        { label: 'Reading age', value: 'age: 15 years and above', icon: '/assets/header/alumni-icon.svg' },
        { label: 'Print Length', value: '300 pages reading content.', icon: '/assets/header/subscribe-icon.svg' },
        { label: 'Language', value: 'English', icon: '/assets/header/volunteer-icon.svg' },
        { label: 'Dimensions', value: '13.4 x 2.2 x 18.4 cm', icon: '/assets/header/corporate-icon.svg' },
        { label: 'Publisher', value: 'The Yoga Institute', icon: '/assets/header/donate-icon.svg' },
    ];


    const isBook = product.type === 'book';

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
                                <Image src={thumb} alt="" width={170} height={196} style={{ objectFit: 'contain' }} />
                            </div>
                        ))}
                    </div>
                    <div className={styles.bookMainView}>
                        <Image src={mainImage} alt={product.title} width={500} height={622} priority style={{ objectFit: 'contain' }} />
                    </div>
                </div>

                <div className={styles.bookDetailsCol}>
                    <div className={styles.tShirtHeaderRow}>
                        <div className={styles.tShirtMainInfo}>
                            <div className={styles.titleRatingRow}>
                                <h1 className={styles.tShirtName}>{product.title}</h1>
                                <div className={styles.tShirtRatingRow}>
                                    <div className={styles.ratingBox}>
                                        <div className={styles.starIcon} />
                                        <span className={styles.ratingValue}>4.3</span>
                                    </div>
                                    <div className={styles.stockDivider} />
                                    <span className={styles.inStockText}>In Stock</span>
                                </div>
                            </div>
                            <span className={styles.tShirtPriceLarge}>{product.price}</span>
                        </div>
                    </div>

                    <p className={styles.bookLongDesc}>
                        {product.desc || `This product from The Yoga Institute is designed with the highest quality standards to support your practice and lifestyle.`}
                    </p>

                    <div className={styles.bookUnderline} />

                    {isBook && (
                        <div className={styles.productDetailsGrid}>
                            <h2 className={styles.productDetailsTitle}>Product Details</h2>
                            <div className={styles.detailsGrid}>
                                {bookDetails.map((detail, idx) => (
                                    <div key={idx} className={styles.detailCard}>
                                        <div className={styles.detailCardInner}>
                                            <span className={styles.detailLabel}>{detail.label}</span>
                                            <div className={styles.detailContent}>
                                                <div className={styles.detailIcon}>
                                                    <Image src={detail.icon} alt="" width={24} height={24} style={{ filter: 'invert(48%) sepia(87%) saturate(1915%) hue-rotate(338deg) brightness(101%) contrast(101%)' }} />
                                                </div>
                                                <span className={styles.detailValue}>{detail.value}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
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
                            <button className={`${styles.qtyBtn} ${styles.plus}`} onClick={() => setQuantity(q => q + 1)}>+</button>
                        </div>
                    </div>

                    <div className={styles.bookFinalActions}>
                        <button className={`${styles.btnBookAction} ${styles.btnBookAdd}`}>
                            <Image src="/shop/icon/blackcart.svg" alt="" width={18} height={18} />
                            Add Cart
                        </button>
                        <button className={`${styles.btnBookAction} ${styles.btnBookBuy}`}>
                            Buy Now
                        </button>
                    </div>
                </div>
            </section>

            {/* Related Items Section for Books */}
            <div className={styles.relatedItemsSection}>
                <div className={styles.sectionHeadingRow}>
                    <div className={styles.orangeIndicator} />
                    <h2 className={styles.relatedHeading}>Related Item</h2>
                </div>

                {/* Desktop Grid / Mobile Carousel Container */}
                <div className={styles.relatedScrollWrapper} ref={relatedScrollRef} onScroll={handleRelatedScroll}>
                    <div className={styles.relatedGrid}>
                        {relatedProducts.map((p) => (
                            <div key={p.id} className={styles.relatedCard} onClick={() => onSelect && onSelect(p)}>
                                <div className={styles.relatedImgArea}>
                                    <div className={styles.relatedCardBg} />
                                    <Image src={p.image} alt={p.title} width={326} height={297} className={styles.relatedProductImg} />
                                    {p.special && (
                                        <div className={styles.bestSellingBadge}>
                                            <span className={styles.badgeFireIcon}>🔥</span>
                                            <span className={styles.badgeText}>Best Selling</span>
                                        </div>
                                    )}
                                    <div className={styles.tagRating}>
                                        <div className={styles.tagStar}>★</div>
                                        <span className={styles.tagRatingVal}>4.3</span>
                                    </div>
                                </div>
                                <div className={styles.relatedInfo}>
                                    <div className={styles.relatedTextMain}>
                                        <h3 className={styles.relatedTitle}>{p.title}</h3>
                                        <p className={styles.relatedSubtitle}>{p.desc}</p>
                                    </div>
                                    <div className={styles.relatedPriceGroup}>
                                        <span className={styles.relatedPrice}>{p.price}</span>
                                        <div className={styles.relatedBtnRow}>
                                            <button className={`${styles.btnRelated} ${styles.btnRelatedAdd}`}>
                                                <Image src="/shop/icon/blackcart.svg" alt="" width={18} height={18} />
                                                <span>Add Cart</span>
                                            </button>
                                            <button className={`${styles.btnRelated} ${styles.btnRelatedBuy}`}>
                                                <span>Buy Now</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Mobile-only Pagination Dots */}
                <div className={styles.relatedPagination}>
                    {relatedProducts.length > 1 && relatedProducts.map((_, idx) => (
                        <div
                            key={idx}
                            className={`${styles.relatedDot} ${relatedActiveIdx === idx ? styles.relatedDotActive : styles.relatedDotInactive}`}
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
    const [activeSlide, setActiveSlide] = useState(0);
    const [activeCategory, setActiveCategory] = useState('All');
    const [selectedProduct, setSelectedProduct] = useState<any>(null);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    // Dynamic slides based on category
    const getHeroSlides = () => {
        switch (activeCategory) {
            case 'T-Shirts':
                return [
                    {
                        id: 100,
                        heading: 'Curated Yogic Texts for Study, Practice, and Teaching',
                        description: 'Explore authentic yoga books covering asana, pranayama, philosophy, and lifestyle—handpicked to support learning from beginner to teacher level.',
                        image: '/shop/yellow-man.webp',
                        imageAlt: 'Yoga Apparel'
                    },
                    {
                        id: 101,
                        heading: 'Authentic Yoga Merchandise Crafted for Practitioners',
                        description: 'Wear your practice—comfortable, breathable yoga apparel designed by The Yoga Institute.',
                        image: '/shop/red-girl.webp',
                        imageAlt: 'Yoga Apparel'
                    }
                ];
            case 'Books':
                return [
                    {
                        id: 200,
                        heading: 'Curated Yogic Texts for Study, Practice, and Teaching',
                        description: 'Explore authentic yoga books covering asana, pranayama, philosophy, and lifestyle.',
                        image: '/shop/patanjali-yoga-sutra.webp',
                        imageAlt: 'Yoga Books'
                    },
                    {
                        id: 201,
                        heading: 'Timeless Wisdom for Modern Living',
                        description: 'Deepen your understanding with literature handpicked by The Yoga Institute.',
                        image: '/shop/sattvik-kitchen.webp',
                        imageAlt: 'Yoga Books'
                    }
                ];
            case 'Bags':
                return [
                    {
                        id: 300,
                        heading: 'Functional & Eco-Friendly Bags',
                        description: 'Versatile carry bags perfect for yoga class, shopping, or everyday errands.',
                        image: '/shop/bag.webp',
                        imageAlt: 'Yoga Bags'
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

    const allDefaultProducts = [
        ...bestSellerBooks,
        ...newReleases,
        ...popularProducts,
        ...instituteRecommended,
        ...trackPantsProducts,
        ...matBagsProducts,
        ...diariesProducts,
        ...folderProducts
    ];

    // For specific categories, we might use different data sources if needed
    const getFilteredProducts = () => {
        if (activeCategory === 'T-Shirts') return tShirtProducts;
        return allDefaultProducts.filter(p => p.category === activeCategory);
    };

    const displayProducts = getFilteredProducts();
    const uniqueDisplayProducts = Array.from(new Map(displayProducts.map(item => [item.id + item.title, item])).values());
    const hasItems = uniqueDisplayProducts.length > 0 || activeCategory === 'All';

    return (
        <div className={styles.pageWrapper}>
            <Header />
            <main>
                {/* ── UNIFIED HERO SECTION ── */}
                {!selectedProduct && (
                    <section className={activeCategory === 'All' ? styles.heroSection : styles.tShirtHeroSection}>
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
                                            {current.description}
                                        </p>
                                    </div>
                                    <div className={styles.heroActions}>
                                        <button className={activeCategory === 'All' ? styles.btnOutline : styles.btnOutlineTShirt}>
                                            <span className={styles.btnIconWrapper}>
                                                <Image src="/shop/icon/orangecart.svg" alt="" width={20} height={20} />
                                            </span>
                                            <span className={styles.btnText}>Add Cart</span>
                                        </button>
                                        <button className={activeCategory === 'All' ? styles.btnFilled : styles.btnFilledTShirt}>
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
                                onBack={() => setSelectedProduct(null)}
                                onSelect={(p: any) => {
                                    setSelectedProduct(p);
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                            />
                        ) : (
                            <GenericProductDetailedView
                                product={selectedProduct}
                                onBack={() => setSelectedProduct(null)}
                                onSelect={(p: any) => setSelectedProduct(p)}
                            />
                        )}
                    </section>
                ) : (
                    <section className={styles.tShirtViewWrapper}>
                        <div className={styles.tShirtContent}>
                            <div className={styles.categoryPillsRow}>
                                <div className={styles.tShirtPillScroll}>
                                    <div className={styles.tShirtPills}>
                                        {CATEGORIES.map((cat) => (
                                            <button
                                                key={cat}
                                                className={`${styles.tShirtPill} ${activeCategory === cat ? styles.pillActive : ''}`}
                                                onClick={() => {
                                                    setActiveCategory(cat);
                                                }}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className={styles.shopSearchFilterRow}>
                                <div className={styles.shopSearchBox}>
                                    <Image src="/shop/icon/search.svg" alt="" width={20} height={20} />
                                    <input type="text" placeholder="Search" />
                                </div>
                                <button className={styles.shopFilterBtn}>
                                    <Image src="/shop/icon/filter.svg" alt="" width={20} height={20} />
                                </button>
                                <Link href="/shop/cart" className={styles.cartIconBox}>
                                    <Image src="/shop/icon/orangecart.svg" alt="" width={24} height={24} />
                                    <div className={styles.cartBadge}>1</div>
                                </Link>
                            </div>

                            {activeCategory === 'All' ? (
                                <div id="landing-page-view" style={{ width: '100%' }}>
                                    <p className={styles.showingText} style={{ marginBottom: '24px' }}>Showing all items</p>

                                    {bestSellerBooks.length > 0 && (
                                        <div className={styles.productGroup}>
                                            <h2 className={styles.groupTitle}>Best Seller Books</h2>
                                            <ProductCarousel
                                                products={bestSellerBooks}
                                                onSelect={(product: any) => setSelectedProduct(product)}
                                            />
                                        </div>
                                    )}
                                    {newReleases.length > 0 && (
                                        <div className={styles.productGroup}>
                                            <h2 className={styles.groupTitle}>New Releases</h2>
                                            <ProductCarousel
                                                products={newReleases}
                                                onSelect={(product: any) => setSelectedProduct(product)}
                                            />
                                        </div>
                                    )}

                                    <section className={styles.bestSellingBanner} style={{ margin: '40px 0' }}>
                                        <div className={styles.bannerInner}>
                                            <div className={styles.bannerImageWrapper}>
                                                <Image src="/shop/values-of-life.webp" alt="Best Selling Book" fill className={`${styles.bannerImage} ${styles.desktopOnly}`} />
                                                <Image src="/shop/heart.webp" alt="Best Selling Book" fill className={`${styles.bannerImage} ${styles.mobileOnly}`} />
                                            </div>
                                            <div className={styles.bannerContent}>
                                                <div className={styles.bannerTags}>
                                                    <h2 className={styles.bannerTagTitle}>
                                                        <span className={styles.desktopOnly}>Best Selling Book</span>
                                                        <span className={styles.mobileOnly}>Find You Favorite <span className={styles.authorHighlight}>Book Here!</span></span>
                                                    </h2>
                                                    <p className={styles.bannerAuthor}>By <span className={styles.authorHighlight}>The Yoga Institute</span></p>
                                                    <p className={styles.mobileDescription}>
                                                        Explore thoughtfully curated books designed to support your learning and deepen your practice. Each title is carefully selected to guide, inspire, and enhance your understanding.
                                                    </p>
                                                </div>

                                                <div className={styles.bannerStatsRow}>
                                                    <div className={styles.bannerStatItem}>
                                                        <span className={styles.bannerStatNumber}>10K+</span>
                                                        <span className={styles.bannerStatLabel}>Book Listing</span>
                                                    </div>
                                                    <div className={styles.bannerDivider} />
                                                    <div className={styles.bannerStatItem}>
                                                        <span className={styles.bannerStatNumber}>1K+</span>
                                                        <span className={styles.bannerStatLabel}>Register User</span>
                                                    </div>
                                                    <div className={styles.bannerDivider} />
                                                    <div className={styles.bannerStatItem}>
                                                        <span className={styles.bannerStatNumber}>1200+</span>
                                                        <span className={styles.bannerStatLabel}>Publications</span>
                                                    </div>
                                                </div>

                                                <div className={styles.bannerSubject}>
                                                    <h3 className={styles.bannerBookTitle}>Yoga - Values of Life</h3>
                                                    <p className={styles.bannerDescription}>Deepen your understanding of yoga with authentic literature handpicked by The Yoga Institute to support your spiritual journey.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </section>

                                    {popularProducts.length > 0 && (
                                        <div className={styles.productGroup}>
                                            <h2 className={styles.groupTitle}>Popular Products</h2>
                                            <ProductCarousel
                                                products={popularProducts}
                                                onSelect={(product: any) => setSelectedProduct(product)}
                                            />
                                        </div>
                                    )}
                                    {instituteRecommended.length > 0 && (
                                        <div className={styles.productGroup}>
                                            <h2 className={styles.groupTitle}>Institute Recommended</h2>
                                            <ProductCarousel
                                                products={instituteRecommended}
                                                onSelect={(product: any) => setSelectedProduct(product)}
                                            />
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div style={{ width: '100%' }}>
                                    <h1 className={styles.tShirtMainHeading}>All {activeCategory}</h1>
                                    {!hasItems ? (
                                        <div className={styles.noItemsMessage}>
                                            <p>No items found in {activeCategory} category.</p>
                                        </div>
                                    ) : (
                                        <CategoryProductGrid
                                            products={uniqueDisplayProducts}
                                            isTShirt={activeCategory === 'T-Shirts'}
                                            onSelect={(product: any) => setSelectedProduct(product)}
                                        />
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
