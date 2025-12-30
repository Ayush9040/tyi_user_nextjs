'use client'

import { useEffect, useState, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import styles from './styles.module.scss'

import { EventsSection } from '../../types';

interface EventsCardProps {
    data: EventsSection;
}

interface CardItemProps {
    item: any;
    course: any;
    imageSrc: string;
    title: string;
    desc: string;
    type: string;
    id: string;
    upcomingDates: string;
    everyText: string;
}

const CardItem = ({ item, course, imageSrc, title, desc, type, id, upcomingDates, everyText }: CardItemProps) => {
    const titleRef = useRef<HTMLHeadingElement>(null);
    const [isTwoLineTitle, setIsTwoLineTitle] = useState(false);

    useEffect(() => {
        const checkTitleLines = () => {
            if (titleRef.current) {
                // Use a small timeout to ensure DOM is fully rendered
                setTimeout(() => {
                    if (titleRef.current) {
                        const lineHeight = parseFloat(getComputedStyle(titleRef.current).lineHeight);
                        const height = titleRef.current.getBoundingClientRect().height;
                        // If height is greater than 1.5x line height, it's likely two lines
                        // Single line should be ~23px, two lines should be ~46px
                        setIsTwoLineTitle(height > lineHeight * 1.5);
                    }
                }, 0);
            }
        };

        checkTitleLines();
        const resizeHandler = () => checkTitleLines();
        window.addEventListener('resize', resizeHandler);
        return () => window.removeEventListener('resize', resizeHandler);
    }, [title]);

    return (
        <div className={styles.eventsSlide}>
            <article className={styles.card}>
                <div className={styles.imageWrap}>
                    <Image
                        src={imageSrc}
                        alt={title}
                        width={305}
                        height={218}
                        className={styles.cardImage}
                    />
                    <span className={styles.badge}>{type}</span>
                </div>

                <div className={`${styles.cardBody} ${isTwoLineTitle ? styles.cardBodyTwoLine : styles.cardBodySingleLine}`}>
                    <h3 ref={titleRef} className={styles.cardTitle}>{title}</h3>
                    <p className={styles.cardDesc} dangerouslySetInnerHTML={{ __html: desc }}></p>

                    <p className={styles.upcomingText}>
                        Upcoming Dates : <span>{upcomingDates}</span>
                    </p>

                    <p className={styles.everyText}>{everyText}</p>

                    <div className={styles.cardActions}>
                        <Link
                            href={`/courses/${course?.courseSlug || '#'}`}
                            className={styles.enquireBtn}
                        >
                            Enquire
                        </Link>
                        <Link
                            href={`/courses/${course?.courseSlug || '#'}`}
                            className={styles.applyBtn}
                        >
                            Apply Now
                        </Link>
                    </div>
                </div>
            </article>
        </div>
    );
};

const EventsCard = ({ data }: EventsCardProps) => {
    const [slidesToShow, setSlidesToShow] = useState<number>(1);

    useEffect(() => {
        const updateViewport = () => {
            const w = window.innerWidth;
            if (w >= 1200) setSlidesToShow(4);
            else if (w >= 768) setSlidesToShow(2);
            else setSlidesToShow(1);
        };

        updateViewport();
        window.addEventListener('resize', updateViewport);
        return () => window.removeEventListener('resize', updateViewport);
    }, []);

    const sliderSettings = {
        dots: true,
        arrows: false,
        infinite: false,
        speed: 400,
        slidesToShow,
        slidesToScroll: 1,
        adaptiveHeight: true, // Changed back to true so cards can adapt to content
    };

    if (!data) return null;

    const cards = data.secondaryPages || [];

    return (
        <section className={styles.outerSection}>
            <section
                className={styles.eventsCard}
                role="region"
                aria-label={data.title}
            >
                <div className={styles.container}>
                    {/* 1st section (Header) */}
                    <div className={styles.header}>
                        <h2 className={styles.title}>{data.title}</h2>

                        <p className={styles.mobileDescription}>
                            {data.subTitle}
                        </p>

                        <p className={styles.desktopDescription}>
                            {data.subTitle}
                        </p>
                    </div>

                    {/* 2nd section (Slider Cards) */}
                    <div className={styles.eventsSliderWrap}>
                        <Slider {...sliderSettings}>
                            {cards.map((item) => {
                                const course = item.courseId;
                                const imageSrc = course?.bannerImages?.[0] || '/assets/courses/hero-1.webp';
                                const title = course?.title || 'Event';
                                const desc = item.description || course?.desc || '';
                                const type = course?.courseType || 'Event';
                                const id = item._id;


                                // Mapping Schedule
                                // Refined Date Formatting: Remove suffixes, year, ranges.
                                const startDates = course?.startDates?.[0];
                                let upcomingDates = 'TBD';

                                if (startDates) {
                                    // Take first part of range "1st Oct 2025 - ..." -> "1st Oct 2025"
                                    const firstDatePart = startDates.split('-')[0].trim();
                                    // Match "1st Oct" or "20th Oct" etc. Ignore year.
                                    // Regex: digits, optional suffix, space, word characters
                                    const match = firstDatePart.match(/^(\d+)(?:st|nd|rd|th)?\s+([a-zA-Z]+)/i);
                                    if (match) {
                                        upcomingDates = `${match[1]} ${match[2]}`;
                                    } else {
                                        upcomingDates = firstDatePart;
                                    }
                                }

                                const days = course?.schedule?.days || '';
                                const timings = course?.schedule?.timings || '';
                                const shortDay = days.slice(0, 3);

                                const everyText = (days && timings)
                                    ? `Every ${shortDay} : ${timings}`
                                    : 'Check details';


                                return (
                                    <CardItem
                                        key={id}
                                        item={item}
                                        course={course}
                                        imageSrc={imageSrc}
                                        title={title}
                                        desc={desc}
                                        type={type}
                                        id={id}
                                        upcomingDates={upcomingDates}
                                        everyText={everyText}
                                    />
                                );
                            })}
                        </Slider>
                    </div>
                </div>
            </section>
        </section>
    );
};

export default EventsCard;
