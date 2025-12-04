'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from './styles.module.scss'

// Signature offering items data - matching Figma structure exactly
const signatureOfferings = [
  {
    id: 1,
    title: '7 Day Yoga Health Camp',
    description:
      'An introductory course to yoga theory and practice in which students experience yogic lifestyle and learn',
    iconBg: '#ECF0F3', // fill_TM2GKC
    icon: '/assets/signature-offering/icon-7-day-camp.svg',
    image: '/assets/signature-offering/main-image.png',
    buttonText: 'Learn more',
  },
  {
    id: 2,
    title: '21 Day Better Living Course',
    description: 'An introductory course',
    iconBg: '#F3E5F5', // fill_XBYIMG
    icon: '/assets/signature-offering/icon-21-day.svg',
    image: '/assets/signature-offering/main-image.png',
  },
  {
    id: 3,
    title: 'Regular Asana Classes',
    description: 'Crafting digital excellence, one line of code at a time. Join us in the journey of Framer Development.',
    iconBg: '#F9FBE7', // fill_RUPX19
    icon: '/assets/signature-offering/icon-asana.svg',
    image: '/assets/signature-offering/main-image.png',
    buttonText: 'Become a Volunteer',
  },
  {
    id: 4,
    title: 'Children Regular Classes',
    description: '',
    iconBg: '#FBE9E7', // fill_YLTUVR
    icon: '/assets/signature-offering/icon-children.svg',
    image: '/assets/signature-offering/main-image.png',
  },
  {
    id: 5,
    title: '7 Month TTC',
    description: '',
    iconBg: '#F1F8E9', // fill_4ND455
    icon: '/assets/signature-offering/icon-7-month.svg',
    image: '/assets/signature-offering/main-image.png',
  },
]

