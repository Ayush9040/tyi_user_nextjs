'use client'

import Image from 'next/image'
import Link from 'next/link'
import styles from './styles.module.scss'
import { storeLinks } from './data'

type StoreVariant = 'apple' | 'google'

const StoreButton = ({ variant, href }: { variant: StoreVariant; href: string }) => {
  const subtitle = variant === 'apple' ? 'Download on the' : 'Get it on'
  const label = variant === 'apple' ? 'App Store' : 'Google Play'

  return (
    <Link href={href} className={styles.storeButton}>
      <span className={styles.storeIcon} aria-hidden="true">
        {variant === 'apple' ? (
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
            <path
              d="M23.2 18.7c-.5 1.2-.8 1.7-1.5 2.7-1 1.5-2.4 3.4-4.2 3.4-1.6 0-2-.9-3.8-.9-1.8 0-2.3.9-3.8.9-1.8 0-3.2-1.9-4.2-3.4-3-4.5-3.3-9.8-1.5-12.6 1-1.6 2.6-2.6 4.1-2.6 1.9 0 3 .9 4.5.9 1.4 0 2.3-.9 4.4-.9 1.7 0 3.5.9 4.5 2.4-3.9 2.2-3.3 7.6.5 9.1zM18.8 4.9c.8-1 .4-3.2-.6-4.6-1.2.3-2.6 1.3-3.4 2.4-.7 1-.9 2.2-.8 3.4 1.3.1 2.7-.7 3.8-1.2z"
              fill="white"
            />
          </svg>
        ) : (
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M2 3.5L20 16 2 28.5z" fill="#31B057" />
            <path d="M2 3.5L20 16 12.5 21 2 28.5z" fill="#F6B704" />
            <path d="M2 3.5L12.5 12 20 16 12.5 21z" fill="#EA4335" />
            <path d="M12.5 21L20 16l9.5 6.8L12.5 21z" fill="#4285F4" />
          </svg>
        )}
      </span>
      <span className={styles.storeText}>
        <span>{subtitle}</span>
        <strong>{label}</strong>
      </span>
    </Link>
  )
}

export default function NispandApp() {
  return (
    <section className={styles.section} role="region" aria-label="Nispand Meditation App">
      <div className={styles.stars} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.textBlock}>
          {/* <p className={styles.kicker}>Meditation • Wellness</p> */}
          <h2 className={styles.title}>Nispand Meditation App</h2>
          <p className={styles.description}>
            Nispand, created with knowledge of over 100 years, is the premium meditation and sleep app featuring the
            world’s largest collection of meditation clips, binaural beats, solfeggio frequencies, mantras, sleep music,
            and the world’s first intelligent stress monitor.
          </p>

          <div className={styles.storeRow}>
            <StoreButton variant="apple" href={storeLinks.apple} />
            <StoreButton variant="google" href={storeLinks.google} />
          </div>
        </div>

        <div className={styles.mockupWrapper}>
          <Image
            src="/assets/nispand-app/hand.webp"
            alt="Hand holding the Nispand meditation app"
            width={440}
            height={720}
            priority
            sizes="(min-width: 1024px) 40vw, 80vw"
          />
        </div>
      </div>
    </section>
  )
}

