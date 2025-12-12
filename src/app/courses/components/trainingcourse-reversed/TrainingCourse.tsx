'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import styles from './styles.module.scss'
import CourseDetailsButton from '../CourseDetailsButton'
import SliderMobile from './slideMobile/SliderMobile'

type TrainingCourseItem = {
    id: number
    title: string
    description: string
    iconBg: string
    icon: string
    image: string
    imageMobile: string
    link: string
    buttonText: string
}

// Icon background colors
const iconBgs = ['#ecf0f3', '#fdf1ff', '##f9fbe7', '#fbe9e7', '#f1f8e9', '#f1f8e9']

// Single banner image (right side + mobile expanded image)
const trainingBanner = '/assets/courses/certificate-banner.webp'

const trainingItems: TrainingCourseItem[] = [
    {
        id: 1,
        title: 'Yoga Therapy',
        description:
            'An introductory yoga program combining theory, lifestyle experience, and foundational asana training.',
        iconBg: iconBgs[0],
        icon: '/assets/courses/course-card-1.svg',
        image: trainingBanner,
        imageMobile: trainingBanner,
        link: '/courses',
        buttonText: 'Learn More',
    },
    {
        id: 2,
        title: 'Yoga For Cancer',
        description:
            'Build on your foundation with deeper asana practice, anatomy, and practical teaching exposure.',
        iconBg: iconBgs[1],
        icon: '/assets/courses/course-card-2.svg',
        image: trainingBanner,
        imageMobile: trainingBanner,
        link: '/courses',
        buttonText: 'Learn More',
    },
    {
        id: 3,
        title: 'Yoga For Lung Cancer',
        description:
            'Advance your journey with intensive practice, philosophy, and mentorship for professional teachers.',
        iconBg: iconBgs[2],
        icon: '/assets/courses/course-card-3.svg',
        image: trainingBanner,
        imageMobile: trainingBanner,
        link: '/courses',
        buttonText: 'Learn More',
    },
    {
        id: 4,
        title: 'Advanced Pranyama Techniques',
        description:
            'Advance your journey with intensive practice, philosophy, and mentorship for professional teachers.',
        iconBg: iconBgs[2],
        icon: '/assets/courses/course-card-4.svg',
        image: trainingBanner,
        imageMobile: trainingBanner,
        link: '/courses',
        buttonText: 'Learn More',
    },
    {
        id: 5,
        title: 'Applied Nurtrition and Dietics',
        description:
            'Advance your journey with intensive practice, philosophy, and mentorship for professional teachers.',
        iconBg: iconBgs[2],
        icon: '/assets/courses/course-card-5.svg',
        image: trainingBanner,
        imageMobile: trainingBanner,
        link: '/courses',
        buttonText: 'Learn More',
    },
    {
        id: 6,
        title: 'Yoga Psychotherapy and Counselling',
        description:
            'Advance your journey with intensive practice, philosophy, and mentorship for professional teachers.',
        iconBg: iconBgs[2],
        icon: '/assets/courses/course-card-6.svg',
        image: trainingBanner,
        imageMobile: trainingBanner,
        link: '/courses',
        buttonText: 'Learn More',
    },
]

