import React from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AvailableBatches from './components/AvailableBatches';
import BenefitsSection from './components/BenefitsSection';
import ElevateSection from './components/ElevateSection';
import TestimonialSlider from './components/TestimonialSlider';
import CertificationSection from './components/CertificationSection';
import FAQSection from './components/FAQSection';
import styles from './styles.module.scss';

export default function SubcategoryLandingPage({ params }: { params: { category: string } }) {
    const { category } = params;

    return (
        <main className={styles.subcategoryPage}>
            <Header />

            <section className={styles.heroSection}>
                <div className={styles.heroBackground}>
                    <Image
                        src="/assets/courses/200_landing_desktop.webp"
                        alt="Background Desktop"
                        fill
                        priority
                        className={styles.desktopImage}
                    />
                    <Image
                        src="/assets/courses/200_landing_hero_mobile.webp"
                        alt="Background Mobile"
                        fill
                        priority
                        className={styles.mobileImage}
                    />
                </div>
                <div className={styles.heroContainer}>
                    <div className={styles.heroContent}>
                        <h1 className={styles.categoryTitle}>Became an International Certified Yoga Teacher</h1>
                        <div className={styles.accentLine}></div>
                        <p className={styles.categoryDesc}>
                            Balance your diet effortlessly with TYI's Nutri Diet Clinic From the world's oldest organized yoga centre!
                        </p>
                        <button className={styles.enrollButton}>Enroll Now</button>
                    </div>
                </div>
            </section>

            <section className={styles.whyChooseSection}>
                <div className={styles.container}>
                    <header className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Why Choose {category.replace('-', ' ')}</h2>
                        <p className={styles.sectionSubtitle}>
                            A carefully designed foundation that blends tradition, discipline, and authentic yogic learning.
                        </p>
                    </header>

                    <div className={styles.whyChooseContent}>
                        {/* Left Column */}
                        <div className={styles.benefitColumn}>
                            <div className={styles.benefitCard}>
                                <div className={styles.cardHeader}>
                                    <div className={styles.cardIcon}>
                                        <Image src="/assets/courses/course-card-1.svg" alt="" width={24} height={24} />
                                    </div>
                                    <h3 className={styles.cardTitle}>Internationally Recognised Certification:</h3>
                                </div>
                                <p className={styles.cardDescription}>
                                    Become eligible for Yoga Alliance (RYT 200) and AYUSH-recognised certification, enabling you to teach yoga globally with confidence.
                                </p>
                            </div>
                            <div className={styles.benefitCard}>
                                <div className={styles.cardHeader}>
                                    <div className={styles.cardIcon}>
                                        <Image src="/assets/courses/course-card-2.svg" alt="" width={24} height={24} />
                                    </div>
                                    <h3 className={styles.cardTitle}>Authentic Yogic Lineage:</h3>
                                </div>
                                <p className={styles.cardDescription}>
                                    Learn from the world's oldest organized yoga centre with over 103 years of teaching experience and wisdom.
                                </p>
                            </div>
                        </div>

                        {/* Center Image */}
                        <div className={styles.centerImageWrapper}>
                            <Image
                                src="/assets/courses/buddha.webp"
                                alt="Meditation at Sunrise"
                                fill
                                priority
                            />
                        </div>

                        {/* Right Column */}
                        <div className={styles.benefitColumn}>
                            <div className={styles.benefitCard}>
                                <div className={styles.cardHeader}>
                                    <div className={styles.cardIcon}>
                                        <Image src="/assets/courses/course-card-3.svg" alt="" width={24} height={24} />
                                    </div>
                                    <h3 className={styles.cardTitle}>Comprehensive Curriculum:</h3>
                                </div>
                                <p className={styles.cardDescription}>
                                    Deep dive into Asanas, Pranayamas, Kriyas, and the philosophical foundations of classical Hatha Yoga.
                                </p>
                            </div>
                            <div className={styles.benefitCard}>
                                <div className={styles.cardHeader}>
                                    <div className={styles.cardIcon}>
                                        <Image src="/assets/courses/course-card-4.svg" alt="" width={24} height={24} />
                                    </div>
                                    <h3 className={styles.cardTitle}>Holistic Transformation:</h3>
                                </div>
                                <p className={styles.cardDescription}>
                                    Experience personal growth through a disciplined lifestyle and practical applications of yogic principles in daily life.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <AvailableBatches />

            <BenefitsSection />

            <section className={styles.successSection}>
                <div className={styles.successBackground}>
                    <Image
                        src="/assets/courses/journey_desktop.webp"
                        alt="Success Background Desktop"
                        fill
                        className={styles.desktopBackground}
                    />
                    <Image
                        src="/assets/courses/journey_mobile.webp"
                        alt="Success Background Mobile"
                        fill
                        className={styles.mobileBackground}
                    />
                </div>
                <div className={styles.container}>
                    <h2 className={styles.sectionTitle}>Journey Of Our Success</h2>
                    <div className={styles.statsGrid}>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>2500+</span>
                            <div className={styles.statDivider}></div>
                            <div className={styles.statInfo}>
                                <Image src="/assets/courses/checkcircle.svg" alt="" width={24} height={24} className={styles.statIcon} />
                                <span className={styles.statLabel}>Students Enrolled</span>
                            </div>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>12+</span>
                            <div className={styles.statDivider}></div>
                            <div className={styles.statInfo}>
                                <Image src="/assets/courses/instructors.svg" alt="" width={24} height={24} className={styles.statIcon} />
                                <span className={styles.statLabel}>Years of Teaching</span>
                            </div>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>1900+</span>
                            <div className={styles.statDivider}></div>
                            <div className={styles.statInfo}>
                                <Image src="/assets/courses/course-card-1.svg" alt="" width={24} height={24} className={styles.statIcon} />
                                <span className={styles.statLabel}>Certified Graduates</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <ElevateSection />

            <TestimonialSlider />

            <CertificationSection />

            <FAQSection />

            <Footer />
        </main>
    );
}
