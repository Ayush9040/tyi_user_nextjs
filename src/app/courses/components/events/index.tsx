'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import styles from './styles.module.scss'

type EventType = 'Weekly' | 'Monthly'

type EventCardItem = {
    id: string
    type: EventType
    title: string
    description: string
    upcomingDates: string
    everyText: string
    imageSrc: string
    imageAlt: string
    enquireHref: string
    applyHref: string
}

const cards: EventCardItem[] = [
    {
        id: '1',
        type: 'Weekly',
        title: 'Satsang',
        description: 'Experience life lessons through skits, discourse & wisdom by Dr. Hansaji.',
        upcomingDates: '16 nov',
        everyText: 'Every Sun : 9:00 AM and 10.30 AM',
        imageSrc: '/assets/courses/events-1.webp',
        imageAlt: 'Satsang',
        enquireHref: '#',
        applyHref: '#',
    },
    {
        id: '2',
        type: 'Weekly',
        title: 'Full moon Meditation',
        description: 'Free yoga OPD & health checkups for holistic healing & well-being.',
        upcomingDates: '15 nov',
        everyText: 'Every Sat : 2:00 PM - 5:00 PM',
        imageSrc: '/assets/courses/events-2.webp',
        imageAlt: 'Full moon Meditation weekly',
        enquireHref: '#',
        applyHref: '#',
    },
    {
        id: '3',
        type: 'Monthly',
        title: 'Full Moon Meditation',
        description: 'Experience life lessons through skits, discourse & wisdom by Dr. Hansaji.',
        upcomingDates: '16 nov',
        everyText: 'Every Sunday, 9:00 AM and 10.30 AM',
        imageSrc: '/assets/courses/events-3.webp',
        imageAlt: 'Full Moon Meditation monthly',
        enquireHref: '#',
        applyHref: '#',
    },
    {
        id: '4',
        type: 'Monthly',
        title: 'Yoga by the Sea',
        description: 'Experience life lessons through skits, discourse & wisdom by Dr. Hansaji.',
        upcomingDates: '16 nov',
        everyText: 'Every Sunday, 9:00 AM and 10.30 AM',
        imageSrc: '/assets/courses/events-4.webp',
        imageAlt: 'Yoga by the Sea',
        enquireHref: '#',
        applyHref: '#',
    },
]

const EventsCard = () => {
    const [slidesToShow, setSlidesToShow] = useState<number>(1)

    useEffect(() => {
        const updateViewport = () => {
            const w = window.innerWidth
            if (w >= 1200) setSlidesToShow(4)
            else if (w >= 768) setSlidesToShow(2)
            else setSlidesToShow(1)
        }

        updateViewport()
        window.addEventListener('resize', updateViewport)
        return () => window.removeEventListener('resize', updateViewport)
    }, [])

    const sliderSettings = {
        dots: true,
        arrows: false,
        infinite: false,
        speed: 400,
        slidesToShow,
        slidesToScroll: 1,
        adaptiveHeight: true,
    }

    return (
        <section className={styles.outerSection}>
            <section className={styles.eventsCard} role="region" aria-label="Weekly & Monthly Events">
                <div className={styles.container}>
                    {/* 1st section (Header) */}
                    <div className={styles.header}>
                        <h2 className={styles.title}>Weekly & Monthly Events</h2>

                        <p className={styles.mobileDescription}>
                            Volunteering is the ultimate solution if you want to give back to society in a meaningful way.
                            Come, be a part of The Yoga Institute’s Volunteer Family by working for our social initiatives
                            or the Institute&apos;s other activities.
                        </p>

                        <p className={styles.desktopDescription}>
                            Volunteering is the ultimate solution if you want to give back to society in a meaningful way.
                            Come, be a part of The Yoga Institute’s Volunteer Family by working for our social initiatives
                            or the Institute&apos;s other activities.
                        </p>
                    </div>

                    {/* 2nd section (Slider Cards) */}
                    <div className={styles.eventsSliderWrap}>
                        <Slider {...sliderSettings}>
                            {cards.map((item) => (
                                <div key={item.id} className={styles.eventsSlide}>
                                    <article className={styles.card}>
                                        <div className={styles.imageWrap}>
                                            <Image
                                                src={item.imageSrc}
                                                alt={item.imageAlt}
                                                width={305}
                                                height={218}
                                                className={styles.cardImage}
                                            />
                                            <span className={styles.badge}>{item.type}</span>
                                        </div>

                                        <div className={styles.cardBody}>
                                            <h3 className={styles.cardTitle}>{item.title}</h3>
                                            <p className={styles.cardDesc}>{item.description}</p>

                                            <p className={styles.upcomingText}>
                                                Upcoming Dates : <span>{item.upcomingDates}</span>
                                            </p>

                                            <p className={styles.everyText}>{item.everyText}</p>

                                            <div className={styles.cardActions}>
                                                <Link href={item.enquireHref} className={styles.enquireBtn}>
                                                    Enquire
                                                </Link>
                                                <Link href={item.applyHref} className={styles.applyBtn}>
                                                    Apply Now
                                                </Link>
                                            </div>
                                        </div>
                                    </article>
                                </div>
                            ))}
                        </Slider>
                    </div>
                </div>
            </section>
        </section>
    )
}

export default EventsCard
