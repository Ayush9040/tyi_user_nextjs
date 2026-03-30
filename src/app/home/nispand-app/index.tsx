'use client'

import Image from 'next/image'
import Link from 'next/link'
import styles from './styles.module.scss'
import { storeLinks } from './data'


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
            <Link href={storeLinks.apple} className={styles.storeLink}>
              <Image
                src="/assets/nispand-app/Store.svg"
                alt="Download on the App Store"
                width={148}
                height={47}
                className={styles.storeImage}
              />
            </Link>
            <Link href={storeLinks.google} className={styles.storeLink}>
              <Image
                src="/assets/nispand-app/Store-1.svg"
                alt="Get it on Google Play"
                width={149}
                height={47}
                className={styles.storeImage}
              />
            </Link>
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

