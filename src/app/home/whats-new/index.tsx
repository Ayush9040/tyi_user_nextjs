'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from './styles.module.scss'
import { whatsNewCards } from './data'

export default function WhatsNew() {
  const [activeIndex, setActiveIndex] = useState(1) // Start with middle card (index 1)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const [isMounted, setIsMounted] = useState(false)

  // Initialize component
  useEffect(() => {
    setIsMounted(true)
    const container = scrollContainerRef.current
    if (!container) return

    const initializeScroll = () => {
      const isDesktop = window.innerWidth >= 1024
      const initialIndex = isDesktop ? 1 : 0
      scrollToCard(initialIndex, false)
    }

    setTimeout(initializeScroll, 200)
  }, [])

  // Update active index based on scroll position
  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container || !isMounted) return

    const handleScroll = () => {
      const containerCenter = container.scrollLeft + container.clientWidth / 2
      let closestIndex = 0
      let smallestDistance = Infinity

      cardRefs.current.forEach((card, idx) => {
        if (!card) return
        const cardCenter = card.offsetLeft + card.offsetWidth / 2
        const distance = Math.abs(cardCenter - containerCenter)
        if (distance < smallestDistance) {
          smallestDistance = distance
          closestIndex = idx
        }
      })

      if (closestIndex !== activeIndex) {
        setActiveIndex(closestIndex)
      }
    }

    container.addEventListener('scroll', handleScroll, { passive: true })
    return () => container.removeEventListener('scroll', handleScroll)
  }, [isMounted, activeIndex])

  // Scroll to specific card with smooth animation
  const scrollToCard = (index: number, smooth = true) => {
    const targetCard = cardRefs.current[index]
    if (!targetCard) return

    targetCard.scrollIntoView({
      behavior: smooth ? 'smooth' : 'auto',
      inline: 'center',
      block: 'nearest',
    })
    setActiveIndex(index)
  }

  return (
    <section className={styles.outerSection}>
        <section className={styles.whatsNew} role="region" aria-label="What's New">
      <div className={styles.container}>
        {/* Header Section - Center aligned */}
        <div className={styles.header}>
          <h2 className={styles.title}>What's New</h2>
          <p className={styles.description}>
            These wellness initiatives will harmonize your energies and bring that much-needed balance
            and peace into your life. Explore them now!
          </p>
          <Link href="/courses" className={styles.exploreMoreLink}>
            <span className={styles.exploreMoreText}>Explore more</span>
            <svg
              className={styles.chevronIcon}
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

        {/* Cards Slider Container */}
        <div className={styles.sliderWrapper}>
          <div ref={scrollContainerRef} className={styles.cardsContainer}>
            <div className={styles.cardsInner}>
              {whatsNewCards.map((card, index) => {
                return (
                  <div
                    key={`${card.id}-${index}`}
                    className={`${styles.card} ${activeIndex === index ? styles.cardActive : styles.cardInactive}`}
                    ref={(el) => {
                      cardRefs.current[index] = el
                    }}
                    onClick={() => scrollToCard(index)}
                    role="button"
                    tabIndex={0}
                    aria-label={`View ${card.title}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        scrollToCard(index)
                      }
                    }}
                  >
                    {/* Card Image */}
                    <div className={styles.cardImageWrapper}>
                      <Image
                        src={card.image}
                        alt={card.imageAlt}
                        width={405}
                        height={417}
                        className={styles.cardImage}
                        priority={index === activeIndex}
                        loading={index === activeIndex ? 'eager' : 'lazy'}
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="405" height="417"%3E%3Crect width="405" height="417" fill="%23ECF0F3"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" font-family="Arial" font-size="18" fill="%23666"%3EImage%3C/text%3E%3C/svg%3E'
                        }}
                      />
                    </div>

                    {/* Card Content */}
                    <div className={styles.cardContent}>
                      <h3 className={styles.cardTitle}>{card.title}</h3>
                      <p className={styles.cardDescription}>{card.description}</p>
                      <Link href={card.ctaLink} className={styles.cardCta}>
                        <span className={styles.cardCtaText}>{card.ctaText}</span>
                        <svg
                          className={styles.cardCtaIcon}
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
                )
              })}
            </div>
          </div>
        </div>

        {/* Slide Indicator Dots */}
        <div className={styles.indicators}>
          {whatsNewCards.map((_, index) => (
            <button
              key={index}
              className={`${styles.indicator} ${activeIndex === index ? styles.indicatorActive : ''}`}
              onClick={() => scrollToCard(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeIndex === index ? 'true' : 'false'}
            />
          ))}
        </div>

        
      </div>
    </section>

    {/* Decorative Text Overlay */}
    <div className={styles.decorativeText}>
            <Image src="/assets/whats-new/pratyahar.svg" alt="Decorative Text" width={300} height={100} />
        </div>
    </section>
  )
}
