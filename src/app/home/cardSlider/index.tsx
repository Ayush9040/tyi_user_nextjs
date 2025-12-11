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
                              <Link href={card.ctaLink} className={styles.cardCta}>
                                <span className={styles.cardCtaText}>{card.ctaText}</span>
                                <svg
                                  className={styles.cardCtaIcon}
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
  )
}