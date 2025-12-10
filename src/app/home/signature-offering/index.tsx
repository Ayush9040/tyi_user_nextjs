'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from './styles.module.scss'
import type { SignatureOfferingItem } from './api'

// API URL
const SIGNATURE_OFFERING_API_URL =
  "https://tyi-test.theyogainstitute.org/cms-redis-api/v1/featuredItems/2/user/itemList";

// Default icon background colors
const defaultIconBgs = ['#ECF0F3', '#F3E5F5', '#F9FBE7', '#FBE9E7', '#F1F8E9'];
const defaultIcon = '/assets/signature-offering/icon-7-day-camp.svg';
const defaultImage = '/assets/signature-offering/main-image.png';

// Client Component - Fetches data on client side (visible in Network tab)
const SignatureOffering = () => {
  const [signatureOfferings, setSignatureOfferings] = useState<SignatureOfferingItem[]>([])
  const [activeItem, setActiveItem] = useState<number>(0)

  // Fetch data on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(SIGNATURE_OFFERING_API_URL, {
          method: 'GET',
          headers: {
            'Accept': 'application/json',
          },
          cache: 'no-store', // Always fetch fresh data
        })

        if (!response.ok) {
          console.warn("Signature Offering API returned non-200 status", response.status);
          return;
        }

        const apiData = await response.json();
        
        // Extract items from response
        let items: any[] = [];
        if (Array.isArray(apiData.data)) {
          items = apiData.data;
        } else if (Array.isArray(apiData.items)) {
          items = apiData.items;
        } else if (apiData.data && typeof apiData.data === 'object' && 'data' in apiData.data && Array.isArray((apiData.data as any).data)) {
          items = (apiData.data as any).data;
        } else if (Array.isArray(apiData)) {
          items = apiData;
        }

        // Transform and limit to first 5 items
        const transformed: SignatureOfferingItem[] = items.slice(0, 5).map((item: any, index: number) => {
          const title = item.title || item.name || `Item ${index + 1}`;
          const description = item.desc || item.description || '';
          const icon = item.icon || item.iconUrl || defaultIcon;
          const image = item.thumbImage || item.image || item.imageUrl || item.featuredImage || defaultImage;
          const imageMobile = item.thumbImageMobile || item.thumbImage || item.image || item.imageUrl || item.featuredImage || defaultImage;
          const link = item.slug || '/courses';
          const buttonText = item.buttonText || item.ctaText || 'Learn more';
          const iconBg = defaultIconBgs[index % defaultIconBgs.length];
          const id = typeof item.id === 'number' ? item.id : (item._id ? parseInt(item._id.slice(-8), 16) % 100000 : index + 1);

          return {
            id,
            title,
            description,
            iconBg,
            icon,
            image,
            imageMobile,
            link,
            buttonText,
          };
        });

        setSignatureOfferings(transformed);
        if (transformed.length > 0) {
          setActiveItem(transformed[0].id);
        }
      } catch (error) {
        console.error("Failed to fetch signature offerings", error);
      }
    }

    fetchData();
  }, []);

  // Autoplay through items every 5s (infinite loop)
  useEffect(() => {
    if (!signatureOfferings.length) return;
    const ids = signatureOfferings.map((item) => item.id);
    const intervalId = setInterval(() => {
      setActiveItem((prev) => {
        const idx = ids.indexOf(prev);
        const nextId = ids[(idx + 1 + ids.length) % ids.length];
        return nextId;
      });
    }, 5000);

    return () => clearInterval(intervalId);
  }, [signatureOfferings]);

  if (!signatureOfferings.length) {
    return null;
  }

  // Use first item as active for initial render
  const activeOffering = signatureOfferings.find((item) => item.id === activeItem) || signatureOfferings[0]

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
                    {/* Image at top - only visible when expanded - Use mobile image */}
                    {isActive && (
                      <div className={styles.mobileCardImageWrapper}>
                        <Image
                          src={item.imageMobile}
                          alt={item.title}
                          width={344}
                          height={297}
                          className={styles.mobileCardImage}
                          priority={item.id === signatureOfferings[0]?.id}
                          loading={item.id === signatureOfferings[0]?.id ? 'eager' : 'lazy'}
                        />
                      </div>
                    )}

                    {/* Content Section */}
                    <div className={styles.mobileCardContent}>
                      <button
                        className={styles.mobileCardHeader}
                        onClick={() => setActiveItem(activeItem === item.id ? 0 : item.id)}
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
                            <Link href={item.link} className={styles.volunteerLink}>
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
                  const isActive = activeItem === item.id
                  return (
                    <div
                      key={item.id}
                      className={`${styles.accordionItem} ${isActive ? styles.accordionItemExpanded : styles.accordionItemCollapsed}`}
                    >
                      {isActive ? (
                        <div className={styles.expandedItem}>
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
                          {item.description && (
                            <div className={styles.expandedContent}>
                              <p className={styles.accordionDescription}>{item.description}</p>
                              <Link href={item.link} className={styles.learnMoreLink}>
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
                        <button
                          className={styles.collapsedItem}
                          onClick={() => setActiveItem(item.id)}
                          aria-expanded="false"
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

              {/* View More Button */}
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
            {activeOffering && (
              <div className={styles.desktopImageContainer}>
                <div className={styles.imageWrapper}>
                  <Image
                    src={activeOffering.image}
                    alt={activeOffering.title}
                    width={681}
                    height={628}
                    className={styles.offeringImage}
                    priority={true}
                    loading="eager"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
      {/* Decorative Text Overlay */}
      <div className={styles.decorativeText}>
        <Image src="/assets/signature-offering/ashtang.svg" alt="Decorative Text" width={240} height={100} />
      </div>
    </section>
  )
}

export default SignatureOffering
