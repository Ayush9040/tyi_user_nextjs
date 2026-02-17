'use client';

import React from 'react';
import Image from 'next/image';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import styles from './AvailableBatches.module.scss';

interface Batch {
    id: string;
    label: string;
    image: string;
    title: string;
    days: string;
    language: string;
    timing: string;
    duration: string;
    mode: string;
    fee: string;
}

const mockBatches: Batch[] = [
    {
        id: '1',
        label: 'Batch -1',
        image: '/assets/courses/hero-1.webp',
        title: '7 Months Advanced Teacher Training Course',
        days: 'Mon - Fri',
        language: 'English',
        timing: '5pm - 8pm',
        duration: '7 Months',
        mode: 'Online & On Campus',
        fee: '₹ 24,000'
    },
    {
        id: '2',
        label: 'Batch -2',
        image: '/assets/courses/hero-2.webp',
        title: '7 Months Advanced Teacher Training Course',
        days: 'Mon - Fri',
        language: 'English',
        timing: '5pm - 8pm',
        duration: '7 Months',
        mode: 'Online & On Campus',
        fee: '₹ 24,000'
    },
    {
        id: '3',
        label: 'Batch -3',
        image: '/assets/courses/hero-3.webp',
        title: '7 Months Advanced Teacher Training Course',
        days: 'Mon - Fri',
        language: 'English',
        timing: '5pm - 8pm',
        duration: '7 Months',
        mode: 'Online & On Campus',
        fee: '₹ 24,000'
    }
];

export default function AvailableBatches() {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 2,
        slidesToScroll: 1,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ],
        customPaging: (i: number) => (
            <div className={styles.dot}></div>
        ),
        dotsClass: `slick-dots ${styles.customDots}`
    };

    return (
        <section className={styles.availableBatchesSection}>
            <div className={styles.container}>
                <header className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Available Batches</h2>
                    <p className={styles.sectionSubtitle}>Build, deepen, and master your yoga practice with confidence</p>
                </header>

                <Slider {...settings} className={styles.batchesSlider}>
                    {mockBatches.map((batch) => (
                        <div key={batch.id} className={styles.slideItem}>
                            <div className={styles.batchCard}>
                                <div className={styles.imageWrapper}>
                                    <span className={styles.batchLabel}>{batch.label}</span>
                                    <Image
                                        src={batch.image}
                                        alt={batch.title}
                                        fill
                                        style={{ objectFit: 'cover' }}
                                    />
                                </div>
                                <div className={styles.cardContent}>
                                    <h3 className={styles.batchTitle}>{batch.title}</h3>

                                    <div className={styles.metaGrid}>
                                        <div className={styles.metaItem}>
                                            <div className={styles.iconBox}>
                                                <Image src="/assets/courses/dates.svg" alt="" width={16} height={16} />
                                            </div>
                                            <span className={styles.metaText}><b>Days:</b> {batch.days}</span>
                                        </div>
                                        <div className={styles.metaItem}>
                                            <div className={styles.iconBox}>
                                                <Image src="/assets/courses/language.svg" alt="" width={16} height={16} />
                                            </div>
                                            <span className={styles.metaText}><b>Language:</b> {batch.language}</span>
                                        </div>
                                        <div className={styles.metaItem}>
                                            <div className={styles.iconBox}>
                                                <Image src="/assets/courses/duration.svg" alt="" width={16} height={16} />
                                            </div>
                                            <span className={styles.metaText}><b>Timing:</b> {batch.timing}</span>
                                        </div>
                                        <div className={styles.metaItem}>
                                            <div className={styles.iconBox}>
                                                <Image src="/assets/courses/duration.svg" alt="" width={16} height={16} />
                                            </div>
                                            <span className={styles.metaText}><b>Duration:</b> {batch.duration}</span>
                                        </div>
                                        <div className={styles.metaItem}>
                                            <div className={styles.iconBox}>
                                                <Image src="/assets/courses/coursetype.svg" alt="" width={16} height={16} />
                                            </div>
                                            <span className={styles.metaText}><b>Mode:</b> {batch.mode}</span>
                                        </div>
                                        <div className={styles.metaItem}>
                                            <div className={styles.iconBox}>
                                                <Image src="/assets/courses/duration.svg" alt="" width={16} height={16} />
                                            </div>
                                            <span className={styles.metaText}><b>Fee:</b> {batch.fee}</span>
                                        </div>
                                    </div>

                                    <div className={styles.cardActions}>
                                        <button className={styles.learnMoreBtn}>Learn more</button>
                                        <button className={styles.reserveBtn}>Reserve Your Spot</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>
        </section>
    );
}
