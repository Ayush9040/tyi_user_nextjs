'use client'

import Image from 'next/image'
import Link from 'next/link'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import styles from './styles.module.scss'

const experiences = [
    {
        id: 1,
        title: 'A Transformative Journey of Mind, Body & Breath',
        desc:
            'The journey felt transformative in a very natural way—nothing forced, nothing overwhelming. I began to look forward to each class, not just for the physical practice but for the sense of grounding it brought into my day. The blend of traditional techniques with practical explanations helped me connect more deeply with my breath and body.',
        name: 'Aarushi M.',
        domain: 'Marketing Professional',
        image: '/assets/courses/experience-1.webp',
    },
    {
        id: 2,
        title: 'Grounded, Calm, and More Present Every Day',
        desc:
            'I noticed a shift in my energy and focus within the first week. The sessions were structured but gentle, and the breathing practices helped me feel calmer and more present in my day-to-day routine.',
        name: 'Rohan K.',
        domain: 'Product Designer',
        image: '/assets/courses/experience-1.webp',
    },
    {
        id: 3,
        title: 'A Practice That Finally Felt Sustainable',
        desc:
            'What I loved most was the simplicity. No pressure, no intensity—just a consistent rhythm that made the practice feel sustainable. It became something I could genuinely maintain.',
        name: 'Meera S.',
        domain: 'Entrepreneur',
        image: '/assets/courses/experience-1.webp',
    },
    {
        id: 4,
        title: 'More Than Asanas — A Real Lifestyle Shift',
        desc:
            'It wasn’t only the movement, but the guidance and explanations that made everything click. I started applying what I learned outside class as well—sleep improved, stress reduced, and I felt lighter.',
        name: 'Kabir N.',
        domain: 'Software Engineer',
        image: '/assets/courses/experience-1.webp',
    },
]

const ExperienceCard = () => {
    const sliderSettings = {
        dots: true,
        arrows: false,
        infinite: false,
        speed: 400,
        slidesToShow: 1, // ✅ one card only on all breakpoints
        slidesToScroll: 1,
        adaptiveHeight: true,
    }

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

                        <Link href="#" className={styles.exploreMoreLink} aria-label="Explore more">
                            <span className={styles.exploreMoreText}>Explore more</span>
                            <Image
                                src="/icons/arrow_tilt.svg"
                                alt="Arrow Right"
                                width={20}
                                height={20}
                                className={styles.chevronIcon}
                                aria-hidden="true"
                            />
                        </Link>
                    </div>

                    {/* ✅ Slider wrapper */}
                    <div className={styles.sliderContainer}>
                        <Slider {...sliderSettings}>
                            {experiences.map((item) => (
                                <div key={item.id} className={styles.slide}>
                                    <div className={styles.experienceCard}>
                                        <div className={styles.cardLeft}>
                                            <h3 className={styles.cardTitle}>{item.title}</h3>

                                            <p className={styles.cardDesc}>{item.desc}</p>

                                            <div className={styles.person}>
                                                <div className={styles.name}>{item.name}</div>
                                                <div className={styles.domain}>{item.domain}</div>
                                            </div>
                                        </div>

                                        <div className={styles.cardRight}>
                                            <div className={styles.visualWrap}>
                                                <div className={styles.circleBg} aria-hidden="true" />

                                                {/* Bottom part (clipped inside circle) */}
                                                <div className={styles.imageInCircle}>
                                                    <Image
                                                        src={item.image}
                                                        alt="Person meditating"
                                                        fill
                                                        priority={item.id === 1}
                                                        sizes="(max-width: 1023px) 420px, 520px"
                                                        className={styles.personImg}
                                                    />
                                                </div>

                                                {/* Top part above circle */}
                                                <div className={styles.imageAboveCircle} aria-hidden="true">
                                                    <Image
                                                        src={item.image}
                                                        alt=""
                                                        fill
                                                        priority={item.id === 1}
                                                        sizes="(max-width: 1023px) 420px, 520px"
                                                        className={styles.personImg}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </Slider>
                    </div>
                </div>
            </section>
            <div className={styles.backToTopWrapper}>
                <button
                    type="button"
                    className={styles.backToTop}
                    aria-label="Back to top"
                    onClick={() => {
                        window.scrollTo({
                            top: 0,
                            behavior: 'smooth',
                        })
                    }}
                >
                    <span className={styles.backToTopCircle} />
                    <span className={styles.backToTopIcon}>
                        <Image
                            src="/assets/courses/back-to-top.svg"
                            alt=""
                            fill
                            aria-hidden
                        />
                    </span>
                </button>
            </div>

        </section>
    )
}

export default ExperienceCard
