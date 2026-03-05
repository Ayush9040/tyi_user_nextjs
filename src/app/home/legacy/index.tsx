'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import styles from './styles.module.scss'

// Legacy figures data - exact from Figma
const legacyFigures = [
  {
    id: 1,
    name: 'Paramhamsa Madhavdasji',
    role: "Founder's Guru",
    years: '1781 - 1921',
    image: '/assets/legacy/madhavdasji.webp',
  },
  {
    id: 2,
    name: 'Shri Yogendra Ji',
    role: 'Founder',
    years: '1897 - 1989',
    image: '/assets/legacy/yogendra-ji.webp',
  },
  {
    id: 3,
    name: 'Smt. Sitadevi Yogendra',
    role: 'Mother',
    years: '1921 - 2008',
    image: '/assets/legacy/sitadevi.webp',
  },
  {
    id: 4,
    name: 'Dr. Jayadeva Yogendra',
    role: 'President',
    years: '1929 - 2018',
    image: '/assets/legacy/jayadeva.webp',
  },
  {
    id: 5,
    name: 'Smt. Hansaji J Yogendra',
    role: 'Director',
    years: '1947',
    image: '/assets/legacy/hansaji.webp',
  },
  {
    id: 6,
    name: 'Shri Hrishi J Yogendra',
    role: 'Assistant Director',
    years: '1988',
    image: '/assets/legacy/hrishi.webp',
  },
]

export default function Legacy() {
  // Slider settings
  const sliderSettings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000, // 5 seconds
    pauseOnHover: true,
    pauseOnFocus: false,
    centerMode: false,
    variableWidth: true, // Allow partial next card on <768px
    responsive: [
      // 768px–1023px: show 3 cards per slide, 2 dots total
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          centerMode: false,
          variableWidth: false,
          autoplay: true,
          autoplaySpeed: 5000,
        },
      },
      // <768px: single card with partial next visible
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: false,
          variableWidth: true,
          autoplay: true,
          autoplaySpeed: 5000,
        },
      },
    ],
  }

  return (
    <section className={styles.legacy} role="region" aria-label="Legacy Section">
      <div className={styles.container}>
        {/* Header Content - Centered */}
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <h2 className={styles.title}>
              World&apos;s Oldest Yoga Institute
            </h2>
            <p className={styles.description}>
              Founded in 1918 by Shri Yogendra Ji, The Yoga Institute is the
              worlds first yoga center, transforming lives and training
              100,000+ teachers worldwide.
            </p>
            <Link href="/our-legacy" className={styles.ctaLink}>
              <span className={styles.ctaText}>View Our Legacy</span>
              <Image src="/icons/arrow_tilt.svg" alt="Arrow Right" width={20} height={20} />
            </Link>
          </div>
        </div>

        {/* Legacy Cards - Desktop Grid / Mobile Slider */}
        <div className={styles.cardsContainer}>
          {/* Desktop: Grid Layout */}
          <div className={styles.cardsGrid}>
            {legacyFigures.map((figure) => (
              <div key={figure.id} className={styles.card}>
                <Link href="/our-legacy">

                  <div className={styles.cardImageWrapper}>
                    <Image
                      src={figure.image}
                      alt={figure.name}
                      width={200}
                      height={238}
                      className={styles.cardImage}
                      loading="lazy"
                    />
                  </div>
                  <div className={styles.cardContent}>
                    <h3 className={styles.cardName}>{figure.name}</h3>
                    <p className={styles.cardRole}>{figure.role}</p>
                    <p className={styles.cardYears}>{figure.years}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          {/* Mobile: Slider Layout */}
          <div className={styles.cardsSlider}>
            <style dangerouslySetInnerHTML={{
              __html: `
                .slick-dots li.slick-active button,
                .slick-dots .slick-active button {
                  background: #ff6347 !important;
                  background-color: #ff6347 !important;
                  transform: scale(1.2) !important;
                }
              `
            }} />
            <Slider {...sliderSettings}>
              {legacyFigures.map((figure) => (
                <div key={figure.id} className={styles.slideItem}>
                  <Link href="/our-legacy">
                    <div className={styles.card}>
                      <div className={styles.cardImageWrapper}>
                        <Image
                          src={figure.image}
                          alt={figure.name}
                          width={200}
                          height={238}
                          className={styles.cardImage}
                          loading="lazy"
                        />
                      </div>
                      <div className={styles.cardContent}>
                        <h3 className={styles.cardName}>{figure.name}</h3>
                        <p className={styles.cardRole}>{figure.role}</p>
                        <p className={styles.cardYears}>{figure.years}</p>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  )
}
