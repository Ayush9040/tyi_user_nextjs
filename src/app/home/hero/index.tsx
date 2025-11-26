'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { BASE_URL_LOGO, BASE_URL_BOOK_BUTTON } from '@/lib/endPoints'
import styles from './styles.module.scss'

export default function Hero() {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  // Ensure video stays paused on mount
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.pause()
      setIsPlaying(false)
    }
  }, [])

  return (
    <section className={styles.hero} role="banner">
      {/* Background decorative SVG - optional */}
      <div className={styles.decorativeBg} aria-hidden="true" />

      {/* Video Container */}
      <div className={styles.videoContainer}>
        <video
          ref={videoRef}
          className={styles.video}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Background video of The Yoga Institute"
        >
          <source
            src="https://nispand.s3.ap-south-1.amazonaws.com/Website+Video+-+4.7+MB.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>

        {/* Play/Pause Button Overlay */}
        <button
          onClick={togglePlay}
          className={styles.playButton}
          aria-label={isPlaying ? 'Pause video' : 'Play video'}
          aria-pressed={isPlaying}
        >
          <div className={styles.playButtonBg}>
            <svg
              viewBox="0 0 26 26"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={styles.playIcon}
              aria-hidden="true"
            >
              {isPlaying ? (
                // Pause icon
                <g>
                  <rect x="8" y="6" width="3" height="14" fill="white" />
                  <rect x="15" y="6" width="3" height="14" fill="white" />
                </g>
              ) : (
                // Play icon
                <path
                  d="M9.98 7.3L19.72 13L9.98 18.7V7.3Z"
                  fill="white"
                />
              )}
            </svg>
          </div>
        </button>
      </div>

      {/* Content Container */}
      <div className={styles.contentContainer}>
        <div className={styles.content}>
          {/* Heading */}
          <h1 className={styles.heading}>
            Begin your wellness journey with us
          </h1>

          {/* Description */}
          <div className={styles.descriptionContainer}>
            <p className={styles.description}>
              The Yoga Institute, world's first yoga center, was established in 1918 by the legendary yogi Shri Yogendra Ji also known as the father of the modern yoga
            </p>
          </div>

          {/* CTA Buttons */}
          <div className={styles.ctaButtons}>
            <Link
              href={`${BASE_URL_LOGO}get-started`}
              className={styles.primaryButton}
            >
              Get Started
            </Link>
            <Link
              href={`${BASE_URL_BOOK_BUTTON}program-finder`}
              className={styles.secondaryButton}
            >
              Program Finder
            </Link>
          </div>

          {/* Stats Section */}
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>100+</div>
              <div className={styles.statLabel}>Years Legacy</div>
            </div>

            <div className={styles.statDivider} aria-hidden="true" />

            <div className={styles.statItem}>
              <div className={styles.statNumber}>10M+</div>
              <div className={styles.statLabel}>Live Impacted</div>
            </div>

            <div className={styles.statDivider} aria-hidden="true" />

            <div className={styles.statItem}>
              <div className={styles.statNumber}>50+</div>
              <div className={styles.statLabel}>Countries</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

