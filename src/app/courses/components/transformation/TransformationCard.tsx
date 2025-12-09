import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import styles from './styles.module.scss';

const checkpoints = [
    'Some checkpoint about the course',
    'Some checkpoint about the course',
    'Some checkpoint about the course',
    'Some checkpoint about the course',
];

export default function TransformationCard() {
    return (
        <>
            <main>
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
                            {/* MOBILE HEADER (only < 1024px) */}
                            <header className={styles.mobileHeader}>
                                <p className={styles.smalltext}>WHAT’S TRENDING</p>
                                <h1 className={styles.title}>
                                    Engage in 21 day transformation challenge
                                </h1>
                            </header>

                            {/* LEFT – IMAGE */}
                            <div className={styles.leftColumn}>
                                <Image
                                    src="/assets/courses/transformation-1.webp"
                                    alt="Participants attending a session at The Yoga Institute"
                                    fill
                                    className={styles.heroImage}
                                    priority
                                />
                            </div>

                            {/* RIGHT – CONTENT (desktop header + desc + list + button) */}
                            <div className={styles.rightColumn}>
                                {/* DESKTOP HEADER (only ≥ 1024px) */}
                                <header className={styles.heroHeader}>
                                    <p className={styles.smalltext}>WHAT’S TRENDING</p>

                                    <h1 id="courses-heading" className={styles.title}>
                                        Engage in 21 day transformation challenge
                                    </h1>

                                    <p className={styles.description}>
                                        Volunteering is the ultimate solution if you want to give back
                                        to society in a meaningful way. Come, be a part of The Yoga
                                        Institute’s Volunteer Family by working for our social
                                        initiatives or the Institute&apos;s other activities.
                                    </p>
                                </header>

                                {/* DESCRIPTION (visible on mobile as well) */}
                                <p className={styles.descriptionMobile}>
                                    Volunteering is the ultimate solution if you want to give back
                                    to society in a meaningful way. Come, be a part of The Yoga
                                    Institute’s Volunteer Family by working for our social
                                    initiatives or the Institute&apos;s other activities.
                                </p>

                                <div className={styles.checklist}>
                                    {checkpoints.map((point, index) => (
                                        <div key={index} className={styles.checkItem}>
                                            <Image
                                                src="/assets/courses/checkcircle.svg"
                                                alt=""
                                                width={24}
                                                height={24}
                                                className={styles.checkIcon}
                                            />
                                            <p className={styles.checkText}>{point}</p>
                                        </div>
                                    ))}
                                </div>

                                <button className={styles.ctaButton}>View Course Details</button>
                            </div>
                        </div>
                    </section>
                </section>
            </main>
        </>
    );
}
