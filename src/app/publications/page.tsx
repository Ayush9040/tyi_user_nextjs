"use client";
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './styles.module.scss';
import ImageOriginal from 'next/image';
const Image = ImageOriginal as any;
import YogaResearch from './YogaResearch';


const PublicationsPage = () => {
    const [activeTab, setActiveTab] = useState('journal');

    return (
        <div className={styles.pageWrapper}>
            <Header />

            <main className={styles.mainContent}>
                {/* Hero Section - Hide for Research as it has its own hero */}
                {activeTab !== 'research' && (
                    <section className={styles.heroSection}>
                        <div className={styles.heroContentGroup}>
                            <div className={styles.heroTextFrame}>
                                <span className={styles.heroLabel}>Our Publications</span>
                                <h1 className={styles.heroTitle}>Publishing Research That Shapes the Future</h1>
                                <p className={styles.heroDescription}>
                                    Dedicated to publishing high-quality research, scholarly articles, and thought leadership across disciplines. Committed to advancing academic excellence through rigorous research and peer-reviewed scholarship.
                                </p>
                            </div>
                        </div>
                    </section>
                )}

                {/* Publications Tabs and Content */}
                <section className={`${styles.publicationsBody} ${activeTab === 'research' ? styles.researchBody : ''}`}>
                    <div className={styles.bodyContainer}>
                        {/* Tabs / Category Selector */}
                        <div className={styles.tabsRow}>
                            <div className={styles.tabsWrapper}>
                                <button
                                    className={`${styles.tabCard} ${activeTab === 'journal' ? styles.active : ''}`}
                                    onClick={() => setActiveTab('journal')}
                                    aria-label="Select Yoga and Total Health journal"
                                >
                                    <span className={styles.tabHeading}>Yoga and Total Health</span>
                                </button>
                                <button
                                    className={`${styles.tabCard} ${activeTab === 'yogasattva' ? styles.active : ''}`}
                                    onClick={() => setActiveTab('yogasattva')}
                                    aria-label="Select Yogasattva publication"
                                >
                                    <span className={styles.tabHeading}>Yogasattva</span>
                                </button>
                                <button
                                    className={`${styles.tabCard} ${activeTab === 'library' ? styles.active : ''}`}
                                    onClick={() => setActiveTab('library')}
                                    aria-label="Select Library portal"
                                >
                                    <span className={styles.tabHeading}>Library</span>
                                </button>
                                <button
                                    className={`${styles.tabCard} ${activeTab === 'research' ? styles.active : ''}`}
                                    onClick={() => setActiveTab('research')}
                                    aria-label="Select yoga research"
                                >
                                    <span className={styles.tabHeading}>Yoga Research</span>
                                </button>
                            </div>
                        </div>

                        {/* Journal Content Section */}
                        {activeTab === 'journal' && (
                            <div className={styles.journalContentRow}>
                                {/* Left: Journal Image */}
                                <div className={styles.journalImageWrapper}>
                                    <Image
                                        src="/publications/yogaandtotalhealth.webp"
                                        alt="Yoga and Total Health Journal"
                                        width={410}
                                        height={558}
                                        style={{ borderRadius: '20px', objectFit: 'cover' }}
                                    />
                                </div>

                                {/* Right: Journal Details */}
                                <div className={styles.journalDetails}>
                                    <div className={styles.detailsGroup}>
                                        <h2 className={styles.journalTitle}>Yoga and Total Health</h2>
                                        <p className={styles.journalOverview}>
                                            &apos;Yoga and Total Health&apos; is a monthly journal on the Yogic way of life; first issued in 1933. Edited and published by Smt. Hansaji, the magazine includes inspirational articles by the late Shri Yogendraji, the late Dr. Jayadeva, Smt. Hansaji, news, and other interesting articles by sadhakas, sattvic recipes, humour, and more.
                                        </p>
                                        <h3 className={styles.currentMonth}>March 2026</h3>
                                        <p className={styles.monthHighlights}>
                                            The Yoga Institute is remembering Dr. Jayadeva Yogendra on his eighth death anniversary. In this issue, his article talks about real Sadhana or dedicated practice. Dr. Hansaji directs our attention to the body and the many signals it gives us along with the ability to take happiness into our own hands. Don&apos;t miss a feature on Dharma, the foundation stone of life, or an article on how to &apos;make&apos; more time. Also, AI has taken over many aspects of modern life but can it really imitate it? And what about meeting the same kinds of people again and again, could it be our karmic patterns? These and regular features on the Bhagavad Gita, Yoga Sutra, Yoga Ahara and more guide us through another month of the new year.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'yogasattva' && (
                            <div className={styles.journalContentRow}>
                                {/* Left: Yogasattva Image with Dots */}
                                <div className={styles.journalImageWrapper}>
                                    <Image
                                        src="/publications/yogasattva.webp"
                                        alt="Yogasattva Digital Magazine"
                                        width={410}
                                        height={558}
                                        style={{ borderRadius: '20px', objectFit: 'cover' }}
                                    />
                                    <div className={styles.imageOverlayDots}>
                                        <div className={`${styles.imageDot} ${styles.imageDotActive}`} />
                                        <div className={styles.imageDot} />
                                        <div className={styles.imageDot} />
                                        <div className={styles.imageDot} />
                                    </div>
                                </div>

                                {/* Right: Yogasattva Details */}
                                <div className={styles.journalDetails}>
                                    <div className={styles.detailsGroup}>
                                        <h2 className={styles.journalTitle}>YogaSattva: The Digital Voice of The Yoga Institute</h2>
                                        <div className={styles.paragraphGroup}>
                                            <p className={styles.journalOverview}>
                                                The Yoga Institute, the world&apos;s oldest organized yoga center, is spreading awareness of Yoga worldwide via free subscriptions to YogaSattva. Conceptualised to deliver news and updates of The Yoga Institute in a digital format, it will also have an abundance of scholarly articles on Yoga along with the wisdom of Dr. Jayadeva and Hansaji. YogaSattva adds a new dimension to the world of Yoga in this digital era.
                                            </p>
                                            <p className={styles.journalOverview}>
                                                Through YogaSattva, readers gain deeper insight into the authentic teachings and philosophy that have shaped generations of yoga practitioners. Each edition is thoughtfully curated to inspire mindful living, holistic health, and a balanced approach to modern life, rooted firmly in classical yogic principles.
                                            </p>
                                            <p className={styles.journalOverview}>
                                                YogaSattva also fosters a global community of learners and practitioners who share a common commitment to self-development and inner transformation. By connecting readers with authentic guidance, practical insights, and inspiring stories, it nurtures a deeper understanding of yoga as a way of life rather than merely a practice.
                                            </p>
                                            <p className={styles.journalOverview}>
                                                By offering free digital access to knowledge, YogaSattva bridges tradition and technology, making the timeless wisdom of yoga accessible to seekers across the globe. It serves as a meaningful platform for reflection, learning, and spiritual growth in today&apos;s fast-paced world.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}


                        {activeTab === 'library' && (
                            <div className={styles.journalContentRow}>
                                <div className={styles.journalDetails}>
                                    <h2 className={styles.journalTitle}>Library</h2>
                                    <p className={styles.journalOverview}>Explore our extensive collection of yoga literature and research papers.</p>
                                </div>
                            </div>
                        )}

                        {activeTab === 'research' && (
                            <YogaResearch />
                        )}
                    </div>
                </section>

                {/* Browse Section (Dynamic based on tab) - Hide for research as it has its own sections */}
                {activeTab !== 'research' && (
                    <section className={styles.browseSection}>
                        <div className={styles.browseContainer}>
                            {/* Header with Title and Filter */}
                            <div className={styles.browseHeader}>
                                <h2 className={styles.browseTitle}>
                                    {activeTab === 'yogasattva' ? 'Browse by Year' : 'Browse by Month'}
                                </h2>
                                <div className={styles.monthFilter}>
                                    {activeTab === 'yogasattva' ? (
                                        ['2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017'].map((year, idx) => (
                                            <React.Fragment key={year}>
                                                <span className={`${styles.monthItem} ${year === '2025' ? styles.activeMonth : ''}`}>
                                                    {year}
                                                </span>
                                                {idx < 9 && <div className={styles.monthDivider} />}
                                            </React.Fragment>
                                        ))
                                    ) : (
                                        ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'].map((month, idx) => (
                                            <React.Fragment key={month}>
                                                <span className={`${styles.monthItem} ${month === 'Mar' ? styles.activeMonth : ''}`}>
                                                    {month}
                                                </span>
                                                {idx < 9 && <div className={styles.monthDivider} />}
                                            </React.Fragment>
                                        ))
                                    )}
                                </div>
                            </div>

                            {/* Slider Grid */}
                            <div className={styles.browseSliderWrapper}>
                                <div className={styles.browseSlider}>
                                    {activeTab === 'yogasattva' ? (
                                        ['yoga1.webp', 'yoga2.webp', 'yoga3.webp', 'yoga4.webp', 'yoga5.webp'].map((img, idx) => (
                                            <div key={idx} className={styles.sliderCard}>
                                                <Image
                                                    src={`/publications/${img}`}
                                                    alt={`Yogasattva Issue ${idx}`}
                                                    width={270}
                                                    height={400}
                                                    style={{ borderRadius: '8px', objectFit: 'cover' }}
                                                />
                                            </div>
                                        ))
                                    ) : (
                                        [1, 2, 3, 4, 5].map((item) => (
                                            <div key={item} className={styles.sliderCard}>
                                                <Image
                                                    src="/publications/browsebymonth.webp"
                                                    alt={`Journal issue ${item}`}
                                                    width={270}
                                                    height={400}
                                                    style={{ borderRadius: '8px', objectFit: 'cover' }}
                                                />
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>

                            {/* Pagination Dots */}
                            <div className={styles.browseDots}>
                                <div className={`${styles.dot} ${styles.activeDot}`} />
                                <div className={styles.dot} />
                                <div className={styles.dot} />
                                <div className={styles.dot} />
                            </div>
                        </div>
                    </section>
                )}

                {/* Newsletter CTA Section (Moved after Browse) */}
                {activeTab === 'yogasattva' && (
                    <div className={styles.newsletterCtaSection}>
                        <div className={styles.newsletterCtaCard}>
                            <div className={styles.ctaLeft}>
                                <h2 className={styles.ctaTitle}>Subscribe to our Free Monthly e-newsletter</h2>
                                <p className={styles.ctaDescription}>
                                    Sign up today! Gain access to exclusive yogic wisdom, news, and updates delivered directly to your inbox. Stay connected with the global Yoga Institute community.
                                </p>
                                <div className={styles.ctaFormGroup}>
                                    <div className={styles.ctaInputWrapper}>
                                        <input
                                            type="email"
                                            placeholder="Enter your email"
                                            className={styles.ctaInput}
                                        />
                                        <span className={styles.ctaInputHint}>Weekly newsletter only. No spam, unsubscribe at any time.</span>
                                    </div>
                                    <button className={styles.ctaButton}>Subscribe Now</button>
                                </div>
                            </div>
                            <div className={styles.ctaRight}>
                                <div className={styles.stackedImages}>
                                    <Image src="/publications/e-newsletter.webp" alt="Newsletter" width={209} height={274} className={`${styles.stackedImg} ${styles.img1}`} />
                                    {/* <Image src="/publications/e-newsletter.webp" alt="Newsletter" width={209} height={274} className={`${styles.stackedImg} ${styles.img2}`} />
                                    <Image src="/publications/e-newsletter.webp" alt="Newsletter" width={209} height={274} className={`${styles.stackedImg} ${styles.img3}`} /> */}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Benefits Section (Show only for journal tab) */}
                {activeTab === 'journal' && (
                    <section className={styles.benefitsSection}>
                        <div className={styles.benefitsContainer}>
                            <div className={styles.benefitsHeader}>
                                <h2 className={styles.benefitsTitle}>Benefits of Yoga and Total Health</h2>
                                <p className={styles.benefitsSubtitle}>
                                    A trusted source of wisdom that nurtures the mind, body, and spirit through authentic yogic knowledge.
                                </p>
                            </div>

                            <div className={styles.benefitsGrid}>
                                {[
                                    {
                                        title: "Holistic Well-being",
                                        description: "Supports overall well-being by nurturing the mind, strengthening the body, and promoting emotional balance for healthier, harmonious life."
                                    },
                                    {
                                        title: "Authentic Yogic Wisdom",
                                        description: "Deeply rooted in traditional yogic teachings and philosophy, offering timeless wisdom for modern living."
                                    },
                                    {
                                        title: "Practical Everyday Guidance",
                                        description: "Provides simple and practical techniques that can be easily integrated into daily life to improve overall well-being."
                                    },
                                    {
                                        title: "Mental Clarity & Focus",
                                        description: "Enhances self-awareness and cultivates inner stability to support a calm, focused, and balanced state of mind."
                                    },
                                    {
                                        title: "Inspiration for Mindful Living",
                                        description: "Shares stories and insights that encourage mindful living and a more conscious approach to everyday life."
                                    },
                                    {
                                        title: "Continuous Learning",
                                        description: "Encourages continuous growth through expert-led knowledge, helping you deepen your understanding and practice over time."
                                    }
                                ].map((benefit, idx) => (
                                    <div key={idx} className={styles.benefitCard}>
                                        <div className={styles.cardHeader}>
                                            <div className={styles.iconWrapper}>
                                                <Image
                                                    src="/publications/icons/benefitsofyoga.svg"
                                                    alt={benefit.title}
                                                    width={24}
                                                    height={24}
                                                />
                                            </div>
                                            <h3 className={styles.cardTitle}>{benefit.title}</h3>
                                        </div>
                                        <p className={styles.cardDescription}>{benefit.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* Subscription Section (Show only for journal tab) */}
                {activeTab === 'journal' && (
                    <section className={styles.subscriptionSection}>
                        <div className={styles.subscriptionContainer}>
                            <h2 className={styles.subscriptionTitle}>
                                To subscribe to &lsquo;Yoga &amp; Total Health Monthly Magazine&rsquo; click here.
                            </h2>

                            <div className={styles.pillRow}>
                                <button className={styles.pillButton}>
                                    <span className={styles.pillText}>Subscribe Now (E-Mag)</span>
                                </button>
                                <button className={styles.pillButton}>
                                    <span className={styles.pillText}>Hard Copy (India)</span>
                                </button>
                                <button className={styles.pillButton}>
                                    <span className={styles.pillText}>Hard Copy (International)</span>
                                </button>
                            </div>

                            <div className={styles.subscriptionFooter}>
                                <p className={styles.footerInfo}>
                                    For complaints or non-receipt of journal, write to &ndash; <span className={styles.email}>bookstore@theyogainstitute.org</span>
                                </p>
                                <p className={styles.footerInfo}>
                                    For Letters to the Editor, contributing articles and photographs, write to &ndash; <span className={styles.email}>yogatotalhealth@theyogainstitute.org</span>
                                </p>
                            </div>
                        </div>
                    </section>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default PublicationsPage;
