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
    image: '/assets/legacy/madhavdasji.png',
  },
  {
    id: 2,
    name: 'Shri Yogendra Ji',
    role: 'Founder',
    years: '1897 - 1989',
    image: '/assets/legacy/yogendra-ji.png',
  },
  {
    id: 3,
    name: 'Smt. Sitadevi Yogendra',
    role: 'Mother',
    years: '1921 - 2008',
    image: '/assets/legacy/sitadevi.png',
  },
  {
    id: 4,
    name: 'Dr. Jayadeva Yogendra',
    role: 'President',
    years: '1929 - 2018',
    image: '/assets/legacy/jayadeva.png',
  },
  {
    id: 5,
    name: 'Smt. Hansaji J Yogendra',
    role: 'Director',
    years: '1947',
    image: '/assets/legacy/hansaji.png',
  },
  {
    id: 6,
    name: 'Shri Hrishi J Yogendra',
    role: 'Assistant Director',
    years: '1988',
    image: '/assets/legacy/hrishi.png',
  },
]

export default function Legacy() {
  // Slider settings for mobile - showing 1.3 images (1 full + 0.3 of next visible)
  const sliderSettings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    pauseOnHover: true,
    centerMode: true, // Enable center mode to show partial slides
    centerPadding: '60px', // Show ~0.3 of next slide (adjust pixel value for 1.3 slides effect)
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: '60px', // Adjust pixel value to show exactly 1.3 slides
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
              World's Oldest Yoga Institute
            </h2>
            <p className={styles.description}>
              Founded in 1918 by Shri Yogendra Ji, The Yoga Institute is the
              world's first yoga center, transforming lives and training
              100,000+ teachers worldwide.
            </p>
            <Link href="/legacy" className={styles.ctaLink}>
              <span className={styles.ctaText}>View Our Legacy</span>
              <svg
                className={styles.ctaArrow}
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M7.5 5L12.5 10L7.5 15"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>

        {/* Legacy Cards - Desktop Grid / Mobile Slider */}
        <div className={styles.cardsContainer}>
          {/* Desktop: Grid Layout */}
          <div className={styles.cardsGrid}>
            {legacyFigures.map((figure) => (
              <div key={figure.id} className={styles.card}>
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
            ))}
          </div>

          {/* Mobile: Slider Layout */}
          <div className={styles.cardsSlider}>
            <Slider {...sliderSettings}>
              {legacyFigures.map((figure) => (
                <div key={figure.id} className={styles.slideItem}>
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
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  )
}
