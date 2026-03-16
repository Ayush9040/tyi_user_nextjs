"use client";
import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './styles.module.scss';

const GardenTentedCottagePage = () => {
    const galleryRef = useRef<HTMLDivElement>(null);
    const amenitiesRef = useRef<HTMLDivElement>(null);
    const [activeDot, setActiveDot] = useState(0);
    const [activeAmenityDot, setActiveAmenityDot] = useState(0);
    const [isMobile, setIsMobile] = useState(false);
    const galleryImages = [1, 2, 3, 4];

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth <= 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const handleGalleryScroll = () => {
        if (galleryRef.current) {
            const container = galleryRef.current;
            const item = container.firstElementChild as HTMLElement;
            if (item) {
                const itemWidth = item.offsetWidth + 16;
                const scrollLeft = container.scrollLeft;
                
                if (isMobile) {
                    const newIndex = Math.round(scrollLeft / itemWidth);
                    if (newIndex !== activeDot) setActiveDot(newIndex);
                } else {
                    const maxScroll = container.scrollWidth - container.clientWidth;
                    const newDot = scrollLeft > maxScroll / 2 ? 1 : 0;
                    if (newDot !== activeDot) setActiveDot(newDot);
                }
            }
        }
    };

    const handleAmenitiesScroll = () => {
        if (amenitiesRef.current && isMobile) {
            const container = amenitiesRef.current;
            const item = container.firstElementChild as HTMLElement;
            if (item) {
                const itemWidth = item.offsetWidth + 16;
                const scrollLeft = container.scrollLeft;
                const newIndex = Math.round(scrollLeft / itemWidth);
                if (newIndex !== activeAmenityDot) setActiveAmenityDot(newIndex);
            }
        }
    };

    const scrollGallery = (direction: 'left' | 'right') => {
        if (galleryRef.current) {
            const scrollAmount = 300;
            galleryRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    const scrollToIndex = (index: number, type: 'gallery' | 'amenity') => {
        if (type === 'gallery' && galleryRef.current) {
            const container = galleryRef.current;
            if (isMobile) {
                const item = container.firstElementChild as HTMLElement;
                if (item) {
                    const itemWidth = item.offsetWidth + 16;
                    container.scrollTo({ left: itemWidth * index, behavior: 'smooth' });
                }
            } else {
                const targetScroll = index === 0 ? 0 : container.scrollWidth - container.clientWidth;
                container.scrollTo({ left: targetScroll, behavior: 'smooth' });
            }
        } else if (type === 'amenity' && amenitiesRef.current && isMobile) {
            const container = amenitiesRef.current;
            const item = container.firstElementChild as HTMLElement;
            if (item) {
                const itemWidth = item.offsetWidth + 16;
                container.scrollTo({ left: itemWidth * index, behavior: 'smooth' });
            }
        }
    };

    return (
        <main className={styles.pageWrapper}>
            <Header />

            {/* Hero Section */}
            <section className={styles.heroSection}>
                <div className={styles.contentFrame}>
                    <span className={styles.subtitle}>
                        Accommodation / Garden Tented Cottage
                    </span>
                    <div className={styles.textGroup}>
                        <h1 className={styles.title}>
                            Garden Tented Cottage
                        </h1>
                        <p className={styles.description}>
                            Experience serene living in harmony with nature. Our garden cottages offer the perfect blend of comfort and tranquility.
                        </p>
                    </div>
                </div>
            </section>

            {/* Accommodation Details Section */}
            <section className={styles.accommodationSection}>
                <div className={styles.sectionHeader}>
                    <h2>Accommodation at Garden Tented Cottage</h2>
                    <p>At TYI Alibaug, we ensure your stay is restful, clean, and aligned with nature’s simplicity.</p>
                </div>

                <div className={styles.mainContent}>
                    <div className={styles.imageWrapper}>
                        <Image
                            src="/yoga-retreat/garden-tented/accomodation.webp"
                            alt="Garden Tented Cottage"
                            fill
                            priority
                        />
                    </div>

                    <div className={styles.detailsWrapper}>
                        <div className={styles.detailIntro}>
                            <h3>A Stay Close to Nature</h3>
                            <p>
                                Nestled within lush greenery, our Garden Tented Cottages provide a peaceful sanctuary 
                                where you can reconnect with yourself and nature. Each cottage is thoughtfully 
                                designed to offer modern comfort while maintaining an authentic connection to the 
                                natural world around you.
                            </p>
                        </div>

                        <div className={styles.featuresGrid}>
                            <div className={styles.featureCard}>
                                <div className={styles.iconWrapper}>
                                    <div className={styles.iconBg} />
                                    <Image 
                                        src="/yoga-retreat/garden-tented/icon/spaciousandwellventilated.svg" 
                                        alt="SpaciousIcon" 
                                        width={32} 
                                        height={32} 
                                    />
                                </div>
                                <h4 className={styles.featureTitle}>Spacious & Well Ventilated</h4>
                                <p className={styles.featureDesc}>Enjoy fresh air and ample space designed for your comfort</p>
                            </div>

                            <div className={styles.featureCard}>
                                <div className={styles.iconWrapper}>
                                    <div className={styles.iconBg} />
                                    <Image 
                                        src="/yoga-retreat/garden-tented/icon/naturalgreenary.svg" 
                                        alt="NatureIcon" 
                                        width={32} 
                                        height={32} 
                                    />
                                </div>
                                <h4 className={styles.featureTitle}>Surrounded by Natural Greenery</h4>
                                <p className={styles.featureDesc}>Wake up to the sound of birds and rustling leaves</p>
                            </div>

                            <div className={styles.featureCard}>
                                <div className={styles.iconWrapper}>
                                    <div className={styles.iconBg} />
                                    <Image 
                                        src="/yoga-retreat/garden-tented/icon/doubleandprivate.svg" 
                                        alt="OccupancyIcon" 
                                        width={32} 
                                        height={32} 
                                    />
                                </div>
                                <h4 className={styles.featureTitle}>Double & Private Occupancy</h4>
                                <p className={styles.featureDesc}>Choose between shared or private accommodations</p>
                            </div>

                            <div className={styles.featureCard}>
                                <div className={styles.iconWrapper}>
                                    <div className={styles.iconBg} />
                                    <Image 
                                        src="/yoga-retreat/garden-tented/icon/ecofriendly.svg" 
                                        alt="EcoIcon" 
                                        width={32} 
                                        height={32} 
                                    />
                                </div>
                                <h4 className={styles.featureTitle}>Eco-Friendly Living</h4>
                                <p className={styles.featureDesc}>Sustainable practices and natural materials throughout</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Image Gallery Section */}
            <section className={styles.gallerySection}>
                <div className={styles.galleryHeader}>
                    <h2>Image Gallery of Garden Tented Cottage</h2>
                </div>

                <div className={styles.galleryContainer}>
                    <div className={`${styles.navOverlay} ${styles.left}`} onClick={() => scrollGallery('left')}>
                        <div className={styles.navIcon}>
                            <Image 
                                src="/yoga-retreat/garden-tented/icon/chevron-left.svg" 
                                alt="Prev" 
                                width={30} 
                                height={30} 
                            />
                        </div>
                    </div>

                    <div 
                        className={styles.galleryScroll} 
                        ref={galleryRef}
                        onScroll={handleGalleryScroll}
                    >
                        {galleryImages.map((num) => (
                            <div key={num} className={styles.galleryImage}>
                                <Image
                                    src={`/yoga-retreat/garden-tented/gallery${num}.webp`}
                                    alt={`Gallery Image ${num}`}
                                    fill
                                />
                            </div>
                        ))}
                    </div>

                    <div className={`${styles.navOverlay} ${styles.right}`} onClick={() => scrollGallery('right')}>
                        <div className={styles.navIcon}>
                            <Image 
                                src="/yoga-retreat/garden-tented/icon/chevron-right.svg" 
                                alt="Next" 
                                width={30} 
                                height={30} 
                            />
                        </div>
                    </div>
                </div>
                {isMobile && (
                    <div className={styles.slideIndicators}>
                        {galleryImages.map((_, idx) => (
                            <div 
                                key={idx} 
                                className={`${styles.dot} ${activeDot === idx ? styles.active : ''}`}
                                onClick={() => scrollToIndex(idx, 'gallery')}
                            />
                        ))}
                    </div>
                )}
            </section>

            {/* Amenities Section */}
            <section className={styles.amenitiesSection}>
                <div className={styles.amenitiesHeader}>
                    <h2>Amenities at Garden Tented Cottage</h2>
                </div>

                <div 
                    className={styles.amenitiesGrid}
                    ref={amenitiesRef}
                    onScroll={handleAmenitiesScroll}
                >
                    {[
                        { title: 'King Size Bed', desc: 'Spacious king-size bed designed to provide deep rest and complete relaxation.', icon: 'kingsizebed.svg', bg: '#ECF0F3' },
                        { title: 'Access to Pvt Courtyards', desc: 'Spacious king-size bed designed to provide deep rest and complete relaxation.', icon: 'accesstopvtcourtyards.svg', bg: '#F3E5F5' },
                        { title: 'Wardrobe', desc: 'Spacious king-size bed designed to provide deep rest and complete relaxation.', icon: 'wardrobe.svg', bg: '#F9FBE7' },
                        { title: 'In-Room Safe', desc: 'Spacious king-size bed designed to provide deep rest and complete relaxation.', icon: 'inroomsafe.svg', bg: '#FBE9E7' },
                        { title: 'Laundry Service', desc: 'Spacious king-size bed designed to provide deep rest and complete relaxation.', icon: 'laundryservice.svg', bg: '#F1F8E9' },
                        { title: 'Yoga Mats', desc: 'Spacious king-size bed designed to provide deep rest and complete relaxation.', icon: 'yogamats.svg', bg: '#F1F8E9' },
                        { title: 'Reusable Bottles', desc: 'Spacious king-size bed designed to provide deep rest and complete relaxation.', icon: 'reusablebottles.svg', bg: '#F1F8E9' },
                        { title: 'Air-Conditioning', desc: 'Spacious king-size bed designed to provide deep rest and complete relaxation.', icon: 'airconditioner.svg', bg: '#FBE9E7' },
                        { title: 'Power Backup', desc: 'Spacious king-size bed designed to provide deep rest and complete relaxation.', icon: 'powerbackup.svg', bg: '#F3E5F5' }
                    ].map((amenity, index) => (
                        <div key={index} className={styles.amenityCardWrapper}>
                            <div className={styles.amenityCard}>
                                <div className={styles.amenityTop}>
                                    <div className={styles.amenityIconBg} style={{ backgroundColor: amenity.bg }}>
                                        <Image 
                                            src={`/yoga-retreat/garden-tented/icon/${amenity.icon}`} 
                                            alt={amenity.title} 
                                            width={24} 
                                            height={24} 
                                        />
                                    </div>
                                    <h3 className={styles.amenityTitle}>{amenity.title}</h3>
                                </div>
                                <div className={styles.amenityDescWrapper}>
                                    <p className={styles.amenityDesc}>{amenity.desc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {isMobile && (
                    <div className={styles.amenityIndicators}>
                        {[...Array(9)].map((_, idx) => (
                            <div 
                                key={idx} 
                                className={`${styles.dot} ${activeAmenityDot === idx ? styles.active : ''}`}
                                onClick={() => scrollToIndex(idx, 'amenity')}
                            />
                        ))}
                    </div>
                )}
            </section>



            <Footer />
        </main>
    );
};

export default GardenTentedCottagePage;
