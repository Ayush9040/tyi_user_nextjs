'use client'

import Image from 'next/image'
import Link from 'next/link'
import styles from './styles.module.scss'
import { socialInitiatives } from './data'

const firstRow = socialInitiatives.slice(0, 2)
const secondRow = socialInitiatives.slice(2)

const InitiativeCard = ({
  title,
  image,
  priority = false,
  className,
  sizes,
}: {
  title: string
  image: string
  priority?: boolean
  className?: string
  sizes?: string
}) => (
  <article className={`${styles.card} ${className || ''}`}>
    <div className={styles.cardImage}>
      <Image src={image} alt={title} fill priority={priority} sizes={sizes} />
    </div>
    <div className={styles.cardOverlay}>
      <h3 className={styles.cardTitle}>{title}</h3>
    </div>
  </article>
)

export default function SocialResponsibility() {
  return (
    <section className={styles.outerSection}>
      <section className={styles.socialResponsibility} role="region" aria-label="Social Responsibility">
        <div className={styles.container}>
          

          <div className={styles.desktopRows}>
         
            <div className={`${styles.desktopRow} ${styles.desktopRowTop}`}>
            <div className={styles.header}>
            {/* <p className={styles.label}>Community Impact</p> */}
            <h2 className={styles.title}>Social Responsibility</h2>
            <p className={styles.description}>
              From the very beginning, it has been important for us to balance spreading awareness of yoga with
              social responsibility, and to find meaningful ways to give back to the community.
            </p>

            <Link href="/social-responsibility" className={styles.ctaLink}>
              <span>Explore more</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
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
              {firstRow.map((initiative, idx) => (
                <InitiativeCard
                  key={initiative.id}
                  title={initiative.title}
                  image={initiative.image}
                  priority={idx === 0}
                  sizes="(min-width: 1280px) 35vw, 45vw"
                />
              ))}
            </div>
            <div className={`${styles.desktopRow} ${styles.desktopRowBottom}`}>
              {secondRow.map((initiative, idx) => (
                <InitiativeCard
                  key={initiative.id}
                  title={initiative.title}
                  image={initiative.image}
                  priority={idx === 0}
                  sizes="(min-width: 1280px) 22vw, 30vw"
                />
              ))}
            </div>
          </div>

          <div className={styles.cardsSlider} aria-label="Social responsibility initiatives">
            <div className={styles.sliderTrack}>
              {socialInitiatives.map((initiative) => (
                <InitiativeCard
                  key={`${initiative.id}-mobile`}
                  title={initiative.title}
                  image={initiative.image}
                  sizes="80vw"
                  className={styles.sliderCard}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className={styles.decorativePattern}>
        <Image src="/assets/social-responsibility/background-pattern.svg" alt="" fill priority aria-hidden="true" />
      </div>
    </section>
  )
}

