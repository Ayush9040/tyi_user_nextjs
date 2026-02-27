'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import styles from './ElevateSection.module.scss';

const elevateData = [
    {
        id: 0,
        title: "200 Hours Yoga Teacher Training",
        description: "Build a strong and structured foundation in asana, pranayama, meditation, and yogic philosophy. Develop discipline, clarity, and confidence to begin your journey as a yoga practitioner and teacher.",
        image: "/assets/courses/elevate_1.png",
        icon: "/assets/courses/training-1.svg"
    },
    {
        id: 1,
        title: "Meditation & Mindfulness",
        description: "Deepen your inner journey with advanced meditation techniques. Learn to quiet the mind, reduce stress, and cultivate a profound sense of presence and mental clarity.",
        image: "/assets/courses/elevate_2.png",
        icon: "/assets/courses/training-2.svg"
    },
    {
        id: 2,
        title: "Philosophy & Yogic Wisdom",
        description: "Explore the ancient texts and timeless wisdom of yoga. Understand the ethical and spiritual foundations that guide a holistic and purposeful yogic lifestyle.",
        image: "/assets/courses/elevate_3.png",
        icon: "/assets/courses/training-3.svg"
    }
];

export default function ElevateSection() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className={styles.elevateSection}>
            <div className={styles.container}>
                <header className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Elevate Your Mind, Body, and Soul</h2>
                    <p className={styles.sectionSubtitle}>
                        A holistic TTC experience blending traditional yogic wisdom with modern teaching methods.
                    </p>
                </header>

                <div className={styles.contentGrid}>
                    <div className={styles.imageColumn}>
                        <div className={styles.imageWrapper}>
                            {elevateData.map((item, index) => (
                                <div
                                    key={item.id}
                                    className={`${styles.imageItem} ${activeIndex === index ? styles.active : ''}`}
                                >
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        priority={index === 0}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className={styles.accordionColumn}>
                        {elevateData.map((item, index) => (
                            <div
                                key={item.id}
                                className={`${styles.accordionItem} ${activeIndex === index ? styles.active : ''}`}
                                onClick={() => setActiveIndex(index)}
                            >
                                <div className={styles.itemHeader}>
                                    <div className={styles.iconTitle}>
                                        <div className={styles.iconBox}>
                                            <Image src={item.icon} alt="" width={24} height={24} />
                                        </div>
                                        <h3>{item.title}</h3>
                                    </div>
                                    <div className={styles.toggleIcon}>
                                        {activeIndex === index ? '−' : '+'}
                                    </div>
                                </div>
                                <div className={styles.itemContent}>
                                    <p>{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
