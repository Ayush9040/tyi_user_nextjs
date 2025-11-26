'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from './styles.module.scss'
import { publicationsData, PublicationSlide } from './data'

type TabType = 'books' | 'magazine'

export default function Publications() {
  const [activeTab, setActiveTab] = useState<TabType>('books')
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const slideRefs = useRef<(HTMLDivElement | null)[]>([])
  const [isMounted, setIsMounted] = useState(false)

  const currentSlides: PublicationSlide[] =
    activeTab === 'books' ? publicationsData.books : publicationsData.magazine

  // Initialize component - NO AUTO SCROLL
  useEffect(() => {
    setIsMounted(true)
    
    // Reset to first slide when tab changes
    setActiveSlideIndex(0)
    
    // Reset scroll position after tab change
    requestAnimationFrame(() => {
      const container = scrollContainerRef.current
      if (container) {
        container.scrollLeft = 0
      }
      // Ensure first slide is visible
      const firstSlide = slideRefs.current[0]
      if (firstSlide) {
        firstSlide.scrollIntoView({
          behavior: 'auto',
          inline: 'start',
          block: 'nearest',
        })
      }
    })
  }, [activeTab])
  
  // Ensure all slides are properly referenced and visible
  useEffect(() => {
    if (isMounted && currentSlides.length > 0) {
      // Verify all slides have refs and are visible
      const refsStatus = currentSlides.map((_, idx) => {
        const slide = slideRefs.current[idx]
        return {
          index: idx,
          hasRef: !!slide,
          isVisible: slide ? slide.offsetParent !== null : false,
          offsetLeft: slide?.offsetLeft ?? 0,
          offsetWidth: slide?.offsetWidth ?? 0
        }
      })
      console.log('Slide refs status:', refsStatus)
      
      // Ensure all slides are in DOM
      const container = scrollContainerRef.current
      if (container) {
        console.log('Container scrollWidth:', container.scrollWidth, 'clientWidth:', container.clientWidth)
      }
    }
  }, [isMounted, currentSlides.length, activeTab, activeSlideIndex])

  // Manual scroll to slide - ONLY called by dot clicks
  const scrollToSlide = (index: number) => {
    if (index < 0 || index >= currentSlides.length) return
    
    setActiveSlideIndex(index)
    
    // Use setTimeout to ensure DOM is fully updated
    setTimeout(() => {
      const container = scrollContainerRef.current
      const targetSlide = slideRefs.current[index]
      
      if (!container) {
        console.error('Scroll container not found')
        return
      }
      
      if (!targetSlide) {
        console.error(`Slide ${index} not found. Available slides:`, slideRefs.current.map((_, i) => i))
        // Try to find the slide in the DOM
        const allSlides = container.querySelectorAll(`.${styles.slide}`)
        console.log('Found slides in DOM:', allSlides.length)
        return
      }

      // Method 1: Use scrollIntoView (most reliable)
      targetSlide.scrollIntoView({
        behavior: 'smooth',
        inline: 'start',
        block: 'nearest',
      })
      
      // Method 2: Fallback manual calculation
      setTimeout(() => {
        const slideLeft = targetSlide.offsetLeft
        const containerPadding = 20 // Match padding in CSS
        
        // Only adjust if scrollIntoView didn't work correctly
        const currentScroll = container.scrollLeft
        const expectedScroll = slideLeft - containerPadding
        
        // If we're more than 50px off, adjust manually
        if (Math.abs(currentScroll - expectedScroll) > 50) {
          container.scrollTo({
            left: Math.max(0, expectedScroll),
            behavior: 'smooth'
          })
        }
      }, 100)
    }, 50)
  }

  // Handle tab change
  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab)
    setActiveSlideIndex(0)
    // Reset slide refs when tab changes
    slideRefs.current = []
    
    // Reset scroll position after a short delay to allow DOM update
    setTimeout(() => {
      const container = scrollContainerRef.current
      if (container) {
        container.scrollLeft = 0
      }
      // Scroll to first slide after tab change
      const firstSlide = slideRefs.current[0]
      if (firstSlide) {
        firstSlide.scrollIntoView({
          behavior: 'auto',
          inline: 'start',
          block: 'nearest',
        })
      }
    }, 100)
  }

  return (
    <section className={styles.publications}>
      <div className={styles.container}>
        {/* Header Section - Center aligned */}
        <div className={styles.header}>
          <h2 className={styles.title}>Our Publications</h2>
          <p className={styles.description}>
            From foundational texts to modern interpretations. Every publication reflects true yogic
            essence.
          </p>
          <Link href="/publications" className={styles.exploreMoreLink}>
            <span className={styles.exploreMoreText}>Explore More</span>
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

        {/* Tabs */}
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${activeTab === 'books' ? styles.tabActive : styles.tabInactive}`}
            onClick={() => handleTabChange('books')}
            aria-label="View books"
            aria-selected={activeTab === 'books'}
          >
            Our Books
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'magazine' ? styles.tabActive : styles.tabInactive}`}
            onClick={() => handleTabChange('magazine')}
            aria-label="View magazine"
            aria-selected={activeTab === 'magazine'}
          >
            Yoga And Total Health
          </button>
        </div>

        {/* Slider Container */}
        <div className={styles.sliderWrapper}>
          <div ref={scrollContainerRef} className={styles.slidesContainer}>
            <div className={styles.slidesInner}>
              {currentSlides.map((slide, index) => (
                <div
                  key={`${slide.id}-${index}`}
                  className={styles.slide}
                  ref={(el) => {
                    slideRefs.current[index] = el
                  }}
                  role="group"
                  aria-label={`Slide ${index + 1} of ${currentSlides.length}`}
                >
                  {/* Left Column - Book/Magazine Image */}
                  <div className={styles.slideImageWrapper}>
                    <Image
                      src={slide.image}
                      alt={slide.imageAlt}
                      width={400}
                      height={500}
                      className={styles.slideImage}
                      priority={index === activeSlideIndex}
                      loading={index === activeSlideIndex ? 'eager' : 'lazy'}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        // Fallback will use the SVG we created
                        console.error('Failed to load image:', slide.image)
                      }}
                    />
                  </div>

                  {/* Right Column - Content */}
                  <div className={styles.slideContent}>
                    <h3 className={styles.slideTitle}>{slide.title}</h3>
                    <p className={styles.slideDescription}>{slide.description}</p>

                    {/* Features List */}
                    {slide.features && slide.features.length > 0 && (
                      <ul className={styles.slideFeatures}>
                        {slide.features.map((feature, idx) => (
                          <li key={idx} className={styles.slideFeature}>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Purchase Info */}
                    {slide.purchaseInfo && (
                      <p className={styles.purchaseInfo}>{slide.purchaseInfo}</p>
                    )}

                    {/* Action Buttons */}
                    <div className={styles.slideActions}>
                      <Link href={slide.buyButtonLink} className={styles.buyButton}>
                        {slide.buyButtonText}
                      </Link>
                      <Link href={slide.exploreButtonLink} className={styles.exploreButton}>
                        <span className={styles.exploreButtonText}>{slide.exploreButtonText}</span>
                        <svg
                          className={styles.exploreButtonIcon}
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
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dot Navigation */}
        <div className={styles.dots}>
          {currentSlides.map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${activeSlideIndex === index ? styles.dotActive : ''}`}
              onClick={() => scrollToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeSlideIndex === index ? 'true' : 'false'}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

