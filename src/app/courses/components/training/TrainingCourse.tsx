'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import styles from './styles.module.scss';
import CourseDetailsButton from '../CourseDetailsButton';
import SliderMobile from './slideMobile/SliderMobile';
import type { CourseBlock, TrainingSection, PrimaryPage, SecondaryPage } from '../../types';

// keep your existing UI palette (style only, not dummy content)
const iconBgs = ['#ECF0F3', '#fdf1ff', '#F9FBE7', '#fbe9e7', '#f1f8e9', '#f1f8e9'];

const ACCORDION_ICON_SRC = '/assets/courses/training-1.svg';

type AccordionItem = {
    id: string;
    title: string;
    description: string;
    iconBg: string;
    iconSrc?: string;      // we’ll use API image as icon if available
    image?: string;        // accordion image (new support)
    link: string;
    buttonText: string;
};

type SliderCard = {
    id: string;
    title: string;
    description: string;
    image: string;
    enrollLink: string;
    detailsLink: string;

    // ✅ required meta fields (API-based)
    startDatesText: string;
    startDatesList?: string[]; // ✅ added for custom rendering
    languagesText: string;
    courseTypeText: string;
    durationText: string;
};

function stripHtml(input: string) {
    return input.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

function normalizeHref(url?: string, slug?: string) {
    if (url && (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('/'))) return url;
    if (slug) return `/courses/${slug}`;
    return '/courses';
}

function pickFirstImage(...candidates: Array<string | undefined>) {
    return candidates.find(Boolean);
}

// ✅ ADDED (needed for meta fields)
function joinNonEmpty(arr?: string[]) {
    return (arr ?? []).map((s) => (s ?? '').trim()).filter(Boolean).join(', ');
}

function mapPrimaryPages(primaryPages: PrimaryPage[] | undefined): AccordionItem[] {
    return (primaryPages ?? []).map((p, idx) => {
        const course = p.courseId;
        const title = p.title || course?.title || '';
        const description = p.description || stripHtml(course?.desc || '') || '';
        const image = pickFirstImage(
            p.image,
            course?.bannerImages?.[0],
            course?.courseCardImages?.[0]
        );
        const iconSrc = p.masterIcon?.image || ACCORDION_ICON_SRC;

        return {
            id: p._id || course?._id || `${idx}`,
            title,
            description,
            iconBg: iconBgs[idx % iconBgs.length],
            iconSrc,
            image,
            link: normalizeHref(p.url, course?.courseSlug),
            buttonText: 'Learn More',
        };
    });
}

function mapSecondaryPages(secondaryPages: SecondaryPage[] | undefined): SliderCard[] {
    return (secondaryPages ?? []).map((s, idx) => {
        const course = s.courseId;
        const title = course?.title || '';
        const description = stripHtml(course?.desc || s.description || '') || '';
        const image = pickFirstImage(
            course?.courseCardImages?.[0],
            course?.bannerImages?.[0],
            '/assets/courses/training-1.webp' // safe fallback to avoid layout breaks
        ) || '';

        const href = normalizeHref(undefined, course?.courseSlug);

        // ✅ meta from API
        const validStartDates = (course?.startDates ?? []).map((s) => (s ?? '').trim()).filter(Boolean);
        const startDatesString = validStartDates.join(', ');
        const languages = joinNonEmpty(course?.languages);
        const courseType = (course?.courseType ?? '').trim();
        const duration = (course?.schedule?.timings ?? '').trim(); // no duration field in response; using timings

        return {
            id: s._id || course?._id || `${idx}`,
            title,
            description,
            image,
            enrollLink: href,
            detailsLink: href,

            startDatesText: validStartDates.length > 0 ? `Start Dates : ${startDatesString}` : 'Start Dates : -',
            startDatesList: validStartDates,
            languagesText: languages ? `Language : ${languages}` : 'Language : -',
            courseTypeText: courseType ? `Course Type : ${courseType}` : 'Course Type : -',
            durationText: duration ? `Duration : ${duration}` : 'Duration : -',
        };
    });
}

export default function TrainingCourse({ block, isFirstTrainingCourse = false }: { block: TrainingSection; isFirstTrainingCourse?: boolean }) {
    const accordionItems = useMemo(() => mapPrimaryPages(block.primaryPages), [block.primaryPages]);
    const sliderCards = useMemo(() => mapSecondaryPages(block.secondaryPages), [block.secondaryPages]);

    const firstId = accordionItems[0]?.id ?? '';
    const [activeItem, setActiveItem] = useState<string>(firstId);
    const [isDesktop, setIsDesktop] = useState<boolean>(false);

    useEffect(() => {
        // reset active item when API loads/changes
        if (firstId) setActiveItem(firstId);
    }, [firstId]);

    const activeOffering =
        accordionItems.find((item) => item.id === activeItem) || accordionItems[0];

    useEffect(() => {
        const updateViewport = () => setIsDesktop(window.innerWidth >= 1024);
        updateViewport();
        window.addEventListener('resize', updateViewport);
        return () => window.removeEventListener('resize', updateViewport);
    }, []);

    const highlightSliderSettings = {
        dots: true,
        arrows: false,
        infinite: true,
        speed: 400,
        slidesToShow: 1,
        slidesToScroll: 1,
        variableWidth: true,
        swipeToSlide: true,
        adaptiveHeight: true,
    };

    if (!accordionItems.length && !sliderCards.length) return null;

    return (
        <section className={`${styles.outerSection} ${!isFirstTrainingCourse && block.secondaryPages && block.secondaryPages.length > 0 ? styles.withoutHindiText : ''}`}>
            <section className={styles.trainingCourse} role="region" aria-label="Training Courses">
                <div className={styles.container}>
                    {/* Header Content */}
                    <div className={styles.header}>
                        <h2 className={styles.title}>{block.title}</h2>
                        <p className={styles.mobileDescription}>{block.subTitle ?? ''}</p>
                        <p className={styles.desktopDescription}>{block.subTitle ?? ''}</p>
                    </div>

                    {/* Main Content: Accordion + Image */}
                    <div className={styles.content}>
                        {/* Mobile: Accordion with Image Inside Cards */}
                        <div className={styles.mobileAccordionContainer}>
                            {accordionItems.map((item, idx) => {
                                const isActive = activeItem === item.id;
                                return (
                                    <div
                                        key={item.id}
                                        className={`${styles.mobileAccordionItem} ${isActive ? styles.mobileAccordionExpanded : styles.mobileAccordionCollapsed
                                            }`}
                                    >
                                        {/* ✅ Image at top - only visible when expanded (from API) */}
                                        {isActive && item.image && (
                                            <div className={styles.mobileCardImageWrapper}>
                                                <Image
                                                    src={item.image}
                                                    alt={item.title}
                                                    width={344}
                                                    height={297}
                                                    className={styles.mobileCardImage}
                                                    priority={idx === 0}
                                                    loading={idx === 0 ? 'eager' : 'lazy'}
                                                />
                                            </div>
                                        )}

                                        {/* Content Section */}
                                        <div className={styles.mobileCardContent}>
                                            <button
                                                className={styles.mobileCardHeader}
                                                onClick={() => setActiveItem(activeItem === item.id ? '' : item.id)}
                                                aria-expanded={isActive}
                                                aria-controls={`mobile-accordion-${item.id}`}
                                            >
                                                <div className={styles.iconTitleRow}>
                                                    <div className={styles.iconWrapper} style={{ backgroundColor: item.iconBg }}>
                                                        {/* ✅ single svg for all items */}
                                                        <Image
                                                            src={item.iconSrc || ACCORDION_ICON_SRC}
                                                            alt=""
                                                            width={24}
                                                            height={24}
                                                            className={styles.iconImage}
                                                            aria-hidden="true"
                                                        />
                                                    </div>
                                                    <h3 className={styles.accordionTitle}>{item.title}</h3>
                                                </div>
                                            </button>

                                            {/* Expanded Content */}
                                            {isActive && item.description && (
                                                <div className={styles.mobileExpandedContent} id={`mobile-accordion-${item.id}`}>
                                                    <p className={styles.accordionDescription}>{item.description}</p>

                                                    <Link href={item.link} className={styles.volunteerLink}>
                                                        <span className={styles.volunteerLinkText}>{item.buttonText || 'Learn more'}</span>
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
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Desktop: Accordion Container */}
                        <div className={styles.accordionContainer}>
                            <div className={styles.accordion}>
                                {accordionItems.map((item) => {
                                    const isActive = activeItem === item.id;
                                    return (
                                        <div
                                            key={item.id}
                                            className={`${styles.accordionItem} ${isActive ? styles.accordionItemExpanded : styles.accordionItemCollapsed
                                                }`}
                                        >
                                            {isActive ? (
                                                <div className={styles.expandedItem}>
                                                    <div className={styles.iconTitleRow}>
                                                        <div className={styles.iconWrapper} style={{ backgroundColor: item.iconBg }}>
                                                            <Image
                                                                src={item.iconSrc || ACCORDION_ICON_SRC}
                                                                alt=""
                                                                width={24}
                                                                height={24}
                                                                className={styles.iconImage}
                                                                aria-hidden="true"
                                                            />
                                                        </div>
                                                        <h3 className={styles.accordionTitle}>{item.title}</h3>
                                                    </div>

                                                    {item.description && (
                                                        <div className={styles.expandedContent}>
                                                            <p className={styles.accordionDescription}>{item.description}</p>

                                                            <Link href={item.link} className={styles.learnMoreLink}>
                                                                <span className={styles.learnMoreText}>{item.buttonText || 'Learn more'}</span>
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
                                                <button className={styles.collapsedItem} onClick={() => setActiveItem(item.id)} aria-expanded="false">
                                                    <div className={styles.iconTitleRow}>
                                                        <div className={styles.iconWrapper} style={{ backgroundColor: item.iconBg }}>
                                                            <Image
                                                                src={item.iconSrc || ACCORDION_ICON_SRC}
                                                                alt=""
                                                                width={24}
                                                                height={24}
                                                                className={styles.iconImage}
                                                                aria-hidden="true"
                                                            />
                                                        </div>
                                                        <h3 className={styles.accordionTitle}>{item.title}</h3>
                                                    </div>
                                                </button>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                            <div className={styles.viewMoreContainer}>
                                <CourseDetailsButton />
                            </div>
                        </div>

                        <div className={styles.mobileViewMoreContainer}>
                            <CourseDetailsButton />
                        </div>

                        {/* Desktop: Right Side Dynamic Image (from active accordion item) */}
                        {activeOffering?.image ? (
                            <div className={styles.desktopImageContainer}>
                                <div className={styles.imageWrapper}>
                                    <Image
                                        src={activeOffering.image}
                                        alt={activeOffering.title}
                                        width={681}
                                        height={420}
                                        className={styles.offeringImage}
                                        priority
                                        loading="eager"
                                        quality={100}
                                        sizes="(min-width: 1024px) 681px, (min-width: 768px) 50vw, 100vw"
                                    />
                                </div>
                            </div>
                        ) : null}
                    </div>
                </div>
            </section>

            {/* ✅ secondaryPages -> slider */}
            <section className={styles.trainingHighlightSection} aria-label="Featured Teacher Training Cards">
                <div className={`${styles.trainingHighlightContainer} ${styles.desktopSlider}`}>
                    <Slider {...highlightSliderSettings}>
                        {sliderCards.map((course) => (
                            <div key={course.id} className={styles.trainingHighlightSlide}>
                                <div className={styles.trainingHighlightCard}>
                                    <div className={styles.trainingHighlightTop}>
                                        <div className={styles.trainingHighlightLeft}>
                                            <div className={styles.trainingHighlightTextBlock}>
                                                <h3 className={styles.trainingHighlightTitle}>{course.title}</h3>
                                                <p className={styles.trainingHighlightDescription}>{course.description}</p>
                                            </div>

                                            {/* ✅ SAME MARKUP, ONLY TEXT COMES FROM API */}
                                            <div className={styles.trainingHighlightMetaList}>
                                                <div className={styles.trainingHighlightMetaItem}>
                                                    <span className={styles.metaIconWrapper}>
                                                        <Image src="/assets/courses/dates.svg" alt="Start dates icon" width={20} height={20} />
                                                    </span>
                                                    <span className={styles.metaSingleLine}>
                                                        {course.startDatesList && course.startDatesList.length > 0 ? (
                                                            <>
                                                                Start Dates :{' '}
                                                                <span style={{ fontWeight: 600 }}>
                                                                    {course.startDatesList.length === 1
                                                                        ? course.startDatesList[0]
                                                                        : `${course.startDatesList[0]} - ${course.startDatesList[course.startDatesList.length - 1]}`
                                                                    }
                                                                </span>
                                                            </>
                                                        ) : (
                                                            course.startDatesText
                                                        )}
                                                    </span>
                                                </div>

                                                <div className={styles.trainingHighlightMetaItem}>
                                                    <span className={styles.metaIconWrapper}>
                                                        <Image src="/assets/courses/language.svg" alt="Language icon" width={20} height={20} />
                                                    </span>
                                                    <span className={styles.metaSingleLine}>{course.languagesText}</span>
                                                </div>

                                                <div className={styles.trainingHighlightMetaItem}>
                                                    <span className={styles.metaIconWrapper}>
                                                        <Image src="/assets/courses/coursetype.svg" alt="Course type icon" width={20} height={20} />
                                                    </span>
                                                    <span className={styles.metaSingleLine}>{course.courseTypeText}</span>
                                                </div>

                                                <div className={styles.trainingHighlightMetaItem}>
                                                    <span className={styles.metaIconWrapper}>
                                                        <Image src="/assets/courses/duration.svg" alt="Duration icon" width={20} height={20} />
                                                    </span>
                                                    <span className={styles.metaSingleLine}>{course.durationText}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className={styles.trainingHighlightRight}>
                                            {course.image ? (
                                                <Image
                                                    src={course.image}
                                                    alt={course.title}
                                                    width={227}
                                                    height={318}
                                                    className={styles.trainingHighlightImage}
                                                />
                                            ) : null}
                                        </div>
                                    </div>

                                    <div className={styles.trainingHighlightActions}>
                                        <Link href={`#`} className={styles.enrollButton}>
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
                    <SliderMobile courses={sliderCards} />
                </div>
            </section>

            {isFirstTrainingCourse && (
                <div className={styles.hindiTextBarWrapper}>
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
                </div>
            )}
        </section>
    );
}
