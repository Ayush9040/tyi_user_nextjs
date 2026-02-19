'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import styles from './AvailableBatches.module.scss';

const API_URL =
    'https://tyi-test.theyogainstitute.org/cms-redis-api/v1/newCourse/courses/filter-by-category?category=69413dc4015460d895b830ed&page=1&limit=4';

interface ApiBatch {
    _id: string;
    title: string;
    courseSlug: string;
    desc: string;
    courseType: string;
    schedule: {
        days: string;
        timings: string;
    };
    startDates: string[];
    languages: string[];
    fees: {
        mode: string;
        amount: number;
        currency: string;
        description: string;
    }[];
    courseCardImages: string[];
    bannerImages: string[];
}

interface Batch {
    id: string;
    label: string;
    image: string;
    title: string;
    slug: string;
    days: string;
    language: string;
    timing: string;
    duration: string;
    mode: string;
    fee: string;
}

function mapApiBatchToBatch(item: ApiBatch, index: number): Batch {
    const fee = item.fees?.[0];
    return {
        id: item._id,
        label: `Batch -${index + 1}`,
        image: item.courseCardImages?.[0] || item.bannerImages?.[0] || '/assets/courses/hero-1.webp',
        title: item.title,
        slug: item.courseSlug,
        days: item.schedule?.days || '-',
        language: item.languages?.join(', ') || '-',
        timing: item.schedule?.timings || '-',
        duration: item.startDates?.[0] || '-',
        mode: fee?.mode ? fee.mode.charAt(0).toUpperCase() + fee.mode.slice(1) : '-',
        fee: fee ? `₹ ${fee.amount.toLocaleString('en-IN')}` : '-',
    };
}

export default function AvailableBatches() {
    const [batches, setBatches] = useState<Batch[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBatches = async () => {
            try {
                const res = await fetch(API_URL);
                const json = await res.json();
                if (json.success && json.data?.length) {
                    setBatches(json.data.map((item: ApiBatch, i: number) => mapApiBatchToBatch(item, i)));
                }
            } catch (err) {
                console.error('Error fetching batches:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchBatches();
    }, []);

    const settings = {
        dots: true,
        infinite: batches.length > 2,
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

    if (loading) {
        return (
            <section className={styles.availableBatchesSection}>
                <div className={styles.container}>
                    <header className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Available Batches</h2>
                        <p className={styles.sectionSubtitle}>Build, deepen, and master your yoga practice with confidence</p>
                    </header>
                    <p style={{ textAlign: 'center', color: '#999', padding: '40px 0' }}>Loading batches...</p>
                </div>
            </section>
        );
    }

    if (!batches.length) {
        return (
            <section className={styles.availableBatchesSection}>
                <div className={styles.container}>
                    <header className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Available Batches</h2>
                        <p className={styles.sectionSubtitle}>Build, deepen, and master your yoga practice with confidence</p>
                    </header>
                    <p style={{ textAlign: 'center', color: '#999', padding: '40px 0' }}>No batches available at this time.</p>
                </div>
            </section>
        );
    }

    return (
        <section className={styles.availableBatchesSection}>
            <div className={styles.container}>
                <header className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Available Batches</h2>
                    <p className={styles.sectionSubtitle}>Build, deepen, and master your yoga practice with confidence</p>
                </header>

                <Slider {...settings} className={styles.batchesSlider}>
                    {batches.map((batch) => (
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
                                        <Link href={`/courses/${batch.slug}`} className={styles.learnMoreBtn}>
                                            Learn more
                                        </Link>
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