const highlightCourses = [
    {
        id: 1,
        title:
            'Certificate Yoga Therapy Course - Online & On Campus',
        description:
            'Comprehensive training to build a strong foundation in yoga teaching.',
        image: '/assets/courses/certificate-card-1.webp',
        enrollLink: '/courses',
        detailsLink: '/courses',
    },
    {
        id: 2,
        title:
            'Certificate Program on Yoga for Lung Cancer - Online',
        description:
            'Advanced training deepen practice with in-depth teaching skills.',
        image: '/assets/courses/certificate-card-2.webp',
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
    const [activeItem, setActiveItem] = useState<number>(trainingItems[0].id)
    const [isDesktop, setIsDesktop] = useState<boolean>(false)

    const activeOffering =
        trainingItems.find((item) => item.id === activeItem) || trainingItems[0]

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
        infinite: true,
        speed: 400,

        // ✅ variable width needs slidesToShow = 1
        slidesToShow: 1,
        slidesToScroll: 1,

        // ✅ key options
        variableWidth: true,
        swipeToSlide: true,
        adaptiveHeight: true,
    }

    return (
        <section className={styles.outerSection}>
            <section
                className={styles.trainingCourse}
                role="region"
                aria-label="Training Courses"
            >
                <div className={styles.container}>
                    {/* Header Content */}
                    <div className={styles.header}>
                        <h2 className={styles.title}>Special Certification Course</h2>
                        <p className={styles.mobileDescription}>
                            Volunteering is the ultimate solution if you want to give back to
                            society in a meaningful way. Come, be a part of The Yoga
                            Institute’s Volunteer Family by working for our social initiatives
                            or the Institute&apos;s other activities.
                        </p>
                        <p className={styles.desktopDescription}>
                            Volunteering is the ultimate solution if you want to give back to
                            society in a meaningful way. Come, be a part of The Yoga
                            Institute’s Volunteer Family by working for our social initiatives
                            or the Institute&apos;s other activities.
                        </p>
                    </div>

                    {/* Main Content: Accordion + Image */}
                    <div className={styles.content}>
                        {/* Mobile: Accordion with Image Inside Cards */}
                        <div className={styles.mobileAccordionContainer}>
                            {trainingItems.map((item) => {
                                const isActive = activeItem === item.id
                                return (
                                    <div
                                        key={item.id}
                                        className={`${styles.mobileAccordionItem} ${isActive
                                            ? styles.mobileAccordionExpanded
                                            : styles.mobileAccordionCollapsed
                                            }`}
                                    >
                                        {/* Image at top - only visible when expanded */}
                                        {isActive && (
                                            <div className={styles.mobileCardImageWrapper}>
                                                <Image
                                                    src={item.imageMobile}
                                                    alt={item.title}
                                                    width={344}
                                                    height={297}
                                                    className={styles.mobileCardImage}
                                                    priority={item.id === trainingItems[0]?.id}
                                                    loading={
                                                        item.id === trainingItems[0]?.id
                                                            ? 'eager'
                                                            : 'lazy'
                                                    }
                                                />
                                            </div>
                                        )}

                                        {/* Content Section */}
                                        <div className={styles.mobileCardContent}>
                                            <button
                                                className={styles.mobileCardHeader}
                                                onClick={() =>
                                                    setActiveItem(
                                                        activeItem === item.id ? 0 : item.id,
                                                    )
                                                }
                                                aria-expanded={isActive}
                                                aria-controls={`mobile-accordion-${item.id}`}
                                            >
                                                <div className={styles.iconTitleRow}>
                                                    <div
                                                        className={styles.iconWrapper}
                                                        style={{ backgroundColor: item.iconBg }}
                                                    >
                                                        <Image
                                                            src={item.icon}
                                                            alt=""
                                                            width={24}
                                                            height={24}
                                                            className={styles.iconImage}
                                                            aria-hidden="true"
                                                        />
                                                    </div>
                                                    <h3 className={styles.accordionTitle}>
                                                        {item.title}
                                                    </h3>
                                                </div>
                                            </button>

                                            {/* Expanded Content */}
                                            {isActive && item.description && (
                                                <div
                                                    className={styles.mobileExpandedContent}
                                                    id={`mobile-accordion-${item.id}`}
                                                >
                                                    <p className={styles.accordionDescription}>
                                                        {item.description}
                                                    </p>
                                                    {(item.buttonText || item.description) && (
                                                        <Link
                                                            href={item.link}
                                                            className={styles.volunteerLink}
                                                        >
                                                            <span className={styles.volunteerLinkText}>
                                                                {item.buttonText || 'Learn more'}
                                                            </span>
                                                            <svg
                                                                className={styles.chevronIcon}
                                                                width="16"
                                                                height="16"
                                                                viewBox="0 0 20 20"
                                                                fill="none"
                                                                xmlns="http://www.w3.org/2000/svg"
                                                                aria-hidden="true"
                                                            >
                                                                <path
                                                                    d="M7.5 5L12.5 10L7.5 15"
                                                                    stroke="currentColor"
                                                                    strokeWidth="2"
                                                                    strokeLinecap="round"
                                                                    strokeLinejoin="round"
                                                                />
                                                            </svg>
                                                        </Link>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        {/* Desktop: Right Side Dynamic Image (Swapped to Left) */}
                        {activeOffering && (
                            <div className={styles.desktopImageContainer}>
                                <div className={styles.imageWrapper}>
                                    <Image
                                        src={activeOffering.image}
                                        alt={activeOffering.title}
                                        width={681}
                                        height={420}
                                        className={styles.offeringImage}
                                        priority={true}
                                        loading="eager"
                                    />
                                </div>
                            </div>
                        )}

                        {/* Desktop: Accordion Container (Swapped to Right) */}
                        <div className={styles.accordionContainer}>
                            <div className={styles.accordion}>
                                {trainingItems.map((item) => {
                                    const isActive = activeItem === item.id
                                    return (
                                        <div
                                            key={item.id}
                                            className={`${styles.accordionItem} ${isActive
                                                ? styles.accordionItemExpanded
                                                : styles.accordionItemCollapsed
                                                }`}
                                        >
                                            {isActive ? (
                                                <div className={styles.expandedItem}>
                                                    <div className={styles.iconTitleRow}>
                                                        <div
                                                            className={styles.iconWrapper}
                                                            style={{ backgroundColor: item.iconBg }}
                                                        >
                                                            <Image
                                                                src={item.icon}
                                                                alt=""
                                                                width={24}
                                                                height={24}
                                                                className={styles.iconImage}
                                                                aria-hidden="true"
                                                            />
                                                        </div>
                                                        <h3 className={styles.accordionTitle}>
                                                            {item.title}
                                                        </h3>
                                                    </div>
                                                    {item.description && (
                                                        <div className={styles.expandedContent}>
                                                            <p className={styles.accordionDescription}>
                                                                {item.description}
                                                            </p>
                                                            <Link
                                                                href={item.link}
                                                                className={styles.learnMoreLink}
                                                            >
                                                                <span className={styles.learnMoreText}>
                                                                    {item.buttonText || 'Learn more'}
                                                                </span>
                                                                <svg
                                                                    className={styles.chevronIcon}
                                                                    width="20"
                                                                    height="20"
                                                                    viewBox="0 0 20 20"
                                                                    fill="none"
                                                                    xmlns="http://www.w3.org/2000/svg"
                                                                    aria-hidden="true"
                                                                >
                                                                    <path
                                                                        d="M7.5 5L12.5 10L7.5 15"
                                                                        stroke="currentColor"
                                                                        strokeWidth="2"
                                                                        strokeLinecap="round"
                                                                        strokeLinejoin="round"
                                                                    />
                                                                </svg>
                                                            </Link>
                                                        </div>
                                                    )}
                                                </div>
                                            ) : (
                                                <button
                                                    className={styles.collapsedItem}
                                                    onClick={() => setActiveItem(item.id)}
                                                    aria-expanded="false"
                                                >
                                                    <div className={styles.iconTitleRow}>
                                                        <div
                                                            className={styles.iconWrapper}
                                                            style={{ backgroundColor: item.iconBg }}
                                                        >
                                                            <Image
                                                                src={item.icon}
                                                                alt=""
                                                                width={24}
                                                                height={24}
                                                                className={styles.iconImage}
                                                                aria-hidden="true"
                                                            />
                                                        </div>
                                                        <h3 className={styles.accordionTitle}>
                                                            {item.title}
                                                        </h3>
                                                    </div>
                                                </button>
                                            )}
                                        </div>
                                    )
                                })}
                            </div>

                            {/* View More Button */}
                            <div className={styles.viewMoreContainer}>
                                <CourseDetailsButton />
                            </div>
                        </div>

                        {/* Mobile: View More Link */}
                        <div className={styles.mobileViewMoreContainer}>
                            <CourseDetailsButton />
                        </div>
                    </div>
                </div>
            </section>
            <section className={styles.trainingHighlightSection} aria-label="Featured Teacher Training Cards">
                <div className={`${styles.trainingHighlightContainer} ${styles.desktopSlider}`}>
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
                <div className={styles.mobileSlider}>
                    <SliderMobile />
                </div>
            </section>
            <div className={styles.hindiTextBar}>
                <Image
                    src="/assets/courses/hindi-text.svg"
                    alt="Hindi decorative text"
                    width={280}
                    height={74}
                    className={styles.hindiTextImage}
                    priority
                />
            </div>

        </section>
    )
}

export default TrainingCourse
