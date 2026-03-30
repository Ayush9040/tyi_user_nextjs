'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from './styles.module.scss'
import { experienceCards } from './data'
import CarouselClient from '../TestimonialsSlider'

export default function Experience() {
  const [activeIndex, setActiveIndex] = useState(2) // Start with Narendra Modi (index 2)
  const [radius, setRadius] = useState(150) // Default radius for mobile
  const autoplayIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const isUserInteractingRef = useRef(false)
  const avatarTrackRef = useRef<HTMLDivElement>(null)
  const avatarButtonRefs = useRef<(HTMLButtonElement | null)[]>([])

  // Calculate responsive radius
  useEffect(() => {
    const updateRadius = () => {
      if (typeof window !== 'undefined') {
        if (window.innerWidth >= 1024) {
          setRadius(250)
        } else if (window.innerWidth >= 768) {
          setRadius(200)
        } else {
          setRadius(150)
        }
      }
    }

    updateRadius()
    window.addEventListener('resize', updateRadius)
    return () => window.removeEventListener('resize', updateRadius)
  }, [])

  const scrollToCard = useCallback((index: number) => {
    // For circular layout, we don't need scroll - just update active index
    // The circular transform will handle positioning
  }, [])

  const goToSlide = useCallback((index: number, isUserAction = false) => {
    if (isUserAction) {
      isUserInteractingRef.current = true
      if (autoplayIntervalRef.current) {
        clearInterval(autoplayIntervalRef.current)
        autoplayIntervalRef.current = null
      }
      setTimeout(() => {
        isUserInteractingRef.current = false
        startAutoplay()
      }, 2500)
    }
    setActiveIndex(index)
    // Scroll to center the active card
    setTimeout(() => scrollToCard(index), 50)
  }, [scrollToCard])

  const startAutoplay = useCallback(() => {
    if (autoplayIntervalRef.current) {
      clearInterval(autoplayIntervalRef.current)
    }

    autoplayIntervalRef.current = setInterval(() => {
      if (isUserInteractingRef.current) return

      setActiveIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % experienceCards.length
        // Scroll to center the next card
        setTimeout(() => scrollToCard(nextIndex), 50)
        return nextIndex
      })
    }, 5000)
  }, [scrollToCard])

  // Initialize: Center on initial card and start autoplay
  useEffect(() => {
    // Center the initial card
    setTimeout(() => {
      scrollToCard(activeIndex)
    }, 100)

    // Start autoplay after a delay
    const autoplayDelay = setTimeout(() => {
      startAutoplay()
    }, 1500)

    return () => {
      if (autoplayIntervalRef.current) {
        clearInterval(autoplayIntervalRef.current)
      }
      clearTimeout(autoplayDelay)
    }
  }, [startAutoplay, scrollToCard, activeIndex])

  // Scroll to active card whenever it changes (for autoplay)
  useEffect(() => {
    if (!isUserInteractingRef.current) {
      scrollToCard(activeIndex)
    }
  }, [activeIndex, scrollToCard])

  const activeCard = experienceCards[activeIndex]

  return (
    <section className={styles.experience} role="region" aria-label="The Yoga Institute Experience">
      <div className={styles.expContainer}>
        <div className={styles.container}>
          {/* Header Section */}
          <div className={styles.header}>
            <h2 className={styles.title}>The Yoga Institute Experience</h2>
            <p className={styles.description}>
              These initiatives nurture mindfulness and harmony, inspiring positive change within and beyond your community. Join the experience today!
            </p>
            <Link href="/testimonials" className={styles.exploreLink}>
              <span className={styles.exploreText}>Explore more</span>
              <Image
                src="/icons/arrow_tilt.svg"
                alt="Arrow Right"
                width={20}
                height={20}
                className={styles.chevronIcon}
                aria-hidden="true"
              />
            </Link>
          </div>

          <CarouselClient
            items={experienceCards} autoplayInterval={5000} visibleCount={5} direction="ltr"
          />
        </div>

        <div className={styles.experienceBgContainer}>
          <Image
            src="/assets/experience/dharna.svg"
            alt="Experience Background"
            width={210}
            height={60}
            className={styles.experienceBg}
          />
        </div>
      </div>

    </section>
  )
}
