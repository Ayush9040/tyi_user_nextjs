'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import styles from './slider.module.scss'

const highlightCourses = [
    {
        id: 1,
        title:
            '200-Hours Basic YTTC – BTTC 1 Month (Batch 1 Online & On Campus-English',
        description:
            'Comprehensive training to build a strong foundation in yoga teaching.',
        image: '/assets/courses/training-1.webp',
        enrollLink: '/courses',
        detailsLink: '/courses',
    },
    {
        id: 2,
        title:
            '500-Hours Intermediate Yoga Teacher Training Course - ITTC 3 months (Online - English)',
        description:
            'Advanced training deepen practice with in-depth teaching skills.',
        image: '/assets/courses/training-2.webp',
        enrollLink: '/courses',
        detailsLink: '/courses',
    },
    {
        id: 3,
        title: '21-Day Immersive Yoga & Lifestyle Program',
        description:
            'Structured daily practice with guided sessions, satsangs, and lifestyle routines to build consistency.',
        image: '/assets/courses/training-1.webp',
        enrollLink: '/courses',
        detailsLink: '/courses',
    },
    {
        id: 4,
        title: 'Weekend Yoga Detox & Rejuvenation Camp',
        description:
            'Short-format camp focusing on restorative asanas, relaxation, and mindful eating habits.',
        image: '/assets/courses/training-1.webp',
        enrollLink: '/courses',
        detailsLink: '/courses',
    },
]

const TrainingCourse = () => {
    const [isDesktop, setIsDesktop] = useState<boolean>(false)


    useEffect(() => {
        const updateViewport = () => {
            setIsDesktop(window.innerWidth >= 1024)
        }

        updateViewport()
        window.addEventListener('resize', updateViewport)
        return () => window.removeEventListener('resize', updateViewport)
    }, [])

    const highlightSliderSettings = {
        dots: true,
        arrows: false,
        infinite: false,
        speed: 400,
        slidesToShow: isDesktop ? 2 : 1,
        slidesToScroll: 1,
        adaptiveHeight: true,
    }

    return (
        <section className={styles.trainingHighlightSection} aria-label="Featured Teacher Training Cards">
            <div className={styles.trainingHighlightContainer}>
                <Slider {...highlightSliderSettings}>
                    {highlightCourses.map((course) => (
                        <div key={course.id} className={styles.trainingHighlightSlide}>
                            <div className={styles.trainingHighlightCard}>
                                {/* Top: left (text + meta) + right (image) with equal height */}
                                <div className={styles.trainingHighlightTop}>
                                    {/* LEFT SIDE */}
                                    <div className={styles.trainingHighlightLeft}>
                                        <div className={styles.trainingHighlightTextBlock}>
                                            <h3 className={styles.trainingHighlightTitle}>
                                                {course.title}
                                            </h3>
                                            <p className={styles.trainingHighlightDescription}>
                                                {course.description}
                                            </p>
                                        </div>

                                        {/* 4 single-line items in required order */}
                                        <div className={styles.trainingHighlightMetaList}>
                                            <div className={styles.trainingHighlightMetaItem}>
                                                <span className={styles.metaIconWrapper}>
                                                    <Image
                                                        src="/assets/courses/dates.svg"
                                                        alt="Start dates icon"
                                                        width={20}
                                                        height={20}
                                                    />
                                                </span>
                                                <span className={styles.metaSingleLine}>
                                                    Start Dates : 7 Dec + 12 More
                                                </span>
                                            </div>

                                            <div className={styles.trainingHighlightMetaItem}>
                                                <span className={styles.metaIconWrapper}>
                                                    <Image
                                                        src="/assets/courses/language.svg"
                                                        alt="Language icon"
                                                        width={20}
                                                        height={20}
                                                    />
                                                </span>
                                                <span className={styles.metaSingleLine}>
                                                    Language : English
                                                </span>
                                            </div>

                                            <div className={styles.trainingHighlightMetaItem}>
                                                <span className={styles.metaIconWrapper}>
                                                    <Image
                                                        src="/assets/courses/coursetype.svg"
                                                        alt="Course type icon"
                                                        width={20}
                                                        height={20}
                                                    />
                                                </span>
                                                <span className={styles.metaSingleLine}>
                                                    Course Type : Online & On Camps
                                                </span>
                                            </div>

                                            <div className={styles.trainingHighlightMetaItem}>
                                                <span className={styles.metaIconWrapper}>
                                                    <Image
                                                        src="/assets/courses/duration.svg"
                                                        alt="Duration icon"
                                                        width={20}
                                                        height={20}
                                                    />
                                                </span>
                                                <span className={styles.metaSingleLine}>
                                                    Duration : 21 days
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* RIGHT SIDE IMAGE */}
                                    <div className={styles.trainingHighlightRight}>
                                        <Image
                                            src={course.image}
                                            alt={course.title}
                                            width={227}
                                            height={318}
                                            className={styles.trainingHighlightImage}
                                        />
                                    </div>
                                </div>

                                {/* BOTTOM: buttons (full-width row, same for both cards) */}
                                <div className={styles.trainingHighlightActions}>
                                    <Link href={course.enrollLink} className={styles.enrollButton}>
                                        Enroll Now
                                    </Link>
                                    <Link href={course.detailsLink} className={styles.learnMoreButton}>
                                        Learn More
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>
        </section>
    )
}

export default TrainingCourse
