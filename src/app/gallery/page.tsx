'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import styles from './styles.module.scss';

const Header = dynamic(() => import('@/components/Header'), { ssr: false });
const Footer = dynamic(() => import('@/components/Footer'), { ssr: false });

export default function GalleryPage() {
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
            image: '/gallery/hero3.webp', // Using a suitable existing image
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

    const [activeTab, setActiveTab] = React.useState(tabsData[0]);
    const [isVideoVisible, setIsVideoVisible] = React.useState(false);

    const handlePlayClick = () => {
        setIsVideoVisible(true);
    };

    const closeVideo = () => {
        setIsVideoVisible(false);
    };

    return (
        <>
            <Header />
            <main className={styles.galleryPage}>
                {/* Hero Section */}
                <section className={styles.heroSection}>
                    <div className={styles.heroContent}>
                        {/* Title and Description */}
                        <div className={styles.textContent}>
                            <h1 className={styles.title}>Gallery</h1>
                            <p className={styles.description}>
                                To ensure a fulfilling and memorable learning experience for our students and sadhakas, we offer a host of facilities. You can avail accommodation services, relax at the gazebo, meditate peacefully in the pods, shop merchandise at the Book Store, eat sattvic meals at Naivedyam and a lot more. All our facilities have been specially designed to give you a blissful and tranquil experience.
                            </p>
                        </div>

                        {/* Gallery Images */}
                        <div className={styles.galleryGrid}>
                            {/* Component 250 - Outer Left */}
                            <div className={`${styles.imageCardContainer} ${styles.card1}`}>
                                <img src="/gallery/hero1.webp" alt="Gallery Image 1" className={styles.imageItem} />
                            </div>

                            {/* Component 247 - Inner Left */}
                            <div className={`${styles.imageCardContainer} ${styles.card2}`}>
                                <img src="/gallery/hero2.webp" alt="Gallery Image 2" className={styles.imageItem} />
                            </div>

                            {/* Component 251 - Center */}
                            <div className={`${styles.imageCardContainer} ${styles.card3}`}>
                                <img src="/gallery/hero3.webp" alt="Gallery Image 3" className={styles.imageItem} />
                            </div>

                            {/* Component 248 - Inner Right */}
                            <div className={`${styles.imageCardContainer} ${styles.card4}`}>
                                <img src="/gallery/hero4.webp" alt="Gallery Image 4" className={styles.imageItem} />
                            </div>

                            {/* Component 249 - Outer Right */}
                            <div className={`${styles.imageCardContainer} ${styles.card5}`}>
                                <img src="/gallery/hero5.webp" alt="Gallery Image 5" className={styles.imageItem} />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Content Section */}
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
                    {/* Decorative Background Text */}
                    <div className={styles.backgroundText}>अष्टांग</div>
                </section>

                {/* Tabbed Gallery Section */}
                <section className={styles.tabbedGallerySection}>
                    <div className={styles.tabbedContainer}>
                        {/* Tab List */}
                        <div className={styles.tabSection}>
                            <div className={styles.tabList}>
                                <div className={styles.tabContainer}>
                                    {tabsData.map((tab) => (
                                        <button
                                            key={tab.id}
                                            className={`${styles.tab} ${activeTab.id === tab.id ? styles.tabActive : ''}`}
                                            onClick={() => setActiveTab(tab)}
                                        >
                                            {tab.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Gallery Content */}
                        <div className={styles.galleryContent}>
                            {/* Image Container with Video Trigger */}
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
                                            src="https://www.w3schools.com/html/mov_bbb.mp4" // Placeholder video
                                        >
                                            Your browser does not support the video tag.
                                        </video>
                                        <button className={styles.closeVideoButton} onClick={closeVideo}>
                                            ✕
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Image Description */}
                            <p className={styles.imageDescription}>
                                {activeTab.description}
                            </p>
                        </div>
                    </div>
                    {/* Decorative Background Text */}
                    {/* <div className={styles.backgroundText}>अष्टांग</div> */}
                </section>

                {/* Museum Feature Section */}
                <section className={styles.museumSection}>
                    <div className={styles.museumContainer}>
                        {/* Image Side */}
                        <div className={styles.imageSide}>
                            <img src="/gallery/classical_yoga.webp" alt="Museum of Classical Yoga" className={styles.museumImg} />
                        </div>

                        {/* Content Side */}
                        <div className={styles.museumContent}>
                            <div className={styles.museumHeader}>
                                <h3 className={styles.museumTitle}>Museum of Classical Yoga</h3>
                            </div>
                            <div className={styles.museumTextContainer}>
                                <div className={styles.museumBgText}>अष्टांग</div>
                                <p className={styles.museumDescription}>
                                    The world’s first yoga museum, Shri Yogendra Museum of Classical Yoga, defines classical yoga and its ancient and rich history. Inaugurated in 1987, by Shri Giani Zail Singh, President of India, it presents a historical and balanced view of Yoga, and takes you through a journey of it. The museum has an array of indoor and outdoor displays on the History of Yoga, sections on Raja Yoga (with special reference to Patanjali Yoga Sutra), Bhakti Yoga, Mantra Yoga, Tantra Yoga, Kriyas, ancient versus modern structure of Asanas (specially elaborated – through a long and patient study of the Asana structure of The Yoga Institute), Founder Shri Yogendra Ji’s historic personal effects and useful yogic tools.
                                </p>
                            </div>
                            <button className={styles.museumBtn}>
                                <span>Take a Virtual Tour</span>
                            </button>
                        </div>
                    </div>
                </section>

                {/* Photo Albums Section */}
                <section className={styles.photoAlbumsSection}>
                    <div className={styles.albumsContainer}>
                        <div className={styles.albumsHeader}>
                            <h4 className={styles.albumsTitle}>Photo Albums</h4>
                        </div>

                        <div className={styles.albumsGrid}>
                            {/* Row 1: Large + Medium */}
                            <div className={styles.albumsRow}>
                                <div className={styles.largeImage}>
                                    <img src="/gallery/photo_album1.webp" alt="900 Hour Advanced Yoga" />
                                </div>
                                <div className={styles.mediumImage}>
                                    <img src="/gallery/photo_album2.webp" alt="Yoga for Cancer" />
                                </div>
                            </div>

                            {/* Row 2: Staggered Columns */}
                            <div className={styles.staggeredGrid}>
                                {/* Left Column (Medium Tall stack) */}
                                <div className={styles.albumColumn}>
                                    <div className={styles.imageSmall}>
                                        <img src="/gallery/photo_album3.webp" alt="TTC Details" />
                                    </div>
                                    <div className={styles.mediumImage}>
                                        <img src="/gallery/photo_album5.webp" alt="Pregnancy Yoga" />
                                    </div>
                                    <div className={styles.imageExtraSmall}>
                                        <img src="/gallery/photo_album8.webp" alt="Pranayama Workshop" />
                                    </div>
                                </div>

                                {/* Right Area (Large stack + Nested columns) */}
                                <div className={styles.rightAlbumStack}>
                                    <div className={styles.largeImage}>
                                        <img src="/gallery/photo_album4.webp" alt="Regular Classes" />
                                    </div>
                                    <div className={styles.nestedColumns}>
                                        <div className={styles.nestedCol}>
                                            <div className={styles.imageSmall}>
                                                <img src="/gallery/photo_album6.webp" alt="Diabetes Camp" />
                                            </div>
                                            <div className={styles.imageExtraSmall}>
                                                <img src="/gallery/photo_album9.webp" alt="IBY Classes" />
                                            </div>
                                        </div>
                                        <div className={styles.nestedCol}>
                                            <div className={styles.imageExtraSmall}>
                                                <img src="/gallery/photo_album7.webp" alt="Slide 1" />
                                            </div>
                                            <div className={styles.imageSmall}>
                                                <img src="/gallery/photo_album10.webp" alt="Cardiac Camp" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Newsletter Subscription Section */}
                <section className={styles.newsletterSection}>
                    <div className={styles.newsletterContainer}>
                        <div className={styles.newsletterContent}>
                            {/* Left Side: Form Content */}
                            <div className={styles.formContent}>
                                <div className={styles.textGroup}>
                                    <h2 className={styles.newsletterTitle}>Subscribe to our Free Monthly e-newsletter</h2>
                                    <p className={styles.newsletterSubtext}>
                                        Sign up today Writing copy is time-consuming and difficult. Headlime's artificial intelligence can take your thoughts.
                                    </p>
                                </div>
                                <div className={styles.formGroup}>
                                    <div className={styles.inputWrapper}>
                                        <input
                                            type="email"
                                            placeholder="Enter your email"
                                            className={styles.emailInput}
                                        />
                                        <p className={styles.formDescription}>Weekly newsletter only. No spam, unsubscribe at any time.</p>
                                    </div>
                                    <button className={styles.subscribeBtn}>Subscribe Now</button>
                                </div>
                            </div>

                            {/* Right Side: Magazine Stack */}
                            <div className={styles.magazineStack}>
                                <div className={`${styles.magazine} ${styles.magazineBack}`}>
                                    <img src="/gallery/e-news3.webp" alt="Yogasattva September" />
                                </div>
                                <div className={`${styles.magazine} ${styles.magazineMiddle}`}>
                                    <img src="/gallery/e-news2.webp" alt="Yogasattva August" />
                                </div>
                                <div className={`${styles.magazine} ${styles.magazineFront}`}>
                                    <img src="/gallery/e-news1.webp" alt="Yogasattva April" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
