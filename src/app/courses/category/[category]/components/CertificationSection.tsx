'use client';

import React from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import styles from './CertificationSection.module.scss';

export default function CertificationSection() {
    const logos = [
        { src: "/assets/courses/certificate_2.webp", alt: "Certification Logo 2" },
        { src: "/assets/courses/certificate_3.webp", alt: "Certification Logo 3" },
        { src: "/assets/courses/certificate_4.webp", alt: "Certification Logo 4" },
        { src: "/assets/courses/certificate_5.webp", alt: "Certification Logo 5" },
    ];

    return (
        <section className={styles.certificationSection}>
            <div className={styles.container}>
                <header className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Globally Recognised Certification</h2>
                    <p className={styles.sectionSubtitle}>
                        A credential respected by yoga institutions and professionals worldwide
                    </p>
                </header>

                <div className={styles.certificationContent}>
                    <div className={styles.mainCertificate}>
                        <Image
                            src="/assets/courses/certificate_1.webp"
                            alt="Main Certificate"
                            width={450}
                            height={320}
                            className={styles.certThumb}
                            priority
                        />
                    </div>

                    {/* Desktop Logo Grid */}
                    <div className={styles.desktopLogoGrid}>
                        {logos.map((logo, index) => (
                            <div key={index} className={styles.logoItem}>
                                <Image
                                    src={logo.src}
                                    alt={logo.alt}
                                    width={160}
                                    height={160}
                                    className={styles.logoImg}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Mobile Logo Slider */}
                    <div className={styles.mobileLogoSlider}>
                        <Swiper
                            modules={[Pagination, Autoplay]}
                            pagination={{ clickable: true }}
                            autoplay={{ delay: 3000, disableOnInteraction: false }}
                            spaceBetween={20}
                            slidesPerView={1}
                            className={styles.swiperContainer}
                        >
                            {logos.map((logo, index) => (
                                <SwiperSlide key={index}>
                                    <div className={styles.logoItem}>
                                        <Image
                                            src={logo.src}
                                            alt={logo.alt}
                                            width={160}
                                            height={160}
                                            className={styles.logoImg}
                                        />
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>
            </div>
        </section>
    );
}
