'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import styles from './Slider.module.scss'

// ✅ API-driven type (same shape as old highlightCourses objects)
type HighlightCourse = {
    id: string | number
    title: string
    description: string
    image: string
    enrollLink: string
    detailsLink: string

    // ✅ NEW (meta text from API mapping)
    startDatesText: string
    startDatesList?: string[]
    languagesText: string
    courseTypeText: string
    durationText: string
}

type Props = {
    courses: HighlightCourse[]
}

const SliderMobile = ({ courses }: Props) => {
    const [isDesktop, setIsDesktop] = useState<boolean>(false)

    useEffect(() => {
        const updateViewport = () => {
            setIsDesktop(window.innerWidth >= 1024)
        }

        updateViewport()
        window.addEventListener('resize', updateViewport)
        return () => window.removeEventListener('resize', updateViewport)
    }, [])

    // ✅ EXACT SAME SETTINGS as old working code
    const highlightSliderSettings = {
        dots: true,
        arrows: false,
        infinite: false,
        speed: 400,
        slidesToShow: isDesktop ? 2 : 1,
        slidesToScroll: 1,
        adaptiveHeight: true,
    }

    // ✅ keep behavior safe (no markup change)
    const highlightCourses = courses ?? []

    return (
        <section
            className={styles.trainingHighlightSection}
            aria-label="Featured Teacher Training Cards"
        >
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
                                                        width={14}
                                                        height={14}
                                                    />
                                                </span>
                                                <span className={styles.metaSingleLine}>
                                                    {course.startDatesList &&
                                                        course.startDatesList.length > 0 ? (
                                                        <>
                                                            Start Dates :{' '}
                                                            <span style={{ fontWeight: 600 }}>
                                                                {course.startDatesList[0]}
                                                            </span>
                                                            {course.startDatesList.length > 1 && (
                                                                <span style={{ fontWeight: 400 }}>
                                                                    {' '}
                                                                    + {course.startDatesList.length - 1} more
                                                                </span>
                                                            )}
                                                        </>
                                                    ) : (
                                                        course.startDatesText
                                                    )}
                                                </span>
                                            </div>

                                            <div className={styles.trainingHighlightMetaItem}>
                                                <span className={styles.metaIconWrapper}>
                                                    <Image
                                                        src="/assets/courses/language.svg"
                                                        alt="Language icon"
                                                        width={14}
                                                        height={14}
                                                    />
                                                </span>
                                                <span className={styles.metaSingleLine}>
                                                    {course.languagesText.split(':')[0]}:&nbsp;
                                                    <span style={{ fontWeight: 600 }}>{course.languagesText.split(':')[1]}</span>
                                                </span>
                                            </div>

                                            <div className={styles.trainingHighlightMetaItem}>
                                                <span className={styles.metaIconWrapper}>
                                                    <Image
                                                        src="/assets/courses/coursetype.svg"
                                                        alt="Course type icon"
                                                        width={14}
                                                        height={14}
                                                    />
                                                </span>
                                                <span className={styles.metaSingleLine}>
                                                    {course.courseTypeText.split(':')[0]}:&nbsp;
                                                    <span style={{ fontWeight: 600 }}>{course.courseTypeText.split(':')[1]}</span>
                                                </span>
                                            </div>

                                            <div className={styles.trainingHighlightMetaItem}>
                                                <span className={styles.metaIconWrapper}>
                                                    <Image
                                                        src="/assets/courses/duration.svg"
                                                        alt="Duration icon"
                                                        width={14}
                                                        height={14}
                                                    />
                                                </span>
                                                <span className={styles.metaSingleLine}>
                                                    {course.durationText.split(':')[0]}:&nbsp;
                                                    <span style={{ fontWeight: 600 }}>{course.durationText.split(/:(.*)/)[1]}</span>
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* RIGHT SIDE IMAGE */}
                                    <div className={styles.trainingHighlightRight}>
                                        <Image
                                            src={course.image}
                                            alt={course.title}
                                            width={124}
                                            height={184}
                                            className={styles.trainingHighlightImage}
                                        />
                                    </div>
                                </div>

                                {/* BOTTOM: buttons (full-width row, same for both cards) */}
                                <div className={styles.trainingHighlightActions}>
                                    <Link
                                        href={course.detailsLink}
                                        className={styles.learnMoreButton}
                                    >
                                        Learn More
                                    </Link>
                                    <Link href={course.enrollLink} className={styles.enrollButton}>
                                        Enroll Now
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

export default SliderMobile
