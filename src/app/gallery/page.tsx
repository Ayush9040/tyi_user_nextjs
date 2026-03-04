'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import styles from './styles.module.scss';
import Header from '@/components/Header'
import Footer from '@/components/Footer'

// Swiper imports
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';

// Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';


const tabsData = [
    {
        id: 'hostels',
        label: 'Hostels',
        image: '/gallery/hostel.webp',
        description: 'Our hostels provide a serene and comfortable environment for students and sadhakas. Designed to promote a simple and yogic lifestyle, each room offers a peaceful retreat for reflection and rest after a day of learning.'
    },
    {
        id: 'conference',
        label: 'Conference Rooms',
        image: '/gallery/photo_album1.webp',
        description: 'Equipped with modern amenities, our conference rooms are ideal for workshops, seminars, and corporate retreats. These spaces blend professional functionality with a tranquil atmosphere.'
    },
    {
        id: 'library',
        label: 'Library',
        image: '/gallery/photo_album4.webp',
        description: 'Our library houses an extensive collection of yogic literature, ancient scriptures, and contemporary wellness books. It is a quiet sanctuary for deep study and intellectual exploration.'
    },
    {
        id: 'bookstore',
        label: 'Book Store',
        image: '/gallery/photo_album3.webp',
        description: 'The Book Store offers a curated selection of publications by The Yoga Institute, as well as yoga mats, props, and other spiritual merchandise to support your practice.'
    },
    {
        id: 'halls',
        label: 'Yoga Halls',
        image: '/gallery/hero3.webp',
        description: 'Our spacious and airy yoga halls are the heart of the institute. They provide the perfect environment for both group classes and personal practice, filled with positive energy and natural light.'
    },
    {
        id: 'photo',
        label: 'Photo editing',
        image: '/gallery/photo_album6.webp',
        description: 'Explore our specialized facilities for digital media and archival work, where we preserve the rich history and teachings of classical yoga for future generations.'
    },
    {
        id: 'websites',
        label: 'Websites',
        image: '/gallery/photo_album10.webp',
        description: 'Discover our digital platforms and resources designed to bring the traditional wisdom of yoga to a global audience, making it accessible to everyone, everywhere.'
    }
];

