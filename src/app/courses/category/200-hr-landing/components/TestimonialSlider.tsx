'use client';

import React from 'react';
import Image from 'next/image';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import styles from './TestimonialSlider.module.scss';

const testimonials = [
    {
        id: 1,
        name: "Malavika Krishnamurthy",
        text: "Being part of The Yoga Institute has been a true privilege. Traveling from Hyderabad to Mumbai was always worth it.",
        image: "/assets/courses/testimonial_1.png"
    },
    {
        id: 2,
        name: "Malavika Krishnamurthy",
        text: "Being part of The Yoga Institute has been a true privilege. Traveling from Hyderabad to Mumbai was always worth it.",
        image: "/assets/courses/testimonial_2.png"
    },
    {
        id: 3,
        name: "Malavika Krishnamurthy",
        text: "Being part of The Yoga Institute has been a true privilege. Traveling from Hyderabad to Mumbai was always worth it.",
        image: "/assets/courses/testimonial_1.png"
    },
    {
        id: 4,
        name: "Malavika Krishnamurthy",
        text: "Being part of The Yoga Institute has been a true privilege. Traveling from Hyderabad to Mumbai was always worth it.",
        image: "/assets/courses/testimonial_2.png"
    }
];

export default function TestimonialSlider() {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 2,
        slidesToScroll: 1,
        arrows: false,
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    centerMode: true,
                    centerPadding: '20px'
                }
            }
        ],
        customPaging: (i: number) => (
            <div className={styles.dot}></div>
        ),
        dotsClass: `slick-dots ${styles.customDots}`
    };

    return (
        <section className={styles.testimonialSection}>
            <div className={styles.container}>
                <div className={styles.topDots}>
                    <div className={`${styles.dot} ${styles.active}`}></div>
                    <div className={styles.dot}></div>
                    <div className={styles.dot}></div>
                </div>
                <Slider {...settings} className={styles.testimonialSlider}>
                    {testimonials.map((item) => (
                        <div key={item.id} className={styles.slideItem}>
                            <div className={styles.testimonialCard}>
                                <div className={styles.videoWrapper}>
                                    <Image src={item.image} alt={item.name} fill className={styles.thumbnail} />
                                    <div className={styles.playOverlay}>
                                        <div className={styles.playButton}>
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                <path d="M8 5V19L19 12L8 5Z" fill="white" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                                <div className={styles.cardContent}>
                                    <h3 className={styles.studentName}>{item.name}</h3>
                                    <p className={styles.testimonialText}>{item.text}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>
        </section>
    );
}
