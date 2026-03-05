'use client';

import React from 'react';
import Image from 'next/image';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import styles from './BenefitsSection.module.scss';

const benefitsData = [
    {
        id: 1,
        title: "Sustainable Physical Vitality",
        image: "/assets/courses/benefits_1.png",
        description: "Enhance your strength, flexibility, and overall well-being through classical asana practice tailored for modern life."
    },
    {
        id: 2,
        title: "Mental Clarity & Emotional Balance",
        image: "/assets/courses/benefits_2.png",
        description: "Develop focus, calmness, and emotional stability beyond the mat. Respond to life with awareness rather than reactivity."
    },
    {
        id: 3,
        title: "Disciplined Yogic Lifestyle",
        image: "/assets/courses/benefits_3.png",
        description: "Adopt a structured daily routine that integrates yogic principles, fostering discipline and inner peace."
    },
    {
        id: 4,
        title: "Confidence to Guide & Share Yoga",
        image: "/assets/courses/benefits_4.png",
        description: "Gain the skills and confidence to lead others in their yoga journey with authenticity and professional certification."
    }
];

export default function BenefitsSection() {
    const settings = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows: false,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    dots: true,
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    centerMode: true,
                    centerPadding: '20px',
                    dots: true,
                }
            }
        ],
        customPaging: (i: number) => (
            <div className={styles.dot}></div>
        ),
        dotsClass: `slick-dots ${styles.customDots}`
    };

    return (
        <section className={styles.benefitsSection}>
            <div className={styles.hindiDecor}>अष्टांग</div>
            <div className={styles.container}>
                <header className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Benefits Beyond the Mat</h2>
                    <p className={styles.sectionSubtitle}>
                        Build, deepen, and master your yoga practice with confidence
                    </p>
                </header>

                {/* We use Slider for all views but control slidesToShow to look like a grid on desktop */}
                <Slider {...settings} className={styles.benefitsSlider}>
                    {benefitsData.map((benefit) => (
                        <div key={benefit.id} className={styles.slideItem}>
                            <div className={styles.benefitCard}>
                                <div className={styles.cardImage}>
                                    <Image src={benefit.image} alt={benefit.title} fill />
                                </div>
                                <div className={styles.cardTitleOverlay}>
                                    <h3>{benefit.title}</h3>
                                </div>
                                <div className={styles.cardContentLayer}>
                                    <h3>{benefit.title}</h3>
                                    <p>{benefit.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>
        </section>
    );
}
