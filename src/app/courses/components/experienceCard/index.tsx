'use client'

import Image from 'next/image'
import styles from './styles.module.scss'

const ExperienceCard = () => {
    return (
        <section className={styles.outerSection}>
            <section className={styles.eventsCard} role="region" aria-label="The Yoga Institute Experience">
                <div className={styles.container}>
                    <div className={styles.header}>
                        <h2 className={styles.title}>The Yoga Institute Experience</h2>

                        <p className={styles.mobileDescription}>
                            These initiatives nurture mindfulness and harmony, inspiring positive change within and beyond your community. Join the experience today!
                        </p>

                        <p className={styles.desktopDescription}>
                            These initiatives nurture mindfulness and harmony, inspiring positive change within and beyond your community. Join the experience today!
                        </p>

                        <a className={styles.exploreMore} href="#" aria-label="Explore more">
                            Explore more <span className={styles.exploreIcon} aria-hidden>↗</span>
                        </a>
                    </div>

                    <div className={styles.experienceCard}>
                        <div className={styles.cardLeft}>
                            <h3 className={styles.cardTitle}>
                                A Transformative Journey of Mind, Body &amp; Breath
                            </h3>

                            <p className={styles.cardDesc}>
                                The journey felt transformative in a very natural way—nothing forced, nothing overwhelming. I began to look forward to each class, not just
                                for the physical practice but for the sense of grounding it brought into my day. The blend of traditional techniques with practical
                                explanations helped me connect more deeply with my breath and body.
                            </p>

                            <div className={styles.person}>
                                <div className={styles.name}>Aarushi M.</div>
                                <div className={styles.domain}>Marketing Professional</div>
                            </div>
                        </div>

                        <div className={styles.cardRight}>
                            <div className={styles.visualWrap}>
                                <div className={styles.circleBg} aria-hidden="true" />

                                {/* Bottom part (clipped inside circle) */}
                                <div className={styles.imageInCircle}>
                                    <Image
                                        src="/assets/courses/experience-1.webp"
                                        alt="Person meditating"
                                        fill
                                        priority
                                        sizes="(max-width: 1023px) 420px, 520px"
                                        className={styles.personImg}
                                    />
                                </div>

                                {/* Top part (head/upper area only, sits above circle) */}
                                <div className={styles.imageAboveCircle} aria-hidden="true">
                                    <Image
                                        src="/assets/courses/experience-1.webp"
                                        alt=""
                                        fill
                                        priority
                                        sizes="(max-width: 1023px) 420px, 520px"
                                        className={styles.personImg}
                                    />
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </section>
    )
}

export default ExperienceCard
