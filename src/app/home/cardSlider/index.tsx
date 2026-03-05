'use client'

import styles from './styles.module.scss';
import Link from 'next/link';
import Image from 'next/image';
import type { WhatsNewCard } from '../whats-new/api';

interface CardSliderProps {
  card: WhatsNewCard;
}

export default function CardSlider({ card }: CardSliderProps) {
  return (
    <div className={styles.card} style={{ backgroundColor: card.cardBg || undefined }}>
      <div className={styles.cardImageWrapper}>
        <Image
          src={card.image}
          alt={card.imageAlt}
          width={405}
          height={417}
          className={styles.cardImage}
          loading='lazy'
          quality={60}
          sizes="(min-width: 1024px) 405px, (min-width: 768px) 50vw, 90vw"
          onError={e => {
            const target = e.target as HTMLImageElement
            target.src =
              'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="405" height="417"%3E%3Crect width="405" height="417" fill="%23ECF0F3"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" font-family="Arial" font-size="18" fill="%23666"%3EImage%3C/text%3E%3C/svg%3E'
          }}
        />
      </div>

      <div className={styles.cardContent}>
        <h3 className={styles.cardTitle}>{card.title}</h3>
        <p className={styles.cardDescription}>{card.description}</p>
        <Link href={`#`} className={styles.cardCta}>
          <span className={styles.cardCtaText}>{card.ctaText}</span>
          <svg
            className={styles.cardCtaIcon}
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M1 11L11 1"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M3 1H11V9"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </div>
  )
}