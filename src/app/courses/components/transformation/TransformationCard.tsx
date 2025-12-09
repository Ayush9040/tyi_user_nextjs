'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import styles from './styles.module.scss';

const slides = [
    {
        id: 'transformation-1',
        tag: "WHAT'S TRENDING",
        title: 'Engage in 21 day transformation challenge',
        description:
            "Volunteering is the ultimate solution if you want to give back to society in a meaningful way. Come, be a part of The Yoga Institute’s Volunteer Family by working for our social initiatives or the Institute's other activities.",
        image: '/assets/courses/transformation-1.webp',
        checkpoints: [
            'Daily guided yoga sessions',
            'Mindfulness and meditation practice',
            'Nutrition and lifestyle guidance',
            'Community support & reflections',
        ],
    },
    {
        id: 'transformation-2',
        tag: "WHAT'S TRENDING",
        title: '14 Day Stress Relief Workshop',
        description:
            'A focused program designed to help you manage stress, improve sleep quality, and bring more balance into your daily routine through simple yogic techniques.',
        image: '/assets/courses/transformation-1.webp',
        checkpoints: [
            'Short, practical daily modules',
            'Breathing techniques for calm',
            'Tools to manage work stress',
            'Relaxation routines before sleep',
        ],
    },
    {
        id: 'transformation-3',
        tag: "WHAT'S TRENDING",
        title: 'Weekend Detox & Rejuvenation Camp',
        description:
            'Step away from your routine and experience a refreshing weekend of yoga, nature, and mindful eating designed to reset your body and mind.',
        image: '/assets/courses/transformation-1.webp',
        checkpoints: [
            'Morning energizing yoga flows',
            'Nature walks & satsangs',
            'Wholesome sattvic meals',
            'Digital detox & deep rest',
        ],
    },
    {
        id: 'transformation-4',
        tag: "WHAT'S TRENDING",
        title: 'Beginner’s Foundation Yoga Course',
        description:
            'Perfect for newcomers to yoga, this course builds strong foundations in posture, breath, and philosophy in a simple and approachable way.',
        image: '/assets/courses/transformation-1.webp',
        checkpoints: [
            'Step-by-step posture breakdowns',
            'Simple breathing exercises',
            'Introduction to yoga philosophy',
            'Gentle progression each week',
        ],
    },
];

const sliderSettings = {
    dots: true,
    arrows: false,
    infinite: false,
    speed: 400,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
};

export default function TransformationCard() {
    return (
        <>
            <main>
                <section
                    id="courses"
                    className={styles.outerSection}
                    aria-labelledby="courses-heading"
                >
                    <section
                        className={styles.coursesHero}
                        role="region"
                        aria-label="Courses at The Yoga Institute"
                    >
                        <div className={styles.sliderWrapper}>
                            <Slider {...sliderSettings}>
                                {slides.map((slide) => (
                                    <div key={slide.id} className={styles.slide}>
                                        <div className={styles.container}>
                                            {/* MOBILE HEADER (only < 1024px) */}
                                            <header className={styles.mobileHeader}>
                                                <p className={styles.smalltext}>{slide.tag}</p>
                                                <h1 className={styles.title}>{slide.title}</h1>
                                            </header>

                                            {/* LEFT – IMAGE */}
                                            <div className={styles.leftColumn}>
                                                <Image
                                                    src={slide.image}
                                                    alt={slide.title}
                                                    fill
                                                    className={styles.heroImage}
                                                    priority
                                                />
                                            </div>

                                            {/* RIGHT – CONTENT (desktop header + desc + list + button) */}
                                            <div className={styles.rightColumn}>
                                                {/* DESKTOP HEADER (only ≥ 1024px) */}
                                                <header className={styles.heroHeader}>
                                                    <p className={styles.smalltext}>{slide.tag}</p>

                                                    <h1 id="courses-heading" className={styles.title}>
                                                        {slide.title}
                                                    </h1>

                                                    <p className={styles.description}>
                                                        {slide.description}
                                                    </p>
                                                </header>

                                                {/* DESCRIPTION (visible on mobile as well) */}
                                                <p className={styles.descriptionMobile}>
                                                    {slide.description}
                                                </p>

                                                <div className={styles.checklist}>
                                                    {slide.checkpoints.map((point, index) => (
                                                        <div key={index} className={styles.checkItem}>
                                                            <Image
                                                                src="/assets/courses/checkcircle.svg"
                                                                alt=""
                                                                width={24}
                                                                height={24}
                                                                className={styles.checkIcon}
                                                            />
                                                            <p className={styles.checkText}>{point}</p>
                                                        </div>
                                                    ))}
                                                </div>

                                                <button className={styles.ctaButton}>
                                                    View Course Details
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </Slider>
                        </div>
                    </section>
                </section>
            </main>
        </>
    );
}
