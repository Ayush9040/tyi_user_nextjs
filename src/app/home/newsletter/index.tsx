'use client'

import { useState } from 'react'
import Image from 'next/image'
import styles from './styles.module.scss'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isSubmitting) return

    const trimmedEmail = email.trim()

    if (!trimmedEmail) {
      setError('Please enter your email address.')
      setSuccessMessage('')
      return
    }

    if (!emailPattern.test(trimmedEmail)) {
      setError('Your email address is not correct.')
      setSuccessMessage('')
      return
    }

    setError('')
    setSuccessMessage('')
    setIsSubmitting(true)

    try {
      const response = await fetch(
        'https://tyi-test.theyogainstitute.org/auth-api/v2/ali/newslettermail',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email: trimmedEmail }),
        }
      )

      if (!response.ok) {
        throw new Error('Request failed')
      }

      setEmail('')
      setSuccessMessage('Thanks for subscribing!')
    } catch (err) {
      setError('Something went wrong. Please try again.')
      setSuccessMessage('')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className={styles.newsletter}>
      <div className={styles.wrapper}>
        <div className={styles.card}>
          <div className={styles.textContent}>
            <h2 className={styles.heading}>Subscribe to our Free Monthly e-newsletter</h2>
            <p className={styles.description}>
              Sign up today Writing copy is time-consuming and difficult. Headlimes artificial intelligence can take your thoughts.
            </p>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.inputRow}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className={styles.emailInput}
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
              {error && (
                <p className={styles.errorMessage} role="alert" aria-live="polite">
                  {error}
                </p>
              )}
              {!error && successMessage && (
                <p className={styles.successMessage} role="status" aria-live="polite">
                  {successMessage}
                </p>
              )}
              <p className={styles.disclaimer}>
                Weekly newsletter only. No spam, unsubscribe at any time.
              </p>
            </form>
          </div>

          <div className={styles.magazineBlock}>
            <div className={styles.magazineStack}>
              <div className={`${styles.magazineCard} ${styles.magazineBack}`}>
                <Image
                  src="/assets/newsletter/news.webp"
                  alt="Yoga Sattva Magazine - Issue 3"
                  width={200}
                  height={280}
                  className={styles.magazineImage}
                  priority={false}
                />
              </div>
              {/* <div className={`${styles.magazineCard} ${styles.magazineMiddle}`}>
                <Image
                  src="/assets/newsletter/magazine-2.svg"
                  alt="Yoga Sattva Magazine - Issue 2"
                  width={200}
                  height={280}
                  className={styles.magazineImage}
                  priority={false}
                />
              </div>
              <div className={`${styles.magazineCard} ${styles.magazineFront}`}>
                <Image
                  src="/assets/newsletter/magazine-1.svg"
                  alt="Yoga Sattva Magazine - Issue 1"
                  width={200}
                  height={280}
                  className={styles.magazineImage}
                  priority={true}
                />
              </div> */}
            </div>
          </div>

          <form onSubmit={handleSubmit} className={styles.mobform}>
              <div className={styles.inputRow}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className={styles.emailInput}
                  aria-label="Email address"
                />

{error && (
                <p className={styles.errorMessage} role="alert" aria-live="polite">
                  {error}
                </p>
              )}
              {!error && successMessage && (
                <p className={styles.successMessage} role="status" aria-live="polite">
                  {successMessage}
                </p>
              )}

<p className={styles.disclaimer}>
                Weekly newsletter only. No spam, unsubscribe at any time.
              </p>
                <button
                  type="submit"
                  className={styles.subscribeButton}
                  disabled={isSubmitting}
                  aria-label="Subscribe to newsletter"
                >
                  {isSubmitting ? 'Subscribing...' : 'Subscribe Now'}
                </button>
              </div>
              
            
            </form>
        </div>
      </div>
    </section>
  )
}

