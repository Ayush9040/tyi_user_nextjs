"use client";
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './styles.module.scss';
import ImageOriginal from 'next/image';
const Image = ImageOriginal as any;


const YogaResearch = () => {
    return (
        <div className={styles.researchContainer}>
            {/* Category Tabs/Cards */}
            {/* <div className={styles.researchTabsWrapper}>
                <div className={styles.researchTabCard}>
                    <span className={styles.researchTabHeading}>Therapeutic Yoga</span>
                </div>
                <div className={styles.researchTabCard}>
                    <span className={styles.researchTabHeading}>Yoga Indology</span>
                </div>
                <div className={styles.researchTabCard}>
                    <span className={styles.researchTabHeading}>Yoga Education</span>
                </div>
                <div className={`${styles.researchTabCard} ${styles.active}`}>
                    <span className={styles.researchTabHeading}>Lifestyle & Mind Research</span>
                </div>
            </div> */}

            {/* Detail Sections */}
            <section className={styles.researchDetailSection}>
                <div className={styles.researchDetailRow}>
                    <div className={styles.researchImageWrapper}>
                        <Image
                            src="/publications/therapeuticyoga.webp"
                            alt="Research on Therapeutic Yoga"
                            width={620}
                            height={430}
                        />
                    </div>
                    <div className={styles.researchTextContent}>
                        <h2 className={styles.researchDetailTitle}>Research on Therapeutic Yoga</h2>
                        <ul className={styles.researchList}>
                            <li>
                                <strong>1951-</strong> Harvard Scientists and UNESCO experts came to the Institute for research on the effects of Yoni Mudra. Harvard scientists and UNESCO experts, Dr. Theresa Browne and Dr. J. B. Milovanovich at The Yoga Institute
                            </li>
                            <li>
                                <strong>1988-</strong> Data from health camps like Yoga for Asthma and Bronchitis, Yoga for Diabetes and Yoga for Orthopaedic conditions were collected. Analysis and results were later published into books.
                            </li>
                            <li>
                                <strong>1993-</strong> Data from health camps for management of stress, psychosomatic and psychogenic diseases published in &apos;Cyclopaedia Yoga Vol. III&apos;.
                            </li>
                            <li>
                                <strong>2012-</strong> Research on &ldquo;Stress Management in Mothers of Students Appearing for Competitive Examinations through Yoga.&rdquo;
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Indology Section - Image on Right */}
            <section className={styles.researchDetailSection}>
                <div className={`${styles.researchDetailRow} `}>
                    <div className={styles.researchTextContent}>
                        <h2 className={styles.researchDetailTitle}>Research on Yoga Indology</h2>
                        <ul className={styles.researchList}>
                            <li>
                                <strong>1987-</strong> Cyclopaedia Yoga Vol. I based on research on Asanas from old texts and 70 years experience. Cyclopaedia Yoga (Volume 1)
                            </li>
                            <li>
                                <strong>2006-</strong> Cyclopaedia Yoga Vol. IV released with special information demystifying Yoga and Mysticism.
                            </li>
                            <li>
                                <strong>2009-</strong> Ph.D thesis on &lsquo;Yoga as Mentioned in the Ancient Upanisads&rsquo; by Dr. Patanjali J. Yogendra.
                            </li>
                        </ul>
                    </div>
                    <div className={styles.researchImageWrapper}>
                        <Image
                            src="/publications/indology.webp"
                            alt="Research on Yoga Indology"
                            width={620}
                            height={430}
                        />
                    </div>
                </div>
            </section>

            {/* Education Section */}
            <section className={styles.researchDetailSection}>
                <div className={styles.researchDetailRow}>
                    <div className={styles.researchImageWrapper}>
                        <Image
                            src="/publications/yogaeducation.webp"
                            alt="Research on Yoga Education"
                            width={620}
                            height={430}
                        />
                    </div>
                    <div className={styles.researchTextContent}>
                        <h2 className={styles.researchDetailTitle}>Research on Yoga Education</h2>
                        <ul className={styles.researchList}>
                            <li>
                                <strong>1989-</strong> Research on Yoga Education published in Cyclopaedia Yoga Vol. II emphasizing on application of Bhavas in daily life.
                            </li>
                            <li>
                                <strong>1991-</strong> NCERT Approval of National Syllabus on Yoga after discussion with Dr. Jayadeva and Smt. Hansaji Yogendra.
                            </li>
                            <li>
                                <strong>2009-</strong> Research on Yoga Way of Life and Bhavas as the basis of an experiment in teaching yoga to BMC school children to evaluate changes in anxiety, self concepts and self control levels of adolescents through the efficacy of yoga education.
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Milestones Section */}
            <section className={styles.milestonesSection}>
                <div className={styles.milestonesHeader}>
                    <h2 className={styles.milestonesTitle}>Research Milestones</h2>
                    <p className={styles.milestonesSubtitle}>Key moments in our 94+ year journey of scientific exploration</p>
                </div>
                <div className={styles.milestonesGrid}>
                    <div className={styles.milestoneCard}>
                        <div className={styles.milestoneImage}>
                            <Image
                                src="/publications/research1.webp"
                                alt="Therapeutic Yoga"
                                width={297}
                                height={173}
                            />
                        </div>
                        <div className={styles.milestoneContent}>
                            <h3>Therapeutic Yoga</h3>
                            <p>Evidence-based protocols for managing chronic conditions and promoting holistic health.</p>
                        </div>
                    </div>
                    <div className={styles.milestoneCard}>
                        <div className={styles.milestoneImage}>
                            <Image
                                src="/publications/research2.webp"
                                alt="Yoga Indology"
                                width={297}
                                height={173}
                            />
                        </div>
                        <div className={styles.milestoneContent}>
                            <h3>Yoga Indology</h3>
                            <p>Preserving and interpreting ancient yogic texts for contemporary understanding and practice.</p>
                        </div>
                    </div>
                    <div className={styles.milestoneCard}>
                        <div className={styles.milestoneImage}>
                            <Image
                                src="/publications/research3.webp"
                                alt="Yoga Education"
                                width={297}
                                height={173}
                            />
                        </div>
                        <div className={styles.milestoneContent}>
                            <h3>Yoga Education</h3>
                            <p>Developing effective teaching methodologies and curriculum for yoga education worldwide.</p>
                        </div>
                    </div>
                    <div className={styles.milestoneCard}>
                        <div className={styles.milestoneImage}>
                            <Image
                                src="/publications/research4.webp"
                                alt="Lifestyle & Mind Research"
                                width={297}
                                height={173}
                            />
                        </div>
                        <div className={styles.milestoneContent}>
                            <h3>Lifestyle & Mind Research</h3>
                            <p>Exploring yoga&apos;s impact on daily living, mental well-being, and sustainable lifestyle choices.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className={styles.researchCta}>
                <div className={styles.researchCtaContainer}>
                    <div className={styles.researchCtaImage}>
                        <Image
                            src="/publications/yogaconvention.webp"
                            alt="Convention"
                            width={261}
                            height={160}
                        />
                    </div>
                    <div className={styles.researchCtaContent}>
                        <div className={styles.researchCtaTextGroup}>
                            <h3 className={styles.researchCtaTitle}>
                                Find out more on the about the nine decades of research work in Yoga conducted at The Yoga Institute at the World Householders’ Yoga Convention.
                            </h3>
                            <p className={styles.researchCtaSubtitle}>
                                Join us on 25th and 26th December 2012 to celebrate the 94th Foundation Day of the Yoga Institute!
                            </p>
                        </div>
                        <div className={styles.researchCtaAction}>
                            <a href="https://www.theyogainstitute.org/events" target="_blank" rel="noopener noreferrer" className={styles.researchCtaLink}>www.theyogainstitute.org/events</a>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="#FF6347" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};


