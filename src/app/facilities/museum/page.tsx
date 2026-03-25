"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './styles.module.scss';
import Image from 'next/image';

const gallerySlides = [
    {
        left: "/facilities/gallery1.webp",
        centerTop: "/facilities/gallery2.webp",
        centerBottom: "/facilities/gallery3.webp",
        right: "/facilities/gallery4.webp",
    },
    {
        left: "/facilities/gallery1.webp",
        centerTop: "/facilities/gallery2.webp",
        centerBottom: "/facilities/gallery3.webp",
        right: "/facilities/gallery4.webp",
    },
    {
        left: "/facilities/gallery1.webp",
        centerTop: "/facilities/gallery2.webp",
        centerBottom: "/facilities/gallery3.webp",
        right: "/facilities/gallery4.webp",
    },
];

const MuseumPage = () => {
    const router = useRouter();
    const [activeSlide, setActiveSlide] = useState(0);

    const handlePrev = () => {
        setActiveSlide((prev) => (prev === 0 ? gallerySlides.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setActiveSlide((prev) => (prev === gallerySlides.length - 1 ? 0 : prev + 1));
    };

    const currentSlide = gallerySlides[activeSlide];

    return (
        <div className={styles.pageWrapper}>
            <Header />

            <main>
                {/* Hero Section */}
                <section className={styles.heroSection}>
                    <div className={styles.heroBackground}>
                        <div className={styles.heroContentGroup}>
                            <div className={styles.heroTextFrame}>
                                <h1 className={styles.heroTitle}>Museum of Classical Yoga</h1>
                                <p className={styles.heroDescription}>
                                    The world&apos;s first yoga museum, Shri Yogendra Museum of Classical Yoga, defines classical yoga and its ancient and rich history. Inaugurated in 1987, by Shri Giani Zail Singh, President of India, it presents a historical and balanced view of Yoga, and takes you through a journey of it. The museum has an array of indoor and outdoor displays on the History of Yoga, sections on Raja Yoga (with special reference to Patanjali Yoga Sutra), Bhakti Yoga, Mantra Yoga, Tantra Yoga, Kriyas, ancient versus modern structure of Asanas (specially elaborated – through a long and patient study of the Asana structure of The Yoga Institute), Founder Shri Yogendra Ji&apos;s historic personal effects and useful yogic tools.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Back Navigation */}
                <div className={styles.backNav}>
                    <button className={styles.backButton} onClick={() => router.push('/facilities')}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M19 12H5" />
                            <path d="M12 19l-7-7 7-7" />
                        </svg>
                        Back to Facilities
                    </button>
                </div>

              
                {/* Virtual Tour Section */}
                <section className={styles.tourSection}>
                    <div className={styles.tourContainer}>
                        {/* Header */}
                        <div className={styles.tourHeader}>
                            <div className={styles.tourHeaderText}>
                                <h2 className={styles.tourTitle}>Virtual Tour</h2>
                                <p className={styles.tourSubtitle}>
                                    Experience the legacy of yoga and explore the Shri Yogendra Museum from anywhere through our immersive virtual tour.
                                </p>
                            </div>
                            <a href="#" className={styles.tourLink}>
                                <span>Take a virtual tour</span>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ transform: 'rotate(-90deg)' }}>
                                    <path d="M6 9l6 6 6-6" stroke="#FF6347" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </a>
                        </div>

                        {/* 3-Column Layout */}
                        <div className={styles.tourGrid}>
                            {/* Left Column - 2 Cards */}
                            <div className={styles.tourCardColumn}>
                                <div className={styles.tourCard}>
                                    <div className={styles.tourCardHeader}>
                                        <div className={styles.tourCardIcon}>
                                            <Image src="/facilities/icon/virtualtour_icon.svg" alt="Explore" width={26} height={26} />
                                        </div>
                                        <h3 className={styles.tourCardHeading}>Explore the Museum</h3>
                                    </div>
                                    <p className={styles.tourCardText}>
                                        Step into the Shri Yogendra Museum and discover the origins of classical yoga through immersive visuals and curated exhibits.
                                    </p>
                                </div>
                                <div className={styles.tourCard}>
                                    <div className={styles.tourCardHeader}>
                                        <div className={styles.tourCardIcon}>
                                            <Image src="/facilities/icon/virtualtour_icon.svg" alt="Philosophy" width={26} height={26} />
                                        </div>
                                        <h3 className={styles.tourCardHeading}>Yoga Philosophy</h3>
                                    </div>
                                    <p className={styles.tourCardText}>
                                        Understand the essence of yoga through teachings from Patanjali, Bhakti Yoga, Mantra Yoga, and more, with dedicated sections.
                                    </p>
                                </div>
                            </div>

                            {/* Center - Virtual Tour Image */}
                            <div className={styles.tourImageWrapper}>
                                <Image
                                    src="/facilities/virtualtour.webp"
                                    alt="Virtual Tour of Museum"
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                                {/* <button className={styles.tourPlayButton} aria-label="Play virtual tour">
                                    <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
                                        <circle cx="50" cy="50" r="50" fill="white" fillOpacity="0.9"/>
                                        <path d="M40 30L72 50L40 70V30Z" fill="white" stroke="#FF6347" strokeWidth="2"/>
                                    </svg>
                                </button> */}
                            </div>

                            {/* Right Column - 2 Cards */}
                            <div className={styles.tourCardColumn}>
                                <div className={styles.tourCard}>
                                    <div className={styles.tourCardHeader}>
                                        <div className={styles.tourCardIcon}>
                                            <Image src="/facilities/icon/virtualtour_icon.svg" alt="Archive" width={26} height={26} />
                                        </div>
                                        <h3 className={styles.tourCardHeading}>Archive &amp; Artifacts</h3>
                                    </div>
                                    <p className={styles.tourCardText}>
                                        View rare manuscripts, photographs, and historical artifacts that tell the life and teachings of Shri Yogendra.
                                    </p>
                                </div>
                                <div className={styles.tourCard}>
                                    <div className={styles.tourCardHeader}>
                                        <div className={styles.tourCardIcon}>
                                            <Image src="/facilities/icon/virtualtour_icon.svg" alt="Journey" width={26} height={26} />
                                        </div>
                                        <h3 className={styles.tourCardHeading}>Journey Through Time</h3>
                                    </div>
                                    <p className={styles.tourCardText}>
                                        Explore the evolution of yoga from its earliest origins to modern-day practices through guided sections.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Gallery Section */}
                <section className={styles.gallerySection}>
                    <div className={styles.galleryContainer}>
                        {/* Header */}
                        <div className={styles.galleryHeader}>
                            <h2 className={styles.galleryTitle}>Gallery</h2>
                            <p className={styles.gallerySubtitle}>
                                Get a closer look at The Yoga Institute&apos;s beautiful campus, the greenery, the peaceful atmosphere and the powerful vibrations that instantly bring about tranquility and stillness. You can also see glimpses of our events, sessions, and classes over here.
                            </p>
                        </div>

                        {/* Gallery Grid with Arrows */}
                        <div className={styles.galleryContent}>
                            <div className={styles.galleryGridWrapper}>
                                {/* Left Arrow */}
                                <button className={styles.galleryArrow} onClick={handlePrev} aria-label="Previous slide">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M15 6L9 12L15 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </button>

                                {/* Image Grid */}
                                <div className={styles.galleryGrid}>
                                    <div className={`${styles.galleryItem} ${styles.galleryTallLeft}`}>
                                        <Image src={currentSlide.left} alt="Museum gallery" fill style={{ objectFit: 'cover' }} />
                                    </div>
                                    <div className={`${styles.galleryItem} ${styles.galleryCenterTop}`}>
                                        <Image src={currentSlide.centerTop} alt="Museum gallery" fill style={{ objectFit: 'cover' }} />
                                    </div>
                                    <div className={`${styles.galleryItem} ${styles.galleryCenterBottom}`}>
                                        <Image src={currentSlide.centerBottom} alt="Museum gallery" fill style={{ objectFit: 'cover' }} />
                                    </div>
                                    <div className={`${styles.galleryItem} ${styles.galleryTallRight}`}>
                                        <Image src={currentSlide.right} alt="Museum gallery" fill style={{ objectFit: 'cover' }} />
                                    </div>
                                </div>

                                {/* Right Arrow */}
                                <button className={`${styles.galleryArrow} ${styles.galleryArrowRight}`} onClick={handleNext} aria-label="Next slide">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M9 6L15 12L9 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </button>
                            </div>

                            {/* Pagination Dots */}
                            <div className={styles.galleryDots}>
                                {gallerySlides.map((_, i) => (
                                    <button
                                        key={i}
                                        className={`${styles.galleryDot} ${activeSlide === i ? styles.activeDot : ''}`}
                                        onClick={() => setActiveSlide(i)}
                                        aria-label={`Go to slide ${i + 1}`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Location Section */}
                <section className={styles.locationSection}>
                    <div className={styles.locationContainer}>
                        {/* Header */}
                        <div className={styles.locationHeader}>
                            <div className={styles.locationHeadingGroup}>
                                <h2 className={styles.locationTitle}>Location</h2>
                            </div>
                            <p className={styles.locationSubtitle}>
                                We&apos;d love to hear from you. Please fill out this form.
                            </p>
                        </div>

                        {/* Content: Map + Contact Info */}
                        <div className={styles.locationContent}>
                            {/* Map */}
                            <div className={styles.locationMapWrapper}>
                                <div className={styles.locationMap}>
                                    <iframe                 
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.8385312781347!2d72.84439077596541!3d19.07086875294625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9118e986423%3A0x644265cc2a2e6f40!2sThe%20Yoga%20Institute!5e0!3m2!1sen!2sin!4v1718554000000!5m2!1sen!2sin"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0, borderRadius: '16px' }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        title="The Yoga Institute Location"
                                    />
                                    
                                    {/* Place Card Overlay */}
                                    <div className={styles.placeCard}>
                                        <div className={styles.placeCardContent}>
                                            <div className={styles.placeCardLeft}>
                                                <h4 className={styles.placeCardTitle}>The Yoga Institute</h4>
                                                <div className={styles.placeCardRating}>
                                                    <span className={styles.ratingValue}>4.7</span>
                                                    <div className={styles.ratingStars}>
                                                        {[1, 2, 3, 4, 5].map((s) => (
                                                            <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill={s <= 4 ? "#FF9E0F" : s === 5 ? "url(#partGold)" : "#BEBEBE"}>
                                                                <defs>
                                                                    <linearGradient id="partGold">
                                                                        <stop offset="70%" stopColor="#FF9E0F" />
                                                                        <stop offset="70%" stopColor="#BEBEBE" />
                                                                    </linearGradient>
                                                                </defs>
                                                                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                                                            </svg>
                                                        ))}
                                                    </div>
                                                    <span className={styles.reviewCount}>(802)</span>
                                                </div>
                                                <div className={styles.placeCardSub}>
                                                    <span>Yoga studio ·</span>
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#1A73E8">
                                                        <path d="M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 7h-6v13h-2v-6h-2v6H9V9H3V7h18v2z"/>
                                                    </svg>
                                                </div>
                                                <div className={styles.placeCardStreet}>· Sri Yogendra Marg</div>
                                                <div className={styles.placeCardStatus}>
                                                    <span className={styles.openStatus}>Open</span>
                                                    <span className={styles.closingTime}> · Closes 8 pm</span>
                                                </div>
                                            </div>
                                            <div className={styles.placeCardRight}>
                                                <div className={styles.actionCircleBlue}>
                                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                                                        <path d="M22.43 10.59l-9.01-9.01c-.75-.75-1.97-.75-2.72 0l-9.01 9.01c-.75.75-.75 1.97 0 2.72l9.01 9.01c.75.75 1.97.75 2.73 0l9.01-9.01c.75-.75.75-1.97 0-2.72zM12.92 16h-1.84v-4h-2.14V10h4.94L12.92 16z"/>
                                                    </svg>
                                                </div>
                                                <div className={styles.actionCircleWhite}>
                                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00796B" strokeWidth="2">
                                                        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <a
                                        href="https://maps.google.com/?q=The+Yoga+Institute+Mumbai"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.viewMapButton}
                                    >
                                        View Larger Map
                                    </a>
                                </div>
                            </div>

                            {/* Contact Info */}
                            <div className={styles.locationInfo}>
                                <h3 className={styles.locationHours}>
                                    Opens Everyday: 06:30 AM-08:00 PM
                                </h3>

                                <div className={styles.contactList}>
                                    {/* Address */}
                                    <div className={styles.contactItem}>
                                        <div className={styles.contactIcon}>
                                            <Image src="/facilities/icon/location.svg" alt="Location" width={24} height={24} />
                                        </div>
                                        <p className={styles.contactText}>
                                            Shri Yogendra Marg, Prabhat Colony, Santacruz East, <br/> Mumbai - 400055 India
                                        </p>
                                    </div>

                                    {/* Phone */}
                                    <div className={styles.contactItem}>
                                        <div className={styles.contactIcon}>
                                            <Image src="/facilities/icon/call.svg" alt="Phone" width={24} height={24} />
                                        </div>
                                        <p className={styles.contactText}>
                                            +91-7738155500, +91-22-26110506, <br/> +91-22-26103568, +91-7045558181
                                        </p>
                                    </div>

                                    {/* Email */}
                                    <div className={styles.contactItem}>
                                        <div className={styles.contactIcon}>
                                            <Image src="/facilities/icon/message.svg" alt="Email" width={24} height={24} />
                                        </div>
                                        <p className={styles.contactText}>
                                            info@theyogainstitute.org
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default MuseumPage;