export default function SignatureOffering() {
  const [activeItem, setActiveItem] = useState<number>(1) // First item (7 Day Yoga Health Camp) active by default

  const handleItemClick = (id: number) => {
    // Toggle: if clicking the same item, close it (mobile); otherwise open the clicked item
    // On desktop, clicking same item won't close (handled by CSS/behavior)
    setActiveItem(activeItem === id ? 0 : id) // Use 0 as closed state for mobile
  }
  
  const handleDesktopItemClick = (id: number) => {
    // Desktop: always switch to clicked item (one always open)
    setActiveItem(id)
  }

  // Ensure desktop always has one item active (never 0)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isDesktop = window.innerWidth >= 768
      if (isDesktop && activeItem === 0) {
        setActiveItem(1) // Ensure desktop always has an active item
      }
    }
  }, [activeItem])

  // Ensure activeItem is valid (not 0) for desktop, default to first item
  const validActiveItem = activeItem === 0 ? 1 : activeItem
  const activeOffering = signatureOfferings.find((item) => item.id === validActiveItem) || signatureOfferings[0]

  return (
    <section className={styles.outerSection}>
      <section className={styles.signatureOffering} role="region" aria-label="Our Signature Offering">
      <div className={styles.container}>
        {/* Header Content */}
        <div className={styles.header}>
          <h2 className={styles.title}>Our Signature offerings</h2>
          <p className={styles.mobileDescription}>
            Volunteering is the ultimate solution if you want to give back to society in a meaningful way. Come, be a part of The Yoga Institutes Volunteer Family by working for our social initiatives or the Institutes other activities.
          </p>
          <p className={styles.desktopDescription}>
            The unique offerings of The Yoga Institute have impacted and inspired millions of lives across the globe. Scroll through some of our signature offerings.
          </p>
        </div>

        {/* Main Content: Accordion + Image */}
        <div className={styles.content}>
          {/* Mobile: Accordion with Image Inside Cards - All items expandable */}
          <div className={styles.mobileAccordionContainer}>
            {signatureOfferings.map((item) => {
              const isActive = activeItem === item.id
              return (
                <div
                  key={item.id}
                  className={`${styles.mobileAccordionItem} ${isActive ? styles.mobileAccordionExpanded : styles.mobileAccordionCollapsed}`}
                >
                  {/* Image at top - only visible when expanded */}
                  {isActive && (
                    <div className={styles.mobileCardImageWrapper}>
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={344}
                        height={297}
                        className={styles.mobileCardImage}
                        priority={item.id === 1}
                        loading={item.id === 1 ? 'eager' : 'lazy'}
                      />
                    </div>
                  )}

                  {/* Content Section */}
                  <div className={styles.mobileCardContent}>
                    <button
                      className={styles.mobileCardHeader}
                      onClick={() => handleItemClick(item.id)}
                      aria-expanded={isActive}
                      aria-controls={`mobile-accordion-${item.id}`}
                    >
                      <div className={styles.iconTitleRow}>
                        <div className={styles.iconWrapper} style={{ backgroundColor: item.iconBg }}>
                          <Image
                            src={item.icon}
                            alt=""
                            width={24}
                            height={24}
                            className={styles.iconImage}
                            aria-hidden="true"
                          />
                        </div>
                        <h3 className={styles.accordionTitle}>{item.title}</h3>
                      </div>
                    </button>

                    {/* Expanded Content */}
                    {isActive && item.description && (
                      <div className={styles.mobileExpandedContent} id={`mobile-accordion-${item.id}`}>
                        <p className={styles.accordionDescription}>{item.description}</p>
                        {(item.buttonText || item.description) && (
                          <Link href="/courses" className={styles.volunteerLink}>
                            <span className={styles.volunteerLinkText}>
                              {item.buttonText || 'Learn more'}
                            </span>
                            <svg
                              className={styles.chevronIcon}
                              width="16"
                              height="16"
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
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Desktop: Accordion Container */}
          <div className={styles.accordionContainer}>
            <div className={styles.accordion}>
              {signatureOfferings.map((item) => {
                const isActive = validActiveItem === item.id
                return (
                  <div
                    key={item.id}
                    className={`${styles.accordionItem} ${isActive ? styles.accordionItemExpanded : styles.accordionItemCollapsed}`}
                  >
                    {isActive ? (
                      // Expanded Item Structure (matches layout_Y3LD6H from Figma)
                      <div className={styles.expandedItem}>
                        {/* Icon + Title Row (layout_I47051) */}
                        <div className={styles.iconTitleRow}>
                          <div className={styles.iconWrapper} style={{ backgroundColor: item.iconBg }}>
                            <Image
                              src={item.icon}
                              alt=""
                              width={24}
                              height={24}
                              className={styles.iconImage}
                              aria-hidden="true"
                            />
                          </div>
                          <h3 className={styles.accordionTitle}>{item.title}</h3>
                        </div>

                        {/* Expanded Content (layout_8WUNY6) */}
                        {item.description && (
                          <div className={styles.expandedContent}>
                            <p className={styles.accordionDescription}>{item.description}</p>
                            <Link href="/courses" className={styles.learnMoreLink}>
                              <span className={styles.learnMoreText}>{item.buttonText || 'Learn more'}</span>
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
                        )}
                      </div>
                    ) : (
                      // Collapsed Item Structure (matches layout_INLLQS from Figma)
                      <button
                        className={styles.collapsedItem}
                        onClick={() => handleDesktopItemClick(item.id)}
                        aria-expanded="false"
                        aria-controls={`accordion-content-${item.id}`}
                      >
                        <div className={styles.iconTitleRow}>
                          <div className={styles.iconWrapper} style={{ backgroundColor: item.iconBg }}>
                            <Image
                              src={item.icon}
                              alt=""
                              width={24}
                              height={24}
                              className={styles.iconImage}
                              aria-hidden="true"
                            />
                          </div>
                          <h3 className={styles.accordionTitle}>{item.title}</h3>
                        </div>
                      </button>
                    )}
                  </div>
                )
              })}
            </div>

            {/* View More Button (layout_UMLD2J) */}
            <div className={styles.viewMoreContainer}>
              <Link href="/courses" className={styles.viewMoreButton}>
                <span className={styles.viewMoreText}>View more</span>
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
          </div>

          {/* Mobile: View More Link */}
          <div className={styles.mobileViewMoreContainer}>
            <Link href="/courses" className={styles.mobileViewMoreButton}>
              <span className={styles.mobileViewMoreText}>View more</span>
              <svg
                className={styles.chevronIcon}
                width="24"
                height="24"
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

          {/* Desktop: Right Side Dynamic Image */}
          <div className={styles.desktopImageContainer}>
            <div className={styles.imageWrapper}>
              <Image
                src={activeOffering.image}
                alt={activeOffering.title}
                width={681}
                height={628}
                className={styles.offeringImage}
                priority={validActiveItem === 1}
                loading={validActiveItem === 1 ? 'eager' : 'lazy'}
                onError={(e) => {
                  // Fallback to placeholder if image fails to load
                  const target = e.target as HTMLImageElement
                  target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="681" height="628"%3E%3Crect width="681" height="628" fill="%23ECF0F3"/%3E%3C/svg%3E'
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* Decorative Text Overlay (layout_BM00JQ) */}
    <div className={styles.decorativeText}>
      <Image src="/assets/signature-offering/ashtang.svg" alt="Decorative Text" width={240} height={100} />
    </div>
    </section>
  )
}
