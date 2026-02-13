'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { BASE_URL_LOGO, BASE_URL_BOOK_BUTTON } from '@/lib/endpoints'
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
    }
  }

  // Sync video state with actual play/pause events
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handlePlay = () => setIsPlaying(true)
    const handlePause = () => setIsPlaying(false)

    video.addEventListener('play', handlePlay)
    video.addEventListener('pause', handlePause)

    // Ensure video stays paused on mount
    video.pause()
    setIsPlaying(false)

    return () => {
      video.removeEventListener('play', handlePlay)
      video.removeEventListener('pause', handlePause)
    }
  }, [])

  // Auto-pause when video is 65% scrolled out of view
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleScroll = () => {
      const rect = video.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // How much of the video is visible
      const visibleHeight = Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0);
      const totalHeight = rect.height;

      const visiblePercentage = (visibleHeight / totalHeight) * 100;

      // If less than 65% visible → auto pause
      if (visiblePercentage < 35 && !video.paused) {
        video.pause();
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  return (
    <section className={styles.hero} role="banner">
      {/* Background decorative SVG - optional */}
      <div className={styles.decorativeBg} aria-hidden="true" />




      {/* Video Container */}
      <div className={styles.videoContainer}>
        <div
          className={`${styles.thumbnail} ${isPlaying ? styles.thumbnailHidden : ''}`}
        >
          <Image
            src="/assets/hero/thumbnail_bg.webp"
            alt="Video thumbnail"
            fill
            priority
            fetchPriority="high"
            quality={50}
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
        </div>

        <video
          ref={videoRef}
          className={styles.video}
          muted
          loop
          playsInline
          preload="none"
          poster="/assets/hero/thumbnail_bg.webp"
          aria-label="Background video of The Yoga Institute"
        >
          <source
            src="https://nispand.s3.ap-south-1.amazonaws.com/Website+Video+-+4.7+MB.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Play/Pause Button Overlay */}
      <button
        onClick={togglePlay}
        className={styles.playButton}
        aria-label={isPlaying ? 'Pause video' : 'Play video'}
        aria-pressed={isPlaying}
      >
        <div className={styles.playButtonBg}>
          {isPlaying ? (
            <Image src='/icons/pause.svg' alt='Pause Button' width={26} height={26} />
          ) : (
            <Image src='/icons/play_svg.svg' alt='Play Button' width={26} height={26} />
          )}
        </div>
      </button>

      {/* Content Container */}
      <div
        className={`${styles.contentContainer} ${isPlaying ? styles.contentContainerHidden : ''
          }`}
      >
        <div className={styles.content}>
          {/* Heading */}
          <h1 className={styles.heading}>
            Begin your wellness journey with us
          </h1>

          {/* Description */}
          <div className={styles.descriptionContainer}>
            <p className={styles.description}>
              The Yoga Institute, worlds first yoga center, was established in 1918 by the legendary yogi Shri Yogendra Ji also known as the father of the modern yoga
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

            {/* <div className={styles.statDivider} aria-hidden="true" /> */}

            <div className={styles.statItem}>
              <div className={styles.statNumber}>10M+</div>
              <div className={styles.statLabel}>Live Impacted</div>
            </div>

            {/* <div className={styles.statDivider} aria-hidden="true" /> */}

            <div className={styles.statItemDes}>
              <div className={styles.statNumber}>50+</div>
              <div className={styles.statLabel}>Countries</div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`${styles.statsMobile} ${isPlaying ? styles.statsMobileHidden : ''
          }`}
      >
        <div className={styles.statItemMob}>
          <div className={styles.statNumberMob}>100+</div>
          <div className={styles.statLabelMob}>Years Legacy</div>
        </div>

        <div className={styles.statDividerMob} aria-hidden="true" />

        <div className={styles.statItemMob}>
          <div className={styles.statNumberMob}>10M+</div>
          <div className={styles.statLabelMob}>Live Impacted</div>
        </div>

        <div className={styles.statDividerMob} aria-hidden="true" />

        <div className={styles.statItemMob}>
          <div className={styles.statNumberMob}>50+</div>
          <div className={styles.statLabelMob}>Countries</div>
        </div>
      </div>
    </section>
  )
}

