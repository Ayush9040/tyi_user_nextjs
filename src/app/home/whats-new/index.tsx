'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from './styles.module.scss'
import {
  whatsNewSlidesDesktop,
  whatsNewCardsMobile,
  type WhatsNewCard,
} from './data'
import CardSliderSwiper from '../cardSlider/swiperCode'


export default function WhatsNew() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]) // Desktop: refs for slide containers
  const autoplayIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const isUserInteractingRef = useRef(false)
  const isAutoplayScrollingRef = useRef(false)

  // Get current data structure based on screen size
  const getCardsData = useCallback(() => {
    if (typeof window === 'undefined') return whatsNewCardsMobile
    const isDesktop = window.innerWidth >= 1024
    return isDesktop
      ? whatsNewSlidesDesktop.flatMap(slide => slide.cards)
      : whatsNewCardsMobile
  }, [])

  const getTotalSlides = useCallback(() => {
    if (typeof window === 'undefined') return whatsNewCardsMobile.length
    const isDesktop = window.innerWidth >= 1024
    return isDesktop
      ? whatsNewSlidesDesktop.length
      : whatsNewCardsMobile.length
  }, [])

  const getCardsForSlide = useCallback(
    (slideIndex: number): WhatsNewCard[] => {
      if (typeof window === 'undefined')
        return [whatsNewCardsMobile[slideIndex] || whatsNewCardsMobile[0]]
      const isDesktop = window.innerWidth >= 1024
      if (isDesktop) {
        return whatsNewSlidesDesktop[slideIndex]?.cards || []
      } else {
        return [whatsNewCardsMobile[slideIndex] || whatsNewCardsMobile[0]]
      }
    },
    []
  )

  // Scroll to specific slide
  const scrollToSlide = useCallback(
    (slideIndex: number, smooth = true) => {
      const container = scrollContainerRef.current
      if (!container) return

      const isDesktop =
        typeof window !== 'undefined' && window.innerWidth >= 1024

      // Get all cards array for finding index
      const allCards = getCardsData()

      let scrollPosition = 0

      if (isDesktop) {
        // Desktop: Scroll to slide container (cardsInner)
        const targetSlideContainer = slideRefs.current[slideIndex]
        if (!targetSlideContainer) return

        // Use offsetLeft which gives position relative to parent (cardsContainer)
        // This is more reliable than getBoundingClientRect as it doesn't depend on scroll position
        const slideOffsetLeft = targetSlideContainer.offsetLeft
        
        // Scroll to align the slide container at the start of viewport
        scrollPosition = Math.max(0, slideOffsetLeft)
      } else {
        // Mobile: Scroll to individual card
        const targetCard = cardRefs.current[slideIndex]
        if (!targetCard) return

        const containerRect = container.getBoundingClientRect()
        const currentScroll = container.scrollLeft
        const targetCardRect = targetCard.getBoundingClientRect()
        scrollPosition =
          currentScroll + (targetCardRect.left - containerRect.left) - 8
        scrollPosition = Math.max(0, scrollPosition)
      }

      container.scrollTo({
        left: scrollPosition,
        behavior: smooth ? 'smooth' : 'auto',
      })

      setActiveSlideIndex(slideIndex)

      if (isAutoplayScrollingRef.current) {
        setTimeout(() => {
          isAutoplayScrollingRef.current = false
        }, smooth ? 700 : 150)
      } else {
        isUserInteractingRef.current = true
        setTimeout(() => {
          isUserInteractingRef.current = false
        }, smooth ? 700 : 100)
      }
    },
    [getCardsData]
  )

  // Autoplay – no dependency on local isMounted state
  const startAutoplay = useCallback(() => {
    if (autoplayIntervalRef.current) {
      clearInterval(autoplayIntervalRef.current)
      autoplayIntervalRef.current = null
    }

    const isDesktop =
      typeof window !== 'undefined' && window.innerWidth >= 1024
    if (!isDesktop) return

    autoplayIntervalRef.current = setInterval(() => {
      if (isUserInteractingRef.current) return

      const totalSlides = getTotalSlides()
      if (totalSlides === 0) return

      setActiveSlideIndex(prev => {
        const nextSlide = (prev + 1) % totalSlides
        isAutoplayScrollingRef.current = true
        scrollToSlide(nextSlide, true)
        return nextSlide
      })
    }, 5000)
  }, [getTotalSlides, scrollToSlide])

  // Initial mount
  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    // go to first slide without animation
    scrollToSlide(0, false)

    // start autoplay after short delay
    const autoplayTimer = setTimeout(() => {
      isUserInteractingRef.current = false
      startAutoplay()
    }, 1500)

    return () => {
      clearTimeout(autoplayTimer)
      if (autoplayIntervalRef.current) {
        clearInterval(autoplayIntervalRef.current)
        autoplayIntervalRef.current = null
      }
    }
  }, [scrollToSlide, startAutoplay])

  // Update active dot on manual scroll
  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    let scrollTimeout: NodeJS.Timeout

    const handleScroll = () => {
      clearTimeout(scrollTimeout)
      scrollTimeout = setTimeout(() => {
        if (isUserInteractingRef.current || isAutoplayScrollingRef.current)
          return

        const isDesktop =
          typeof window !== 'undefined' && window.innerWidth >= 1024
        let maxVisibleArea = 0
        let bestSlideIndex = 0
        const totalSlides = getTotalSlides()

        for (let slideIdx = 0; slideIdx < totalSlides; slideIdx++) {
          if (isDesktop) {
            // Desktop: Check visibility of slide container (cardsInner)
            const slideContainer = slideRefs.current[slideIdx]
            if (!slideContainer) continue

            const slideRect = slideContainer.getBoundingClientRect()
            const containerRect = container.getBoundingClientRect()
            const slideLeft = slideRect.left - containerRect.left
            const slideRight = slideLeft + slideRect.width

            // Calculate visible area of this slide container
            const visibleLeft = Math.max(0, slideLeft)
            const visibleRight = Math.min(container.clientWidth, slideRight)
            const visibleArea = Math.max(0, visibleRight - visibleLeft)

            if (visibleArea > maxVisibleArea) {
              maxVisibleArea = visibleArea
              bestSlideIndex = slideIdx
            }
          } else {
            // Mobile: Check visibility of individual card
            const card = cardRefs.current[slideIdx]
            if (!card) continue

            const cardRect = card.getBoundingClientRect()
            const containerRect = container.getBoundingClientRect()
            const cardLeft = cardRect.left - containerRect.left
            const cardRight = cardLeft + cardRect.width

            if (cardLeft < container.clientWidth && cardRight > 0) {
              const visibleArea = Math.min(container.clientWidth, cardRight) - Math.max(0, cardLeft)
              if (visibleArea > maxVisibleArea) {
                maxVisibleArea = visibleArea
                bestSlideIndex = slideIdx
              }
            }
          }
        }

        if (
          bestSlideIndex !== activeSlideIndex &&
          bestSlideIndex >= 0 &&
          bestSlideIndex < getTotalSlides()
        ) {
          setActiveSlideIndex(bestSlideIndex)
        }
      }, 150)
    }

    container.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      container.removeEventListener('scroll', handleScroll)
      clearTimeout(scrollTimeout)
    }
  }, [activeSlideIndex, getTotalSlides])

  // Handle resize: reset to first slide and restart autoplay
  useEffect(() => {
    let resizeTimeout: NodeJS.Timeout
    const handleResize = () => {
      clearTimeout(resizeTimeout)
      resizeTimeout = setTimeout(() => {
        if (autoplayIntervalRef.current) {
          clearInterval(autoplayIntervalRef.current)
          autoplayIntervalRef.current = null
        }
        scrollToSlide(0, false)
        setTimeout(() => {
          isUserInteractingRef.current = false
          startAutoplay()
        }, 800)
      }, 300)
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      clearTimeout(resizeTimeout)
    }
  }, [scrollToSlide, startAutoplay])

  return (
    <section className={styles.outerSection}>
      <section className={styles.whatsNew} role="region" aria-label="What's New">
        <div className={styles.container}>
          <div className={styles.header}>
            <h2 className={styles.title}>Whats&apos;s New</h2>
            <p className={styles.description}>
              These wellness initiatives will harmonize your energies and bring
              that much-needed balance and peace into your life. Explore them now!
            </p>
            <Link href="/courses" className={styles.exploreMoreLink}>
              <span className={styles.exploreMoreText}>Explore more</span>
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

          <div className={styles.sliderWrapper}>
            <CardSliderSwiper />

       
        </div>
        </div>
      </section>

      <div className={styles.decorativeText}>
        <Image
          src="/assets/whats-new/pratyahar.svg"
          alt="Decorative Text"
          width={300}
          height={100}
        />
      </div>
    </section>
  )
}
