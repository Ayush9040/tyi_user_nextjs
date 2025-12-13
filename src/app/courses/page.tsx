import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import styles from './styles.module.scss';
import ChooseCards from './components/choose/ChooseCard';
import TransformationCard from './components/transformation/TransformationCard';
import TrainingCourse from './components/training/TrainingCourse';
import TrainingCourseReversed from './components/trainingcourse-reversed/TrainingCourse';
import CourseCertificates from './components/courseCertificates';
import EventsCard from './components/events';
import ExperienceCard from './components/experienceCard';

export default function CoursesPage() {
    return (
        <main>
            <Header />

            <section
                id="courses"
                className={styles.outerSection}
                aria-labelledby="courses-heading"
            >
                <section
                    className={styles.coursesHero}
                    role="region"
                    aria-label="Courses at The Yoga Institute"
                >
                    <div className={styles.container}>
                        {/* LEFT COLUMN (UNCHANGED) */}
                        <div className={styles.leftColumn}>
                            <header className={styles.heroHeader}>
                                <h1 id="courses-heading" className={styles.title}>
                                    Begin Your Journey to a Healthier, Calmer You
                                </h1>
                                <p className={styles.description}>
                                    Every course has been designed to deliver organic and holistic
                                    results by incorporating 103 years of legacy, research, and
                                    knowledge. Choose now from our innumerable courses to get
                                    started on your journey of transformation!
                                </p>
                            </header>

                            <div className={styles.heroActions}>
                                <button type="button" className={styles.ctaButton}>
                                    Explore Courses
                                </button>
                            </div>

                            <section
                                className={styles.statsRow}
                                aria-label="Institute key statistics"
                            >
                                <div className={styles.statItem}>
                                    <div className={styles.statNumber}>100+</div>
                                    <div className={styles.statLabel}>Years Legacy</div>
                                </div>

                                <div className={styles.statItem}>
                                    <div className={styles.statNumber}>10M+</div>
                                    <div className={styles.statLabel}>Live Impacted</div>
                                </div>

                                <div className={styles.statItem}>
                                    <div className={styles.statNumber}>50+</div>
                                    <div className={styles.statLabel}>Countries</div>
                                </div>
                            </section>
                        </div>

                        {/* RIGHT COLUMN – OVERLAPPING IMAGES */}
                        <aside
                            className={styles.rightColumn}
                            aria-label="People practicing yoga and meditation"
                        >
                            <div className={styles.heroImageStack}>
                                {/* TOP BIG IMAGE */}
                                <figure className={styles.heroImageMain}>
                                    <Image
                                        src="/assets/courses/hero-1.webp"
                                        alt="Meditation close-up in yoga class"
                                        fill
                                        priority
                                        sizes="(min-width: 1024px) 520px, 100vw"
                                    />
                                </figure>

                                {/* BOTTOM OVERLAPPING IMAGES */}
                                <div className={styles.heroImageBottomRow}>
                                    <figure
                                        className={`${styles.heroImageSmall} ${styles.heroImageSmallLeft}`}
                                    >
                                        <Image
                                            src="/assets/courses/hero-2.webp"
                                            alt="Group yoga session"
                                            fill
                                            sizes="(min-width: 1024px) 320px, 50vw"
                                        />
                                    </figure>

                                    <figure
                                        className={`${styles.heroImageSmall} ${styles.heroImageSmallRight}`}
                                    >
                                        <Image
                                            src="/assets/courses/hero-3.webp"
                                            alt="People meditating in a studio"
                                            fill
                                            sizes="(min-width: 1024px) 320px, 50vw"
                                        />
                                    </figure>
                                </div>
                            </div>
                        </aside>
                    </div>
                </section>
            </section>

            <ChooseCards />

            <TransformationCard />

            <TrainingCourse />

            <TrainingCourseReversed />

            <EventsCard />

            <CourseCertificates />

            <ExperienceCard />

            <Footer />
        </main>
    );
}
