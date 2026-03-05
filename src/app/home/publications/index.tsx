'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from './styles.module.scss'
import { publicationsData, PublicationSlide } from './data'

type TabType = 'books' | 'magazine'

// API Response Interface
interface ApiProduct {
  _id: string
  name: string
  description: string
  productImage: string[]
  productThumbnail: string
  keyPoints: string[]
  price: number
  priceInternational: number
}

interface ApiResponse {
  success: boolean
  count: number
  data: ApiProduct[]
}

export default function Publications() {
  const [activeTab, setActiveTab] = useState<TabType>('books')
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)
  const [booksFromApi, setBooksFromApi] = useState<PublicationSlide[]>([])
  const [isLoadingBooks, setIsLoadingBooks] = useState(true)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const slideRefs = useRef<(HTMLDivElement | null)[]>([])
  const [isMounted, setIsMounted] = useState(false)
  const hasInitializedTabs = useRef(false)
  const autoplayIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const isUserInteractingRef = useRef(false)
  const isAutoplayScrollingRef = useRef(false)
  const activeSlideIndexRef = useRef(0)

  // Fetch books from API
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setIsLoadingBooks(true)
        const response = await fetch(
          'https://tyi-test.theyogainstitute.org/ecom-api/v1/product/productsbycategory/626bb3a23916070012713dd1?page=1&limit=12'
        )

        if (!response.ok) {
          throw new Error('Failed to fetch books')
        }

        const apiData: ApiResponse = await response.json()

        // Take first 3 items and transform to PublicationSlide format
        const transformedBooks: PublicationSlide[] = apiData.data.slice(0, 3).map((product, index) => ({
          id: index + 1,
          title: product.name,
          description: product.description || 'No description available.',
          features: product.keyPoints && product.keyPoints.length > 0
            ? product.keyPoints
            : [
              'Comprehensive yoga guide',
              'Traditional practices included',
              'Easy to follow instructions'
            ],
          image: product.productImage && product.productImage.length > 0
            ? product.productImage[0]
            : product.productThumbnail || '/assets/publications/default-book.svg',
          imageAlt: `${product.name} book cover`,
          buyButtonText: 'Buy Now',
          buyButtonLink: `#`,
          exploreButtonText: 'Explore in detail',
          exploreButtonLink: `#`,
          purchaseInfo: `Purchase '${product.name}' - Available here.`,
        }))

        setBooksFromApi(transformedBooks)
      } catch (error) {
        console.error('Error fetching books:', error)
        // Fallback to static data on error
        setBooksFromApi(publicationsData.books)
      } finally {
        setIsLoadingBooks(false)
      }
    }

    fetchBooks()
  }, [])

  const currentSlides: PublicationSlide[] =
    activeTab === 'books'
      ? (booksFromApi.length > 0 ? booksFromApi : publicationsData.books)
      : publicationsData.magazine

  // Manual scroll to slide - ONLY called by dot clicks
  const scrollToSlide = useCallback((index: number, isAutoplay = false) => {
    if (index < 0 || index >= currentSlides.length) return

    setActiveSlideIndex(index)
    activeSlideIndexRef.current = index // Keep ref in sync

    // Mark as autoplay scrolling if it's from autoplay
    if (isAutoplay) {
      isAutoplayScrollingRef.current = true
      setTimeout(() => {
        isAutoplayScrollingRef.current = false
      }, 700)
    } else {
      // Mark as user interaction
      isUserInteractingRef.current = true
      setTimeout(() => {
        isUserInteractingRef.current = false
      }, 2500)
    }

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

      // Use manual scroll calculation to avoid page scroll
      const slideLeft = targetSlide.offsetLeft
      const containerPadding = 20 // Match padding in CSS
      const expectedScroll = slideLeft - containerPadding

      container.scrollTo({
        left: Math.max(0, expectedScroll),
        behavior: 'smooth'
      })
    }, 50)
  }, [currentSlides.length])

  // Stop autoplay
  const stopAutoplay = useCallback(() => {
    if (autoplayIntervalRef.current) {
      clearInterval(autoplayIntervalRef.current)
      autoplayIntervalRef.current = null
    }
  }, [])

  // Autoplay functionality - only for books tab
  const startAutoplay = useCallback(() => {
    // Clear existing interval
    if (autoplayIntervalRef.current) {
      clearInterval(autoplayIntervalRef.current)
      autoplayIntervalRef.current = null
    }

    // Only autoplay for books tab and if there's more than one slide
    if (activeTab !== 'books' || currentSlides.length <= 1) {
      return
    }

    autoplayIntervalRef.current = setInterval(() => {
      // Don't autoplay if user is interacting
      if (isUserInteractingRef.current || isAutoplayScrollingRef.current) {
        return
      }

      // Calculate next slide index (loop back to 0 after last slide)
      // Use ref to get current index to avoid stale closure
      const nextIndex = (activeSlideIndexRef.current + 1) % currentSlides.length
      scrollToSlide(nextIndex, true) // Pass true to indicate it's autoplay
    }, 5000) // 5 seconds
  }, [activeTab, currentSlides.length, scrollToSlide])

  // Flag initial mount for tab reset logic
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Reset slider only after user changes tab to avoid initial auto scroll
  useEffect(() => {
    if (!hasInitializedTabs.current) {
      hasInitializedTabs.current = true
      return
    }

    // Reset to first slide when tab changes
    setActiveSlideIndex(0)
    activeSlideIndexRef.current = 0 // Reset ref
    stopAutoplay() // Stop autoplay when tab changes

    // Reset scroll position after tab change (only horizontal scroll, not page scroll)
    requestAnimationFrame(() => {
      const container = scrollContainerRef.current
      if (container) {
        container.scrollLeft = 0
      }
      // Don't use scrollIntoView as it can cause page scroll
    })
  }, [activeTab, stopAutoplay])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopAutoplay()
    }
  }, [stopAutoplay])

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
  }, [isMounted, currentSlides.length, activeTab, activeSlideIndex, currentSlides])

  // Handle scroll events to detect user interaction
  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    const handleScroll = () => {
      // If user is manually scrolling, pause autoplay temporarily
      if (!isAutoplayScrollingRef.current) {
        isUserInteractingRef.current = true
        stopAutoplay()

        // Restart autoplay after user stops interacting
        setTimeout(() => {
          isUserInteractingRef.current = false
          if (activeTab === 'books' && currentSlides.length > 1) {
            startAutoplay()
          }
        }, 3000)
      }
    }

    container.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      container.removeEventListener('scroll', handleScroll)
    }
  }, [activeTab, currentSlides.length, startAutoplay, stopAutoplay])

  // Handle mouse enter/leave to pause/resume autoplay
  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    const handleMouseEnter = () => {
      stopAutoplay()
    }

    const handleMouseLeave = () => {
      if (activeTab === 'books' && currentSlides.length > 1) {
        setTimeout(() => {
          if (!isUserInteractingRef.current) {
            startAutoplay()
          }
        }, 1000)
      }
    }

    container.addEventListener('mouseenter', handleMouseEnter)
    container.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      container.removeEventListener('mouseenter', handleMouseEnter)
      container.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [activeTab, currentSlides.length, startAutoplay, stopAutoplay])

  // Handle wheel events to allow vertical scrolling while preserving horizontal scroll
  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    const handleWheel = (e: WheelEvent) => {
      // Check if this is primarily a vertical scroll
      const isVerticalScroll = Math.abs(e.deltaY) > Math.abs(e.deltaX)

      if (isVerticalScroll) {
        // Vertical scroll - allow it to pass through to the page
        // Don't prevent default, let the browser handle vertical scrolling naturally
        return
      }

      // Horizontal scroll - handle within container only if there's horizontal scroll available
      if (Math.abs(e.deltaX) > 0 && container.scrollWidth > container.clientWidth) {
        // Only prevent default for horizontal scrolling when container can scroll horizontally
        const canScrollLeft = container.scrollLeft > 0
        const canScrollRight = container.scrollLeft < container.scrollWidth - container.clientWidth

        if ((e.deltaX < 0 && canScrollLeft) || (e.deltaX > 0 && canScrollRight)) {
          container.scrollLeft += e.deltaX
          e.preventDefault()
        }
      }
    }

    container.addEventListener('wheel', handleWheel, { passive: false })
    return () => {
      container.removeEventListener('wheel', handleWheel)
    }
  }, [])

  // Start/stop autoplay when tab or slides change
  useEffect(() => {
    if (activeTab === 'books' && currentSlides.length > 1 && !isLoadingBooks) {
      // Wait a bit before starting autoplay
      const timer = setTimeout(() => {
        startAutoplay()
      }, 2000)

      return () => {
        clearTimeout(timer)
        stopAutoplay()
      }
    } else {
      stopAutoplay()
    }
  }, [activeTab, currentSlides.length, isLoadingBooks, startAutoplay, stopAutoplay])

  // Handle tab change
  const handleTabChange = (tab: TabType) => {
    stopAutoplay() // Stop autoplay when tab changes
    setActiveTab(tab)
    setActiveSlideIndex(0)
    activeSlideIndexRef.current = 0 // Reset ref
    isUserInteractingRef.current = false // Reset interaction flag
    // Reset slide refs when tab changes
    slideRefs.current = []

    // Reset scroll position after a short delay to allow DOM update
    // Only reset horizontal scroll, don't cause page scroll
    setTimeout(() => {
      const container = scrollContainerRef.current
      if (container) {
        container.scrollLeft = 0
      }
      // Don't use scrollIntoView as it can cause page scroll
    }, 100)
  }

  return (
    <section className={styles.publicationsSection}>
      <section className={styles.publications}>
        <div className={styles.container}>
          {/* Header Section - Center aligned */}
          <div className={styles.header}>
            <h2 className={styles.title}>Our Publications</h2>
            <p className={styles.description}>
              From foundational texts to modern interpretations. Every publication reflects true yogic essence.
            </p>
            <Link href="#" className={styles.exploreMoreLink}>
              <span className={styles.exploreMoreText}>Explore More</span>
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
                        className={`${styles.slideImage} ${activeTab === 'books' ? styles.slideImageBooks : ''}`}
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
                      {/* {slide.features && slide.features.length > 0 && (
                      <ul className={styles.slideFeatures}>
                        {slide.features.map((feature, idx) => (
                          <li key={idx} className={styles.slideFeature}>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    )} */}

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
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile: Dots between image and content - Fixed position, outside scrolling container */}
            {currentSlides.length > 1 && (
              <div className={styles.dotsMobile}>
                {currentSlides.map((_, index) => (
                  <button
                    key={index}
                    className={`${styles.dot} ${activeSlideIndex === index ? styles.dotActive : ''}`}
                    onClick={() => {
                      isUserInteractingRef.current = true
                      stopAutoplay()
                      scrollToSlide(index, false)
                      setTimeout(() => {
                        isUserInteractingRef.current = false
                        if (activeTab === 'books' && currentSlides.length > 1) {
                          startAutoplay()
                        }
                      }, 3000)
                    }}
                    aria-label={`Go to slide ${index + 1}`}
                    aria-current={activeSlideIndex === index ? 'true' : 'false'}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Dot Navigation - Desktop only - Only show if more than one slide */}
          {currentSlides.length > 1 && (
            <div className={styles.dots}>
              {currentSlides.map((_, index) => (
                <button
                  key={index}
                  className={`${styles.dot} ${activeSlideIndex === index ? styles.dotActive : ''}`}
                  onClick={() => {
                    isUserInteractingRef.current = true
                    stopAutoplay()
                    scrollToSlide(index, false)
                    // Restart autoplay after delay (only for books tab)
                    setTimeout(() => {
                      isUserInteractingRef.current = false
                      if (activeTab === 'books' && currentSlides.length > 1) {
                        startAutoplay()
                      }
                    }, 3000)
                  }}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={activeSlideIndex === index ? 'true' : 'false'}
                />
              ))}
            </div>
          )}
        </div>
      </section>
      <div className={styles.experienceBgContainer}>
        <Image
          src="/assets/experience/dharna.svg"
          alt="Experience Background"
          width={210}
          height={60}
          className={styles.experienceBg}
        />
      </div>
    </section>
  )
}

