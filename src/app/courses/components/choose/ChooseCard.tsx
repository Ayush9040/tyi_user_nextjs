'use client'

import React from 'react'
import Image from 'next/image'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import styles from './styles.module.scss'

const cards = [
    {
        id: 'curriculum',
        title: 'Comprehensive Curriculum',
        description:
            'Learn from traditional wisdom combined with modern teaching methods',
        icon: '/assets/courses/curriculum.svg',
    },
    {
        id: 'instructors',
        title: 'Certified Instructors',
        description:
            'Study with experienced teachers with 10+ years of teaching experience',
        icon: '/assets/courses/instructors.svg',
    },
    {
        id: 'learning',
        title: 'Flexible Learning',
        description:
            'Choose from online, hybrid or in-person training options',
        icon: '/assets/courses/learning.svg',
    },
    {
        id: 'global',
        title: 'Global Recognition',
        description:
            'Yoga Alliance certified programs recognized worldwide',
        icon: '/assets/courses/curriculum.svg', // same as curriculum
    },
]

const ChooseCard = () => {
    const sliderSettings = {
        dots: true,
        arrows: false,
        infinite: false,
        speed: 400,
        slidesToShow: 1,
        slidesToScroll: 1,
        adaptiveHeight: true,
    }

    const renderCard = (card: (typeof cards)[number]) => (
        <article key={card.id} className={styles.card}>
            <div className={styles.iconWrapper}>
                <Image src={card.icon} alt={card.title} width={40} height={40} />
            </div>
            <h3 className={styles.cardTitle}>{card.title}</h3>
            <p className={styles.cardDescription}>{card.description}</p>
        </article>
    )

    return (
        <section className={styles.outerSection}>
            <section
                className={styles.chooseSection}
                role="region"
                aria-label="Why Choose Us"
            >
                <div className={styles.container}>
                    {/* Header Content */}
                    <div className={styles.header}>
                        <h2 className={styles.title}>Why Choose Us</h2>

                        {/* Mobile text */}
                        <p className={styles.mobileDescription}>
                            Experience transformative education with our comprehensive programs
                            designed for your success
                        </p>

                        {/* Desktop / Tablet text */}
                        <p className={styles.desktopDescription}>
                            Experience transformative education with our comprehensive programs
                            designed for your success
                        </p>
                    </div>

                    {/* Cards - Mobile Slider */}
                    <div className={styles.cardsMobile}>
                        <Slider {...sliderSettings}>
                            {cards.map(card => (
                                <div key={card.id} className={styles.slide}>
                                    {renderCard(card)}
                                </div>
                            ))}
                        </Slider>
                    </div>

                    {/* Cards - Tablet / Desktop Grid */}
                    <div className={styles.cardsDesktop}>
                        {cards.map(card => renderCard(card))}
                    </div>
                </div>
            </section>

            {/* Decorative Text Overlay */}
            <div className={styles.decorativeTextWrapper}>
                <div className={styles.decorativeText}>
                    <Image
                        src="/assets/signature-offering/ashtang.svg"
                        alt="Decorative Text"
                        width={240}
                        height={100}
                    />
                </div>
            </div>
        </section>
    )
}

export default ChooseCard
