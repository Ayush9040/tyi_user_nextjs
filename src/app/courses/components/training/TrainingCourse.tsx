'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from './styles.module.scss'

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
const iconBgs = ['#ECF0F3', '#F3E5F5', '#F9FBE7']

// Single banner image (right side + mobile expanded image)
const trainingBanner = '/assets/courses/training-banner.webp'

const trainingItems: TrainingCourseItem[] = [
    {
        id: 1,
        title: 'Basic YTTC - 200 hrs',
        description:
            'An introductory yoga program combining theory, lifestyle experience, and foundational asana training.',
        iconBg: iconBgs[0],
        icon: '/assets/courses/training-1.svg',
        image: trainingBanner,
        imageMobile: trainingBanner,
        link: '/courses',
        buttonText: 'Learn More',
    },
    {
        id: 2,
        title: 'Intermediate YTTC - 300 hrs',
        description:
            'Build on your foundation with deeper asana practice, anatomy, and practical teaching exposure.',
        iconBg: iconBgs[1],
        icon: '/assets/courses/training-2.svg',
        image: trainingBanner,
        imageMobile: trainingBanner,
        link: '/courses',
        buttonText: 'Learn More',
    },
    {
        id: 3,
        title: 'Advanced YTTC - 500 hrs',
        description:
            'Advance your journey with intensive practice, philosophy, and mentorship for professional teachers.',
        iconBg: iconBgs[2],
        icon: '/assets/courses/training-3.svg',
        image: trainingBanner,
        imageMobile: trainingBanner,
        link: '/courses',
        buttonText: 'Learn More',
    },
]

const TrainingCourse = () => {
    const [activeItem, setActiveItem] = useState<number>(trainingItems[0].id)

    const activeOffering =
        trainingItems.find((item) => item.id === activeItem) || trainingItems[0]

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
                        <h2 className={styles.title}>Teacher Training Course</h2>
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

                        {/* Desktop: Accordion Container */}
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
                                <Link href="/courses" className={styles.viewMoreButton}>
                                    <span className={styles.viewMoreText}>View more</span>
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
                        </div>

                        {/* Mobile: View More Link */}
                        <div className={styles.mobileViewMoreContainer}>
                            <Link href="/courses" className={styles.mobileViewMoreButton}>
                                <span className={styles.mobileViewMoreText}>View more</span>
                                <svg
                                    className={styles.chevronIcon}
                                    width="24"
                                    height="24"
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

                        {/* Desktop: Right Side Dynamic Image */}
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
                    </div>
                </div>
            </section>
        </section>
    )
}

export default TrainingCourse
