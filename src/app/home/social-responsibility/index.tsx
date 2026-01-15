'use client'

import { useState, useRef, useEffect, useCallback, forwardRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from './styles.module.scss'
import { socialInitiatives } from './data'

const firstRow = socialInitiatives.slice(0, 2)
const secondRow = socialInitiatives.slice(2)

const InitiativeCard = forwardRef<
  HTMLElement,
  {
    title: string
    image: string
    link: string
    priority?: boolean
    className?: string
    sizes?: string
  }
>(({ title, image, link, priority = false, className, sizes }, ref) => (
  <Link 
    href={link} 
    className={`${styles.card} ${className || ''}`}
  >
    <article ref={ref} className={styles.cardInner}>
      <div className={styles.cardImage}>
        <Image
          src={image}
          alt={title}
          fill
          priority={priority}
          sizes={sizes}
          quality={50}
        />
      </div>
      <div className={styles.cardOverlay}>
        <h3 className={styles.cardTitle}>{title}</h3>
      </div>
    </article>
  </Link>
))
InitiativeCard.displayName = 'InitiativeCard'

export default function SocialResponsibility() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])
  const autoplayIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const isUserInteractingRef = useRef(false)
  const isAutoplayScrollingRef = useRef(false)
  const activeSlideIndexRef = useRef(0)

  // Scroll to specific card
  const scrollToCard = useCallback(
    (cardIndex: number, smooth = true, isAutoplay = false) => {
      const container = scrollContainerRef.current
      if (!container) return

      const card = cardRefs.current[cardIndex]
      if (!card) return

      const containerRect = container.getBoundingClientRect()
      const currentScroll = container.scrollLeft
      const cardRect = card.getBoundingClientRect()
      const cardLeft = cardRect.left - containerRect.left
      const scrollPosition = currentScroll + cardLeft - 8 // 8px is the padding

      container.scrollTo({
        left: Math.max(0, scrollPosition),
        behavior: smooth ? 'smooth' : 'auto',
      })

      setActiveSlideIndex(cardIndex)
      activeSlideIndexRef.current = cardIndex // Keep ref in sync
      
      if (!smooth) {
        // For immediate scroll (initialization), don't set interaction flags
        return
      }
      
      // Mark as autoplay scrolling if it's from autoplay
      if (isAutoplay) {
        isAutoplayScrollingRef.current = true
        setTimeout(() => {
          isAutoplayScrollingRef.current = false
        }, 700)
      } else {
        // Mark as user interaction only if not from autoplay
        isUserInteractingRef.current = true
        setTimeout(() => {
          isUserInteractingRef.current = false
        }, 2500)
      }
    },
    []
  )

  // Autoplay - on mobile and tablet (below 1024px)
  const startAutoplay = useCallback(() => {
    if (autoplayIntervalRef.current) {
      clearInterval(autoplayIntervalRef.current)
      autoplayIntervalRef.current = null
    }

    // Only run below 1024px (mobile and tablet)
    if (typeof window !== 'undefined' && window.innerWidth >= 1024) return

    autoplayIntervalRef.current = setInterval(() => {
      if (isUserInteractingRef.current || isAutoplayScrollingRef.current) return

      // Get current index from ref and calculate next
      const nextIndex = (activeSlideIndexRef.current + 1) % socialInitiatives.length
      scrollToCard(nextIndex, true, true) // Pass true to indicate it's autoplay
    }, 5000)
  }, [scrollToCard])

  // Handle scroll to update active dot
  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    let scrollTimeout: NodeJS.Timeout

    const handleScroll = () => {
      clearTimeout(scrollTimeout)
      scrollTimeout = setTimeout(() => {
        // Don't update active index during user interaction or autoplay scrolling
        if (isUserInteractingRef.current || isAutoplayScrollingRef.current) return

        const containerRect = container.getBoundingClientRect()
        let closestCardIndex = 0
        let closestDistance = Infinity

        cardRefs.current.forEach((card, index) => {
          if (!card) return

          const cardRect = card.getBoundingClientRect()
          const cardCenter = cardRect.left + cardRect.width / 2
          const containerCenter = containerRect.left + containerRect.width / 2
          const distance = Math.abs(cardCenter - containerCenter)

          if (distance < closestDistance) {
            closestDistance = distance
            closestCardIndex = index
          }
        })

        if (closestCardIndex !== activeSlideIndex) {
          setActiveSlideIndex(closestCardIndex)
          activeSlideIndexRef.current = closestCardIndex // Keep ref in sync
        }
      }, 150)
    }

    container.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      container.removeEventListener('scroll', handleScroll)
      clearTimeout(scrollTimeout)
    }
  }, [activeSlideIndex])

  // Initialize autoplay
  useEffect(() => {
    // Wait a bit before starting autoplay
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
  }, [startAutoplay])

  // Handle window resize to restart autoplay
  useEffect(() => {
    let resizeTimeout: NodeJS.Timeout
    const handleResize = () => {
      clearTimeout(resizeTimeout)
      resizeTimeout = setTimeout(() => {
        if (autoplayIntervalRef.current) {
          clearInterval(autoplayIntervalRef.current)
          autoplayIntervalRef.current = null
        }
        startAutoplay()
      }, 300)
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      clearTimeout(resizeTimeout)
    }
  }, [startAutoplay])

  return (
    <section className={styles.outerSection}>
      <section className={styles.socialResponsibility} role="region" aria-label="Social Responsibility">
        <div className={styles.container}>

          {/* <div className={styles.mobileHeader}> */}
          <div className={styles.mobileHeader}>
            {/* <p className={styles.label}>Community Impact</p> */}
            <h2 className={styles.title}>Social Responsibility</h2>
            <p className={styles.description}>
              From the very beginning, it has been important for us to balance spreading awareness of yoga with
              social responsibility, and to find meaningful ways to give back to the community.
            </p>

            <Link href="/social-responsibility" className={styles.ctaLink}>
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
          {/* </div> */}
          

          <div className={styles.desktopRows}>
         
            <div className={`${styles.desktopRow} ${styles.desktopRowTop}`}>
            <div className={styles.header}>
            {/* <p className={styles.label}>Community Impact</p> */}
            <h2 className={styles.title}>Social Responsibility</h2>
            <p className={styles.description}>
              From the very beginning, it has been important for us to balance spreading awareness of yoga with
              social responsibility, and to find meaningful ways to give back to the community.
            </p>

            <Link href="/social-responsibility" className={styles.ctaLink}>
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
              {firstRow.map((initiative, idx) => (
                <InitiativeCard
                  key={initiative.id}
                  title={initiative.title}
                  image={initiative.image}
                  link={initiative.link}
                  priority={idx === 0}
                  sizes="(min-width: 1280px) 35vw, 45vw"
                />
              ))}
            </div>
            <div className={`${styles.desktopRow} ${styles.desktopRowBottom}`}>
              {secondRow.map((initiative, idx) => (
                <InitiativeCard
                  key={initiative.id}
                  title={initiative.title}
                  image={initiative.image}
                  link={initiative.link}
                  priority={idx === 0}
                  sizes="(min-width: 1280px) 22vw, 30vw"
                />
              ))}
            </div>
          </div>

          <div className={styles.mobileSliderWrapper}>
            <div
              ref={scrollContainerRef}
              className={styles.cardsSlider}
              aria-label="Social responsibility initiatives"
            >
              <div className={styles.sliderTrack}>
                {socialInitiatives.map((initiative, index) => (
                  <InitiativeCard
                    key={`${initiative.id}-mobile`}
                    title={initiative.title}
                    image={initiative.image}
                    link={initiative.link}
                    sizes="80vw"
                    className={styles.sliderCard}
                    ref={(el) => {
                      if (el) {
                        cardRefs.current[index] = el
                      }
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Dot Navigation - Mobile Only */}
            <div className={styles.indicators}>
              {socialInitiatives.map((_, index) => (
                <button
                  key={index}
                  className={`${styles.indicator} ${
                    activeSlideIndex === index ? styles.indicatorActive : ''
                  }`}
                  onClick={() => {
                    isUserInteractingRef.current = true
                    if (autoplayIntervalRef.current) {
                      clearInterval(autoplayIntervalRef.current)
                      autoplayIntervalRef.current = null
                    }
                    scrollToCard(index, true)
                    setTimeout(() => {
                      isUserInteractingRef.current = false
                      startAutoplay()
                    }, 2500)
                  }}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={activeSlideIndex === index ? 'true' : 'false'}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className={styles.decorativePattern}>
        <Image src="/assets/social-responsibility/background-pattern.svg" alt="" fill priority aria-hidden="true" />
      </div>
    </section>
  )
}

