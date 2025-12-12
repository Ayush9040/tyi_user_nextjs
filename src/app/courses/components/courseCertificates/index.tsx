'use client';

import React from 'react';
import Image from 'next/image';
import styles from './styles.module.scss';

type CertificateItem = {
    src: string;
    alt: string;
    description?: string;
};

const certificates: CertificateItem[] = [
    {
        src: '/assets/courses/certificate-yoga-nushasanam.webp',
        alt: 'Indian Yoga Association',
        description:
            'The Indian Yoga Association is committed to promotion and advancement of Yoga and its applications around the world.',
    },
    {
        src: '/assets/courses/certificate-yoga-board.webp',
        alt: 'Yoga Certification Board',
        description:
            'Yoga Certification Board is the Board which has been set up by Government for certification in the field of Yoga.',
    },
    {
        src: '/assets/courses/certificate-yoga-alliance.webp',
        alt: 'Yoga Alliance',
        description:
            'Yoga Alliance is involved with advocating for self- regulation in the yoga industry.',
    },
    {
        src: '/assets/courses/certificate-iayt.webp',
        alt: 'IAYT',
        description:
            'Yoga Alliance is involved with advocating for self- regulation in the yoga industry.',
    },
];

export default function CourseCertificates() {
    return (
        <section className={styles.outerSection} aria-labelledby="courses-certificates-heading">
            <div className={styles.container}>
                <h2 id="courses-certificates-heading" className={styles.title}>
                    Certified by Yoga Certification Board (YCB), Ministry of AYUSH and Yoga Alliance, USA.
                </h2>

                {/* Desktop (>=1024px): row of 4 images */}
                <div className={styles.desktopLogos}>
                    {certificates.map((item) => (
                        <div key={item.alt} className={styles.logoWrap}>
                            <Image
                                src={item.src}
                                alt={item.alt}
                                width={120}
                                height={120}
                                className={styles.logo}
                            />
                        </div>
                    ))}
                </div>

                {/* Mobile/Tablet (<1024px): stacked */}
                <div className={styles.mobileList}>
                    {certificates.map((item) => (
                        <div key={item.alt} className={styles.mobileItem}>
                            {/* ✅ IMPORTANT FIX: use logoWrap here too */}
                            <div className={styles.logoWrap}>
                                <Image
                                    src={item.src}
                                    alt={item.alt}
                                    width={120}
                                    height={120}
                                    className={styles.logo}
                                />
                            </div>

                            {item.description ? (
                                <p className={styles.description}>{item.description}</p>
                            ) : null}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