const GalleryPage = () => {
    const [activeTabId, setActiveTabId] = useState('hostels');
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const handleNewsletterSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isSubmitting) return;

        const trimmedEmail = email.trim();

        if (!trimmedEmail) {
            setError('Please enter your email address.');
            setSuccessMessage('');
            return;
        }

        if (!emailPattern.test(trimmedEmail)) {
            setError('Your email address is not correct.');
            setSuccessMessage('');
            return;
        }

        setError('');
        setSuccessMessage('');
        setIsSubmitting(true);

        try {
            const response = await fetch(
                'https://tyi-test.theyogainstitute.org/auth-api/v2/ali/newslettermail',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ email: trimmedEmail }),
                }
            );

            if (!response.ok) {
                throw new Error('Request failed');
            }

            setEmail('');
            setSuccessMessage('Thanks for subscribing!');
        } catch (err) {
            setError('Something went wrong. Please try again.');
            setSuccessMessage('');
        } finally {
            setIsSubmitting(false);
        }
    };
    const [isVideoVisible, setIsVideoVisible] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const [windowWidth, setWindowWidth] = useState(0);
    const [activeIndex, setActiveIndex] = useState(2);
    const heroSwiperRef = useRef<SwiperType | null>(null);
    const [heroSwiperInstance, setHeroSwiperInstance] = useState<SwiperType | null>(null);
    const heroAutoScrollRef = useRef<ReturnType<typeof setInterval> | null>(null);

    useEffect(() => {
        setIsMounted(true);
        setWindowWidth(window.innerWidth);

        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Hero images autoscroll â€” manual interval, mobile only
    useEffect(() => {
        const isMobile = windowWidth > 0 && windowWidth < 1024;
        if (isMobile && heroSwiperInstance && !heroSwiperInstance.destroyed) {
            if (heroAutoScrollRef.current) clearInterval(heroAutoScrollRef.current);
            heroAutoScrollRef.current = setInterval(() => {
                if (heroSwiperInstance && !heroSwiperInstance.destroyed) {
                    heroSwiperInstance.slideNext();
                }
            }, 2500);
        } else {
            if (heroAutoScrollRef.current) {
                clearInterval(heroAutoScrollRef.current);
                heroAutoScrollRef.current = null;
            }
        }
        return () => {
            if (heroAutoScrollRef.current) {
                clearInterval(heroAutoScrollRef.current);
                heroAutoScrollRef.current = null;
            }
        };
    }, [windowWidth, heroSwiperInstance]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (heroAutoScrollRef.current) clearInterval(heroAutoScrollRef.current);
        };
    }, []);


    const activeTab = tabsData.find(tab => tab.id === activeTabId) || tabsData[0];

    const handlePlayClick = () => {
        setIsVideoVisible(true);
    };

    const closeVideo = () => {
        setIsVideoVisible(false);
    };

    if (!isMounted) {
        return (
            <main className={styles.galleryPage}>
                <Header />
                <div style={{ height: '800px', background: 'linear-gradient(180deg, #FFE7D1 0%, rgba(255, 231, 209, 0) 100%)' }} />
                <Footer />
            </main>
        );
    }

    const isMobileView = windowWidth < 1024;

    return (
        <main className={styles.galleryPage}>
            <Header />

            {/* Hero Section */}
            <section className={styles.heroSection}>
                <div className={styles.heroContent} style={{ width: '100%', maxWidth: '1280px' }}>
                    {/* Title and Description */}
                    <div className={styles.textContent} style={{ width: '100%' }}>
                        <h1 className={styles.title}>Gallery</h1>
                        <p className={styles.description}>
                            To ensure a fulfilling and memorable learning experience for our students and sadhakas, we offer a host of facilities. You can avail accommodation services, relax at the gazebo, meditate peacefully in the pods, shop merchandise at the Book Store, eat sattvic meals at Naivedyam and a lot more. All our facilities have been specially designed to give you a blissful and tranquil experience.
                        </p>
                    </div>

                    {/* Hero Gallery Component */}
                    <div className="hero-gallery-wrapper" style={{ width: '100%', marginTop: '0px', position: 'relative' }}>
                        <style dangerouslySetInnerHTML={{
                            __html: `
              .hero-mobile-slider {
                width: 100vw;
                margin-left: calc(-50vw + 50%);
                padding: 0px 0 60px !important;
                position: relative;
                touch-action: pan-y;
                overflow: visible !important;
              }
              .hero-mobile-slider .swiper {
                overflow: visible !important;
              }
              .hero-mobile-slider .swiper-slide {
                width: 173px !important;
                height: 220px !important;
                transition: all 0.3s ease;
                display: flex;
                justify-content: center;
                align-items: center;
              }
              .hero-mobile-slider .swiper-pagination {
                bottom: 0px !important;
              }
              .hero-mobile-slider .swiper-pagination-bullet {
                background: #FF6347 !important;
                width: 8px;
                height: 8px;
                margin: 0 4px !important;
                opacity: 0.2;
              }
              .hero-mobile-slider .swiper-pagination-bullet-active {
                opacity: 0.8;
                transform: scale(1.1);
              }
              
              @media (max-width: 1023px) {
                [class*="heroContent"] {
                  gap: 20px !important;
                }
                [class*="heroSection"] {
                  padding-bottom: 0px !important;
                }
                [class*="contentSection"] {
                  margin-top: 0px !important;
                  margin-bottom: 20px !important;
                }
              }
              
              /* Center slide styling (Image 2 effect) */
              .active-hero-card {
                padding: 10px !important;
                box-shadow: 0px 3.42475px 10.7023px 3.42475px rgba(0, 0, 0, 0.25) !important;
                transform: translateY(20px) !important;
                z-index: 10 !important;
              }
              .active-hero-card .image-inner-item {
                 box-shadow: 0px 3.42475px 10.7023px 3.42475px rgba(0, 0, 0, 0.25) !important;
              }
              .inactive-hero-card {
                transform: translateY(0) !important;
                padding: 0 !important;
                z-index: 1 !important;
                opacity: 1 !important;
              }
            `}} />

                        {!isMobileView ? (
                            /* Desktop View */
                            <div className={styles.galleryGrid}>
                                <div className={`${styles.imageCardContainer} ${styles.card1}`}>
                                    <img src="/gallery/hero1.webp" alt="Gallery 1" className={styles.imageItem} />
                                </div>
                                <div className={`${styles.imageCardContainer} ${styles.card2}`}>
                                    <img src="/gallery/hero2.webp" alt="Gallery 2" className={styles.imageItem} />
                                </div>
                                <div className={`${styles.imageCardContainer} ${styles.card3}`}>
                                    <img src="/gallery/hero3.webp" alt="Gallery 3" className={styles.imageItem} />
                                </div>
                                <div className={`${styles.imageCardContainer} ${styles.card4}`}>
                                    <img src="/gallery/hero4.webp" alt="Gallery 4" className={styles.imageItem} />
                                </div>
                                <div className={`${styles.imageCardContainer} ${styles.card5}`}>
                                    <img src="/gallery/hero5.webp" alt="Gallery 5" className={styles.imageItem} />
                                </div>
                            </div>
                        ) : (
                            /* Mobile/Tablet View */
                            <Swiper
                                modules={[EffectCoverflow, Pagination]}
                                effect={'coverflow'}
                                grabCursor={true}
                                centeredSlides={true}
                                slidesPerView={'auto'}
                                initialSlide={2}
                                loop={true}
                                onSwiper={(swiper) => {
                                    heroSwiperRef.current = swiper;
                                    setHeroSwiperInstance(swiper);
                                }}
                                onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                                onTouchStart={() => {
                                    if (heroAutoScrollRef.current) {
                                        clearInterval(heroAutoScrollRef.current);
                                        heroAutoScrollRef.current = null;
                                    }
                                }}
                                onTouchEnd={() => {
                                    if (heroAutoScrollRef.current) clearInterval(heroAutoScrollRef.current);
                                    heroAutoScrollRef.current = setInterval(() => {
                                        if (heroSwiperRef.current && !heroSwiperRef.current.destroyed) {
                                            heroSwiperRef.current.slideNext();
                                        }
                                    }, 2500);
                                }}
                                coverflowEffect={{
                                    rotate: 0,
                                    stretch: -20,
                                    depth: 50,
                                    modifier: 1,
                                    slideShadows: false,
                                }}
                                pagination={{ clickable: true }}
                                className="hero-mobile-slider"
                            >
                                {[1, 2, 3, 4, 5].map((num, index) => (
                                    <SwiperSlide key={num}>
                                        <div
                                            className={`${styles.imageCardContainer} ${activeIndex === index ? 'active-hero-card' : 'inactive-hero-card'}`}
                                            style={{
                                                width: '173px',
                                                height: '220px',
                                                position: 'relative',
                                                left: 'auto',
                                                top: 'auto',
                                                margin: '0',
                                                borderRadius: '8.56px'
                                            }}
                                        >
                                            <img
                                                src={`/gallery/hero${num}.webp`}
                                                alt={`Hero ${num}`}
                                                className={`${styles.imageItem} ${activeIndex === index ? 'image-inner-item' : ''}`}
                                                style={{
                                                    position: 'relative',
                                                    transform: 'none',
                                                    width: '100%',
                                                    height: '100%',
                                                    borderRadius: '8.56px'
                                                }}
                                            />
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        )}
                    </div>
                </div>
            </section>



            {/* Experience Our Facilities Section */}
            <section className={styles.contentSection}>
                <div className={styles.contentContainer}>
                    <div className={styles.headingContainer}>
                        <h2 className={styles.headline}>Experience Our Facilities</h2>
                    </div>
                    <div className={styles.descriptionContainer}>
                        <p className={styles.contentDescription}>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dictum aliquet accumsan porta lectus ridiculus in mattis. Netus sodales in volutpat ullamcorper amet adipiscing fermentum.
                        </p>
                    </div>
                </div>
            </section>

            {/* Facilities Tabs Section */}
            <section className={styles.tabbedGallerySection}>
                <div className={styles.tabbedContainer}>
                    <div className={styles.tabSection}>
                        <div className={styles.tabList}>
                            <div className={styles.tabContainer}>
                                {tabsData.map((tab) => (
                                    <button
                                        key={tab.id}
                                        className={`${styles.tab} ${activeTabId === tab.id ? styles.tabActive : ''}`}
                                        onClick={() => {
                                            setActiveTabId(tab.id);
                                            setIsVideoVisible(false);
                                        }}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className={styles.galleryContent}>
                        <div className={styles.imageContainer}>
                            {!isVideoVisible ? (
                                <>
                                    <img src={activeTab.image} alt={activeTab.label} className={styles.galleryImage} />
                                    <div className={styles.playButton} onClick={handlePlayClick}>
                                        <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                                            <path d="M8 6.5L20 13L8 19.5V6.5Z" fill="white" />
                                        </svg>
                                    </div>
                                </>
                            ) : (
                                <div className={styles.videoWrapper}>
                                    <video
                                        className={styles.galleryVideo}
                                        controls
                                        autoPlay
                                        src="https://www.w3schools.com/html/mov_bbb.mp4"
                                    >
                                        Your browser does not support the video tag.
                                    </video>
                                    <button className={styles.closeVideoButton} onClick={closeVideo}>
                                        âœ•
                                    </button>
                                </div>
                            )}
                        </div>
                        <p className={styles.imageDescription}>{activeTab.description}</p>
                        <div className={styles.backgroundText}>à¤…à¤·à¥à¤Ÿà¤¾à¤‚à¤—</div>
                    </div>
                </div>
            </section>

            {/* Museum Section */}
            <section className={styles.museumSection}>
                <div className={styles.museumContainer}>
                    <div className={styles.imageSide}>
                        <img src="/gallery/classical_yoga.webp" alt="Museum" className={styles.museumImg} />
                    </div>
                    <div className={styles.museumContent}>
                        <h3 className={styles.museumTitle}>Museum of Classical Yoga</h3>
                        <div className={styles.museumTextContainer}>
                            <p className={styles.museumDescription}>
                                The world's first yoga museum, Shri Yogendra Museum of Classical Yoga, defines classical yoga and its ancient and rich history. Inaugurated in 1987, by Shri Giani Zail Singh, President of India, it presents a historical and balanced view of Yoga, and takes you through a journey of it. The museum has an array of indoor and outdoor displays on the History of Yoga, sections on Raja Yoga (with special reference to Patanjali Yoga Sutra), Bhakti Yoga, Mantra Yoga, Tantra Yoga, Kriyas, ancient versus modern structure of Asanas (specially elaborated â€“ through a long and patient study of the Asana structure of The Yoga Institute), Founder Shri Yogendra Ji's historic personal effects and useful yogic tools.
                            </p>
                            <div className={styles.museumBgText}>à¤…à¤·à¥à¤Ÿà¤¾à¤‚à¤—</div>
                        </div>
                        <button className={styles.museumBtn}><span>Take a Virtual Tour</span></button>
                    </div>
                </div>
            </section>

            {/* Photo Albums Grid */}
            <section className={styles.photoAlbumsSection}>
                <div className={styles.albumsContainer}>
                    <div className={styles.albumsHeader}>
                        <h4 className={styles.albumsTitle}>Photo Albums</h4>
                    </div>
                    <div className={styles.albumsGrid}>
                        <div className={styles.albumsRow}>
                            <div className={styles.largeImage}><img src="/gallery/photo_album1.webp" alt="Album 1" /></div>
                            <div className={styles.mediumImage}><img src="/gallery/photo_album2.webp" alt="Album 2" /></div>
                        </div>
                        <div className={styles.staggeredGrid}>
                            <div className={styles.albumColumn}>
                                <div className={styles.imageSmall}><img src="/gallery/photo_album3.webp" alt="Album 3" /></div>
                                <div className={styles.mediumImage}><img src="/gallery/photo_album5.webp" alt="Album 5" /></div>
                                <div className={styles.imageExtraSmall}><img src="/gallery/photo_album8.webp" alt="Album 8" /></div>
                            </div>
                            <div className={styles.rightAlbumStack}>
                                <div className={styles.largeImage}><img src="/gallery/photo_album4.webp" alt="Album 4" /></div>
                                <div className={styles.nestedColumns}>
                                    <div className={styles.nestedCol}>
                                        <div className={styles.imageSmall}><img src="/gallery/photo_album6.webp" alt="Album 6" /></div>
                                        <div className={styles.imageExtraSmall}><img src="/gallery/photo_album9.webp" alt="Album 9" /></div>
                                    </div>
                                    <div className={styles.nestedCol}>
                                        <div className={styles.imageExtraSmall}><img src="/gallery/photo_album7.webp" alt="Album 7" /></div>
                                        <div className={styles.imageSmall}><img src="/gallery/photo_album10.webp" alt="Album 10" /></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className={styles.newsletterSection}>
                <div className={styles.newsletterContainer}>
                    <div className={styles.newsletterContent}>
                        <div className={styles.formContent}>
                            <h2 className={styles.newsletterTitle}>Subscribe to our Free Monthly e-newsletter</h2>
                            <p className={styles.newsletterSubtext}>Sign up today Writing copy is time-consuming and difficult. Headlime's artificial intelligence can take your thoughts.</p>
                            <form onSubmit={handleNewsletterSubmit} className={styles.formGroup}>
                                <div className={styles.inputWrapper}>
                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        className={styles.emailInput}
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        aria-label="Email address"
                                    />
                                    {error && (
                                        <p className={styles.errorMessage} style={{ color: '#FF6347', fontSize: '12px', marginTop: '4px' }}>
                                            {error}
                                        </p>
                                    )}
                                    {successMessage && (
                                        <p className={styles.successMessage} style={{ color: '#28a745', fontSize: '12px', marginTop: '4px' }}>
                                            {successMessage}
                                        </p>
                                    )}
                                    <p className={styles.formDescription}>Weekly newsletter only. No spam, unsubscribe at any time.</p>
                                </div>
                                <button
                                    type="submit"
                                    className={styles.subscribeBtn}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? 'Subscribing...' : 'Subscribe Now'}
                                </button>
                            </form>
                        </div>
                        <div className={styles.newsletterImageWrapper}>
                            <Image
                                src="/gallery/e-newsletter.webp"
                                alt="Newsletter"
                                width={295}
                                height={317}
                                className={styles.newsletterImageSingle}
                            />
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default GalleryPage;