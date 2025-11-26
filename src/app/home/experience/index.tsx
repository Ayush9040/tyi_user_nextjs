'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from './styles.module.scss'
import { experienceCards } from './data'

export default function Experience() {
  const [activeIndex, setActiveIndex] = useState(2) // Start with middle card (index 2)
  const avatarScrollRef = useRef<HTMLDivElement>(null)

  const scrollToAvatar = useCallback((index: number, smooth: boolean = true) => {
    const container = avatarScrollRef.current
    if (!container) return

    const avatar = container.children[0]?.children[index] as HTMLElement
    if (!avatar) return

    const containerRect = container.getBoundingClientRect()
    const avatarRect = avatar.getBoundingClientRect()
    const scrollLeft = container.scrollLeft + (avatarRect.left - containerRect.left) - (containerRect.width - avatarRect.width) / 2

    container.scrollTo({
      left: scrollLeft,
      behavior: smooth ? 'smooth' : 'auto',
    })
    setActiveIndex(index)
  }, [])

  useEffect(() => {
    // Center on initial load
    if (avatarScrollRef.current) {
      const initialIndex = 2
      
      setTimeout(() => {
        scrollToAvatar(initialIndex, false) // Instant scroll on load
      }, 100)
    }
  }, [scrollToAvatar])

  useEffect(() => {
    const container = avatarScrollRef.current
    if (!container) return

    const handleScroll = () => {
      const containerRect = container.getBoundingClientRect()
      const centerX = containerRect.left + containerRect.width / 2

      let closestIndex = 0
      let closestDistance = Infinity

      container.children[0]?.childNodes.forEach((node, index) => {
        if (node instanceof HTMLElement) {
          const rect = node.getBoundingClientRect()
          const avatarCenterX = rect.left + rect.width / 2
          const distance = Math.abs(centerX - avatarCenterX)

          if (distance < closestDistance) {
            closestDistance = distance
            closestIndex = index
          }
        }
      })

      setActiveIndex(closestIndex)
    }

    container.addEventListener('scroll', handleScroll, { passive: true })
    return () => container.removeEventListener('scroll', handleScroll)
  }, [])

  const activeCard = experienceCards[activeIndex] || experienceCards[0]

  return (
    <section className={styles.experience} role="region" aria-label="The Yoga Institute Experience">
      <div className={styles.container}>
        {/* Header Section */}
        <div className={styles.header}>
          <h2 className={styles.title}>The Yoga Institute Experience</h2>
          <p className={styles.description}>
            These initiatives nurture mindfulness and harmony, inspiring positive change within and beyond your community. Join the experience today!
          </p>
          <Link href="/experience" className={styles.exploreLink}>
            <span className={styles.exploreText}>Explore more</span>
            <svg className={styles.chevronIcon} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M7.5 5L12.5 10L7.5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        {/* Avatar Carousel */}
        <div className={styles.avatarCarousel}>
          <div ref={avatarScrollRef} className={styles.avatarScrollContainer}>
            <div className={styles.avatarTrack}>
              {experienceCards.map((card, index) => {
                const isActive = activeIndex === index
                const avatarUrl = card.avatar || '/assets/experience/avatar-1.svg'

                return (
                  <button
                    key={card.id}
                    className={`${styles.avatarButton} ${isActive ? styles.avatarButtonActive : ''}`}
                    onClick={() => scrollToAvatar(index)}
                    aria-label={`View testimonial from ${card.name}`}
                    aria-pressed={isActive}
                  >
                    <div className={styles.avatarCircle}>
                      <Image
                        src={avatarUrl}
                        alt={card.name}
                        width={64}
                        height={64}
                        className={styles.avatarImage}
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.src = '/assets/experience/avatar-1.svg'
                        }}
                      />
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Featured Testimonial Card */}
        <div className={styles.featuredCard}>
          <div className={styles.cardContent}>
            <h3 className={styles.cardName}>{activeCard.name}</h3>
            <p className={styles.cardTitle}>{activeCard.title}</p>
            <p className={styles.cardTestimonial}>{activeCard.testimonial}</p>
          </div>
        </div>

        {/* Pagination Indicators */}
        <div className={styles.indicators}>
          {experienceCards.map((_, index) => (
            <button
              key={index}
              className={`${styles.indicator} ${activeIndex === index ? styles.indicatorActive : ''}`}
              onClick={() => scrollToAvatar(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeIndex === index ? 'true' : 'false'}
            />
          ))}
        </div>

        {/* Decorative Text Overlay */}
        <div className={styles.decorativeText}>धारणा</div>
      </div>
    </section>
  )
}
