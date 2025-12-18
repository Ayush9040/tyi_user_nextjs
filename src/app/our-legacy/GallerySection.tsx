'use client'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import styles from './GallerySection.module.scss'

interface GalleryImage {
  src: string
  alt: string
  className: string
}

interface GallerySectionProps {
  imageSets: GalleryImage[][]
}

export default function GallerySection({ imageSets }: GallerySectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [galleryIndex, setGalleryIndex] = useState(0)
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([])
  const [isMobile, setIsMobile] = useState(false)

  // Check if mobile on mount and resize
  // Mobile breakpoint is now < 640px (was 768px) so 768px shows desktop layout
  useEffect(() => {
    const checkMobile = () => {
      const wasMobile = isMobile
      const nowMobile = typeof window !== 'undefined' && window.innerWidth < 640
      setIsMobile(nowMobile)
      // Reset slide when switching between mobile/desktop
      if (wasMobile !== nowMobile) {
        setCurrentSlide(0)
      }
    }
    // Check immediately on mount
    if (typeof window !== 'undefined') {
      checkMobile()
      window.addEventListener('resize', checkMobile)
      return () => window.removeEventListener('resize', checkMobile)
    }
  }, [isMobile])

  // Transform imageSets for mobile: custom layout
  // Slide 1: images 0, 1 (top) + image 3 (bottom wide)
  // Slide 2: image 2 (top) + images 4, 5 (bottom)
  const getMobileImageSets = (): GalleryImage[][] => {
    const mobileSets: GalleryImage[][] = []
    imageSets.forEach((slide) => {
      if (slide.length >= 6) {
        // Mobile Slide 1: images 0, 1 (top) + image 3 (bottom wide)
        mobileSets.push([
          slide[0], // yogendra_full
          slide[1], // yogendra_fam
          slide[3], // yoga_institution_newyork (wide)
        ])
        // Mobile Slide 2: image 2 (top) + images 4, 5 (bottom)
        mobileSets.push([
          slide[2], // yogendra-himself
          slide[4], // yogendra_slider
          slide[5], // yogendra_friend
        ])
      }
    })
    return mobileSets
  }

  // Calculate displayImageSets
  const displayImageSets = isMobile ? getMobileImageSets() : imageSets

  const goNext = () => {
    setCurrentSlide((prev) => (prev + 1) % displayImageSets.length)
  }

  const goPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + displayImageSets.length) % displayImageSets.length)
  }

  // Open gallery popup
  const openGallery = (images: GalleryImage[], index: number) => {
    setGalleryImages(images)
    setGalleryIndex(index)
    setGalleryOpen(true)
    document.body.style.overflow = 'hidden'
  }

  // Close gallery popup
  const closeGallery = () => {
    setGalleryOpen(false)
    document.body.style.overflow = ''
  }

  // Keyboard navigation for gallery
  useEffect(() => {
    if (!galleryOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeGallery()
      if (e.key === 'ArrowLeft')
        setGalleryIndex((i) => (i - 1 + galleryImages.length) % galleryImages.length)
      if (e.key === 'ArrowRight')
        setGalleryIndex((i) => (i + 1) % galleryImages.length)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [galleryOpen, galleryImages.length])

  if (imageSets.length === 0 || imageSets[0].length === 0) {
    return null
  }

  // Ensure displayImageSets has content
  if (displayImageSets.length === 0) {
    return null
  }

  return (
    <div className={styles.container}>
      <div className={styles.swiperContainer}>
        <button
          onClick={goPrev}
          className={`${styles.navButton} ${styles.left}`}
          aria-label="Previous Slide"
          disabled={currentSlide === 0 && displayImageSets.length <= 1}
        >
          ❮
        </button>

        <div className={styles.swiperWrapper}>
          <div
            className={styles.swiperTrack}
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {displayImageSets.map((slideImages, slideIndex) => {
              // Ensure slideImages has content
              if (!slideImages || slideImages.length === 0) {
                return null
              }
              // For mobile: different layouts for slide 1 and slide 2
              // For desktop: show 6 images (3 top + 3 bottom with wide image)
              const isMobileSlide = isMobile && slideImages.length === 3
              const isMobileSlide1 = isMobileSlide && slideIndex % 2 === 0 // First mobile slide
              const isMobileSlide2 = isMobileSlide && slideIndex % 2 === 1 // Second mobile slide
              
              return (
                <div key={slideIndex} className={styles.slide}>
                  <div className={styles.collageGrid}>
                    {isMobileSlide1 ? (
                      // Mobile Slide 1: 2 images top + 1 wide image bottom
                      <>
                        <div className={styles.mobileTopRow}>
                          {slideImages.slice(0, 2).map((image, imageIndex) => (
                            <div
                              key={`mobile-top-${slideIndex}-${imageIndex}`}
                              className={`${styles.collageItem} ${image.className}`}
                              style={{ cursor: 'pointer' }}
                              onClick={() => openGallery(slideImages, imageIndex)}
                            >
                              <Image
                                src={image.src}
                                alt={image.alt}
                                loading="lazy"
                                fill
                                sizes="(max-width: 768px) 50vw, 33vw"
                                className={styles.image}
                                style={{ objectFit: 'cover' }}
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement
                                  target.onerror = null
                                  target.src =
                                    'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/8df2aae6-c8e0-44b5-a87e-d38a737b3b65.png'
                                }}
                              />
                            </div>
                          ))}
                        </div>
                        <div className={styles.mobileBottomRow}>
                          {slideImages.slice(2, 3).map((image, imageIndex) => (
                            <div
                              key={`mobile-bottom-${slideIndex}-${imageIndex}`}
                              className={`${styles.collageItem} ${image.className}`}
                              style={{ 
                                cursor: 'pointer',
                                gridColumn: 'span 2'
                              }}
                              onClick={() => openGallery(slideImages, 2)}
                            >
                              <Image
                                src={image.src}
                                alt={image.alt}
                                loading="lazy"
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className={styles.image}
                                style={{ objectFit: 'cover' }}
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement
                                  target.onerror = null
                                  target.src =
                                    'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/8df2aae6-c8e0-44b5-a87e-d38a737b3b65.png'
                                }}
                              />
                            </div>
                          ))}
                        </div>
                      </>
                    ) : isMobileSlide2 ? (
                      // Mobile Slide 2: 1 image top + 2 images bottom
                      <>
                        <div className={styles.mobileTopRowSingle}>
                          {slideImages.slice(0, 1).map((image, imageIndex) => (
                            <div
                              key={`mobile-top-single-${slideIndex}-${imageIndex}`}
                              className={`${styles.collageItem} ${image.className}`}
                              style={{ cursor: 'pointer' }}
                              onClick={() => openGallery(slideImages, imageIndex)}
                            >
                              <Image
                                src={image.src}
                                alt={image.alt}
                                loading="lazy"
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className={styles.image}
                                style={{ objectFit: 'cover' }}
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement
                                  target.onerror = null
                                  target.src =
                                    'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/8df2aae6-c8e0-44b5-a87e-d38a737b3b65.png'
                                }}
                              />
                            </div>
                          ))}
                        </div>
                        <div className={styles.mobileBottomRow}>
                          {slideImages.slice(1, 3).map((image, imageIndex) => {
                            const actualIndex = 1 + imageIndex
                            return (
                              <div
                                key={`mobile-bottom-${slideIndex}-${imageIndex}`}
                                className={`${styles.collageItem} ${image.className}`}
                                style={{ cursor: 'pointer' }}
                                onClick={() => openGallery(slideImages, actualIndex)}
                              >
                                <Image
                                  src={image.src}
                                  alt={image.alt}
                                  loading="lazy"
                                  fill
                                  sizes="(max-width: 768px) 50vw, 25vw"
                                  className={styles.image}
                                  style={{ objectFit: 'cover' }}
                                  onError={(e) => {
                                    const target = e.target as HTMLImageElement
                                    target.onerror = null
                                    target.src =
                                      'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/8df2aae6-c8e0-44b5-a87e-d38a737b3b65.png'
                                  }}
                                />
                              </div>
                            )
                          })}
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Desktop layout: Top row: 3 portrait images */}
                        <div className={styles.topRow}>
                          {slideImages.slice(0, 3).map((image, imageIndex) => (
                            <div
                              key={`top-${slideIndex}-${imageIndex}`}
                              className={`${styles.collageItem} ${image.className}`}
                              style={{ cursor: 'pointer' }}
                              onClick={() => openGallery(slideImages, imageIndex)}
                            >
                              <Image
                                src={image.src}
                                alt={image.alt}
                                loading="lazy"
                                fill
                                sizes="(max-width: 768px) 33vw, 25vw"
                                className={styles.image}
                                style={{ objectFit: 'cover' }}
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement
                                  target.onerror = null
                                  target.src =
                                    'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/8df2aae6-c8e0-44b5-a87e-d38a737b3b65.png'
                                }}
                              />
                            </div>
                          ))}
                        </div>

                        {/* Bottom row: 1 wide image (index 3) + 2 portrait images (indices 4 and 5) */}
                        <div className={styles.bottomRow}>
                          {slideImages.slice(3).map((image, imageIndex) => {
                            const actualIndex = 3 + imageIndex
                            const isWideImage = imageIndex === 0 // First image in bottom row is wide
                            return (
                              <div
                                key={`bottom-${slideIndex}-${imageIndex}`}
                                className={`${styles.collageItem} ${image.className}`}
                                style={{ 
                                  cursor: 'pointer',
                                  gridColumn: isWideImage ? 'span 2' : 'span 1'
                                }}
                                onClick={() => openGallery(slideImages, actualIndex)}
                              >
                                <Image
                                  src={image.src}
                                  alt={image.alt}
                                  loading="lazy"
                                  fill
                                  sizes="(max-width: 768px) 33vw, 25vw"
                                  className={styles.image}
                                  style={{ objectFit: 'cover' }}
                                  onError={(e) => {
                                    const target = e.target as HTMLImageElement
                                    target.onerror = null
                                    target.src =
                                      'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/8df2aae6-c8e0-44b5-a87e-d38a737b3b65.png'
                                  }}
                                />
                              </div>
                            )
                          })}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <button
          onClick={goNext}
          className={`${styles.navButton} ${styles.right}`}
          aria-label="Next Slide"
          disabled={currentSlide === displayImageSets.length - 1 || displayImageSets.length <= 1}
        >
          ❯
        </button>
      </div>

      {/* Gallery Popup */}
      {galleryOpen && galleryImages.length > 0 && (
        <div
          className={styles.galleryPopup}
          onClick={closeGallery}
        >
          <button
            className={styles.closeButton}
            onClick={(e) => {
              e.stopPropagation()
              closeGallery()
            }}
            aria-label="Close"
          >
            ×
          </button>
          <button
            className={styles.popupNavButton}
            style={{ left: 24, display: galleryImages.length > 1 ? 'block' : 'none' }}
            onClick={(e) => {
              e.stopPropagation()
              setGalleryIndex((i) => (i - 1 + galleryImages.length) % galleryImages.length)
            }}
            aria-label="Previous"
          >
            &#8592;
          </button>
          <div className={styles.popupImageContainer} onClick={(e) => e.stopPropagation()}>
            <Image
              src={galleryImages[galleryIndex]?.src}
              alt={galleryImages[galleryIndex]?.alt}
              fill
              className={styles.popupImage}
              style={{ objectFit: 'contain' }}
            />
          </div>
          <button
            className={styles.popupNavButton}
            style={{ right: 24, display: galleryImages.length > 1 ? 'block' : 'none' }}
            onClick={(e) => {
              e.stopPropagation()
              setGalleryIndex((i) => (i + 1) % galleryImages.length)
            }}
            aria-label="Next"
          >
            &#8594;
          </button>
        </div>
      )}
    </div>
  )
}
