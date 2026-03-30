'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import CardSliderSwiper from '../cardSlider/swiperCode'
import styles from './styles.module.scss'
import type { WhatsNewCard } from './api'

// API URL
const WHATS_NEW_API_URL =
  "https://tyi-test.theyogainstitute.org/cms-redis-api/v1/featuredItems/1/user/itemList";

// Default image fallback
const defaultImage = '/assets/whats-new/card-1-image.png';

// Client Component - Fetches data on client side (visible in Network tab)
const WhatsNew = () => {
  const [whatsNewCards, setWhatsNewCards] = useState<WhatsNewCard[]>([])
  const [isMounted, setIsMounted] = useState(false)

  // Set mounted state
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Fetch data on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(WHATS_NEW_API_URL, {
          method: 'GET',
          headers: {
            'Accept': 'application/json',
          },
          cache: 'no-store', // Always fetch fresh data
        })

        if (!response.ok) {
          console.warn("What's New API returned non-200 status", response.status);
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

        // Transform all items
        const transformed: WhatsNewCard[] = items.map((item: any, index: number) => {
          const title = item.title || item.name || `Item ${index + 1}`;
          const description = item.desc || item.description || '';
          const image = item.thumbImage || item.image || item.imageUrl || item.featuredImage || defaultImage;
          const imageAlt = title;
          const ctaText = item.buttonText || item.ctaText || 'Explore in detail';
          const ctaLink = item.slug || '/courses';
          const id = typeof item.id === 'number' ? item.id : (item._id ? parseInt(item._id.slice(-8), 16) % 100000 : index + 1);

          return {
            id,
            title,
            description,
            image,
            imageAlt,
            ctaText,
            ctaLink,
          };
        });

        setWhatsNewCards(transformed);
      } catch (error) {
        console.error("Failed to fetch what's new items", error);
      }
    }

    fetchData();
  }, []);

  if (!isMounted || !whatsNewCards.length) {
    return null;
  }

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
            <Link href="#" className={styles.exploreMoreLink}>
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
            <CardSliderSwiper cards={whatsNewCards} />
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

export default WhatsNew
