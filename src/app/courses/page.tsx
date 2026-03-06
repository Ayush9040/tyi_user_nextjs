import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import styles from './styles.module.scss';
import ChooseCards from './components/choose/ChooseCard';
import CourseCertificates from './components/courseCertificates';
import ExperienceCard from './components/experienceCard';
// import fs from 'fs';
// ✅ NEW: client renderer that fetches API and alternates TrainingCourse layouts
import CoursesTrainingSections from './components/training/CoursesTrainingSections';
import { ApiCourseListResponse } from './types';

const fetchCourses = async (): Promise<ApiCourseListResponse | undefined> => {
    try {
        const response = await fetch(
            'https://tyi-test.theyogainstitute.org/cms-redis-api/v1/courseList/user/courses',
            { cache: 'no-store' }
        );
        const data = await response.json();
        // fs.writeFileSync('./public/api-response.json', JSON.stringify(data, null, 2));
        // http://localhost:3000/api-response.json
        return data;
    } catch (error) {
        console.error('Error fetching courses:', error);
    }
};

export default async function CoursesPage() {
    const res = await fetchCourses();
    const blocks = res?.data ? [...res.data].sort((a, b) => a.order - b.order) : [];

    return (
        <main className={styles.mainWrapper}>
            <div className={styles.maxWidthContainer}>
                <Header />

                <section id="courses" className={styles.outerSection} aria-labelledby="courses-heading">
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

                                <section className={styles.statsRow} aria-label="Institute key statistics">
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
                            <aside className={styles.rightColumn} aria-label="People practicing yoga and meditation">
                                <div className={styles.heroImageStack}>
                                    <figure className={styles.heroImageMain}>
                                        <Image
                                            src="/assets/courses/hero-1.webp"
                                            alt="Meditation close-up in yoga class"
                                            fill
                                            priority
                                            sizes="(min-width: 1024px) 520px, 100vw"
                                        />
                                    </figure>

                                    <div className={styles.heroImageBottomRow}>
                                        <figure className={`${styles.heroImageSmall} ${styles.heroImageSmallLeft}`}>
                                            <Image
                                                src="/assets/courses/hero-2.webp"
                                                alt="Group yoga session"
                                                fill
                                                sizes="(min-width: 1024px) 320px, 50vw"
                                            />
                                        </figure>

                                        <figure className={`${styles.heroImageSmall} ${styles.heroImageSmallRight}`}>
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

                {/* ✅ REPLACED:
          <TrainingCourse />
          <TrainingCourseReversed />
         ✅ Now rendered from API, alternating layouts based on API item count
      */}
                <CoursesTrainingSections blocks={blocks} />

                <CourseCertificates />
                <ExperienceCard />
                <Footer />
            </div>
        </main>
    );
}

