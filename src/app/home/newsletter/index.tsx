'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from './styles.module.scss'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || isSubmitting) return

    setIsSubmitting(true)
    // TODO: Add actual newsletter subscription API call
    console.log('Subscribing email:', email)
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      setEmail('')
      alert('Thank you for subscribing!')
    }, 1000)
  }

  return (
    <section className={styles.newsletter}>
      <div className={styles.container}>
        {/* Magazine Images - Top on mobile, Right on desktop */}
        <div className={styles.magazineBlock}>
          <div className={styles.magazineStack}>
            {/* Back magazine (third layer) */}
            <div className={`${styles.magazineCard} ${styles.magazineBack}`}>
              <Image
                src="/assets/newsletter/magazine-3.svg"
                alt="Yoga Sattva Magazine - Issue 3"
                width={200}
                height={280}
                className={styles.magazineImage}
                priority={false}
              />
            </div>
            
            {/* Middle magazine (second layer) */}
            <div className={`${styles.magazineCard} ${styles.magazineMiddle}`}>
              <Image
                src="/assets/newsletter/magazine-2.svg"
                alt="Yoga Sattva Magazine - Issue 2"
                width={200}
                height={280}
                className={styles.magazineImage}
                priority={false}
              />
            </div>
            
            {/* Front magazine (first layer) */}
            <div className={`${styles.magazineCard} ${styles.magazineFront}`}>
              <Image
                src="/assets/newsletter/magazine-1.svg"
                alt="Yoga Sattva Magazine - Issue 1"
                width={200}
                height={280}
                className={styles.magazineImage}
                priority={true}
              />
            </div>
          </div>
        </div>

        {/* Left Block - Text and Form */}
        <div className={styles.contentBlock}>
          <div className={styles.textContent}>
            <h2 className={styles.heading}>Subscribe to our Free Monthly e-newsletter</h2>
            <p className={styles.description}>
              Sign up today Writing copy is time-consuming and difficult. Headlime's artificial intelligence can take your thoughts.
            </p>
            <Link href="/newsletter" className={styles.exploreLink}>
              <span className={styles.exploreText}>Explore More</span>
              <svg
                className={styles.arrowIcon}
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

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputRow}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className={styles.emailInput}
                required
                aria-label="Email address"
              />
              <button
                type="submit"
                className={styles.subscribeButton}
                disabled={isSubmitting}
                aria-label="Subscribe to newsletter"
              >
                {isSubmitting ? 'Subscribing...' : 'Subscribe Now'}
              </button>
            </div>
            <p className={styles.disclaimer}>
              Weekly newsletter only. No spam, unsubscribe at any time.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