const PublicationsPage = () => {
    const [activeTab, setActiveTab] = useState('journal');

    return (
        <div className={styles.pageWrapper}>
            <Header />

            <main className={styles.mainContent}>
                {/* Hero Section - Show research hero for 'research' tab, default hero otherwise */}
                {activeTab === 'research' ? (
                    <section className={styles.researchHero}>
                        <div className={styles.researchHeroContent}>
                            <span className={styles.researchHeroLabel}>OUR RESEARCH</span>
                            <h1 className={styles.researchHeroTitle}>Research in Yoga</h1>
                            <p className={styles.researchHeroDescription}>
                                With over 94 years of dedicated research, we seamlessly blend ancient yogic traditions with modern scientific methodologies—creating a strong foundation of knowledge that is both timeless and evidence-based.
                            </p>
                        </div>
                    </section>
                ) : (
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
                            <div className={styles.libraryContentRow}>
                                {/* Left: Library Hero Image */}
                                <div className={styles.libraryImageWrapper}>
                                    <Image
                                        src="/publications/libraryherobg.webp"
                                        alt="A Timeless Treasury of Wisdom at The Yoga Institute"
                                        width={712}
                                        height={492}
                                        style={{ borderRadius: '20px', objectFit: 'cover' }}
                                    />
                                </div>

                                {/* Right: Library Details */}
                                <div className={styles.libraryDetails}>
                                    <div className={styles.libraryTextGroup}>
                                        <h2 className={styles.libraryTitle}>A Timeless Treasury of Wisdom at The Yoga Institute</h2>
                                        <div className={styles.libraryDescriptionGroup}>
                                            <p className={styles.libraryOverview}>
                                                A treasure of priceless books. The Yoga Institute contains a magnificent selection of books by famous authors from all domains. It has a wide range of books, from 1000 years old authored books to modern publications. Philosophy, health & wellness, yoga & mind, spirituality, and ancient scriptures are just a few of the categories available in the extensive collection.
                                            </p>
                                            <p className={styles.libraryOverview}>
                                                This rich repository serves as a gateway to profound learning and reflection, supporting students, researchers, and seekers on their journey of self-discovery. Carefully preserved and thoughtfully curated, the collection not only safeguards ancient knowledge but also inspires contemporary understanding, bridging generations through the timeless power of written wisdom.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'library' && (
                            <div className={styles.facilitiesSection}>
                                <div className={styles.facilitiesHeader}>
                                    <h2 className={styles.facilitiesTitle}>Facilities of Library</h2>
                                    <p className={styles.facilitiesSubtitle}>Spaces designed to support learning, practice, and inner growth</p>
                                </div>
                                
                                <div className={styles.facilitiesGrid}>
                                    {[
                                        {
                                            title: "Extensive Book Collection",
                                            description: "Access a wide range of books—from ancient yogic scriptures to modern research and wellness publications.",
                                            image: "/publications/fac1.webp"
                                        },
                                        {
                                            title: "Peaceful Reading Environment",
                                            description: "A quiet, curated library supporting deep study, reflection, and lifelong learning.",
                                            image: "/publications/fac2.webp"
                                        },
                                        {
                                            title: "Research & Learning Support",
                                            description: "Curated resources and materials to support students, teachers, and researchers in their journey.",
                                            image: "/publications/fac3.webp"
                                        },
                                        {
                                            title: "Organized & Easy Access",
                                            description: "Well-structured sections and categorization for quick discovery and seamless browsing.",
                                            image: "/publications/fac4.webp"
                                        }
                                    ].map((facility, idx) => (
                                        <div key={idx} className={styles.facilityCard}>
                                            <div className={styles.facilityImageWrapper}>
                                                <Image
                                                    src={facility.image}
                                                    alt={facility.title}
                                                    width={297}
                                                    height={173}
                                                    style={{ objectFit: 'cover' }}
                                                />
                                            </div>
                                            <div className={styles.facilityContent}>
                                                <h3 className={styles.facilityCardTitle}>{facility.title}</h3>
                                                <p className={styles.facilityCardDescription}>{facility.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Pagination Dots */}
                                <div className={styles.facilitiesDots}>
                                    <div className={`${styles.facilityDot} ${styles.facilityDotActive}`} />
                                    <div className={styles.facilityDot} />
                                    <div className={styles.facilityDot} />
                                    <div className={styles.facilityDot} />
                                </div>
                            </div>
                        )}

                        {activeTab === 'library' && (
                            <div className={styles.gallerySection}>
                                <div className={styles.galleryHeader}>
                                    <h2 className={styles.galleryTitle}>Image Gallery of Library</h2>
                                </div>
                                
                                <div className={styles.galleryContainer}>
                                    <button className={`${styles.galleryNavBtn} ${styles.prevBtn}`} aria-label="Previous image">
                                        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M18.75 22.5L11.25 15L18.75 7.5" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </button>
                                    
                                    <div className={styles.galleryRow}>
                                        {[
                                            "/publications/img1.webp",
                                            "/publications/img2.webp",
                                            "/publications/img3.webp",
                                            "/publications/img4.webp"
                                        ].map((img, idx) => (
                                            <div key={idx} className={styles.galleryCard}>
                                                <Image
                                                    src={img}
                                                    alt={`Library Gallery ${idx + 1}`}
                                                    width={360}
                                                    height={264}
                                                    style={{ borderRadius: '12px', objectFit: 'cover' }}
                                                />
                                            </div>
                                        ))}
                                    </div>

                                    <button className={`${styles.galleryNavBtn} ${styles.nextBtn}`} aria-label="Next image">
                                        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M11.25 22.5L18.75 15L11.25 7.5" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        )}

                        {activeTab === 'library' && (
                            <section className={styles.eLibraryCta}>
                                <div className={styles.eLibraryContainer}>
                                    <div className={styles.eLibraryImageWrapper}>
                                        <Image
                                            src="/publications/e-library.webp"
                                            alt="Step Into Our Digital E-Library"
                                            width={261}
                                            height={160}
                                            style={{ objectFit: 'cover' }}
                                        />
                                    </div>
                                    <div className={styles.eLibraryContent}>
                                        <div className={styles.eLibraryTextGroup}>
                                            <h3 className={styles.eLibraryTitle}>Step Into Our Digital E-Library</h3>
                                            <p className={styles.eLibraryDescription}>
                                                Explore a world of yoga wisdom, research, and timeless knowledge—accessible anytime, from anywhere. Seamlessly dive into curated books, publications, and resources designed to support your learning journey.
                                            </p>
                                        </div>
                                        <div className={styles.eLibraryAction}>
                                            <a href="#" className={styles.eLibraryLink}>Visit Our E-Library</a>
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="#FF6347" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        )}

                        {activeTab === 'research' && (
                            <YogaResearch />
                        )}
                    </div>
                </section>

                {/* Browse Section (Dynamic based on tab) - Hide for research and library as they have their own sections */}
                {activeTab !== 'research' && activeTab !== 'library' && (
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
