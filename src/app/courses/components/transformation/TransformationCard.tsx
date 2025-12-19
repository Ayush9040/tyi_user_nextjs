'use client';


import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import styles from './styles.module.scss';
import { TransformationSection } from '../../types';

const sliderSettings = {
    dots: true,
    arrows: false,
    infinite: false,
    speed: 400,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
};

interface TransformationCardProps {
    data: TransformationSection;
}

export default function TransformationCard({ data }: TransformationCardProps) {
    // Determine slides from the API response (primaryPages) or fallback to empty
    const slides = data?.primaryPages || [];

    if (!slides.length) return null;

    return (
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
                                <div key={slide._id} className={styles.slide}>
                                    <div className={styles.container}>
                                        {/* MOBILE HEADER (only < 1024px) */}
                                        <header className={styles.mobileHeader}>
                                            <p className={styles.smalltext}>{data.title || "WHAT'S TRENDING"}</p>
                                            <h1 className={styles.title}>{slide.title}</h1>
                                        </header>

                                        {/* LEFT – IMAGE */}
                                        <div className={styles.leftColumn}>
                                            <Image
                                                src={slide.image || '/assets/courses/transformation-1.webp'}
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
                                                <p className={styles.smalltext}>{data.title || "WHAT'S TRENDING"}</p>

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
                                                {slide.trendingPoints?.map((point, index) => (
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

                                            <Link href={slide.url || '/'} className={styles.ctaButton}>
                                                View Course Details
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </Slider>
                    </div>
                </section>
            </section>
        </main>
    );
}
