'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Image from 'next/image'
import Link from 'next/link'
import styles from './styles.module.scss'

export default function AboutUsPage() {
  return (
    <div className={styles.pageContainer}>
      <Header />
      <main className={styles.main}>
        <section className={styles.heroSection}>
          <div className={styles.contentWrapper}>
            <div className={styles.contentArea}>
              <div className={styles.taglinePill}>
                <span className={styles.taglineText}>About us</span>
              </div>
              <h1 className={styles.heading}>
                India's Oldest Yoga Institute — Our Journey
              </h1>
              <p className={styles.description}>
                Founded in 1918 by Shri Yogendra ji, The Yoga Institute stands as the world's oldest organized Yoga center, preserving a 100-year legacy of classical Yoga traditions. Guided today by Dr. Hansaji Yogendra, we continue to share the wisdom of holistic Yoga, touching millions with simple, powerful teachings.
              </p>
            </div>
            <div className={styles.imageArea}>
              <div className={styles.imageCollage}>
                <div className={styles.imageLeftColumn}>
                  <div className={styles.imageTopLeft}>
                    <Image
                      src="/about-us/hero-1.svg"
                      alt="Yoga Institute event"
                      fill
                      priority
                      unoptimized
                      className={styles.collageImage}
                      sizes="(max-width: 768px) 100vw, 40vw"
                    />
                  </div>
                  <div className={styles.imageBottomLeft}>
                    <Image
                      src="/about-us/hero-2.svg"
                      alt="National Campaign on Yoga"
                      fill
                      unoptimized
                      className={styles.collageImage}
                      sizes="(max-width: 768px) 100vw, 40vw"
                    />
                  </div>
                </div>
                <div className={styles.imageRight}>
                  <Image
                    src="/about-us/hero-3.svg"
                    alt="Yoga teaching session"
                    fill
                    unoptimized
                    className={styles.collageImage}
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Yoga Institute Section */}
        <section className={styles.instituteSection}>
          <div className={styles.instituteWrapper}>
            <div className={styles.instituteImageArea}>
              <div className={styles.instituteImageWrapper}>
                <Image
                  src="/about-us/the_yoga_institute.svg"
                  alt="The Yoga Institute outdoor event"
                  fill
                  unoptimized
                  className={styles.instituteImage}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
            <div className={styles.instituteContentArea}>
              <h2 className={styles.instituteHeading}>The Yoga Institute</h2>
              <p className={styles.instituteDescription}>
              The Yoga Institute, established by Shri Yogendra Ji in 1918 is the world’s oldest Yoga Center. Being the world’s first established yoga center, the institute has served as a foundation for the evolution of yoga throughout the world. Its 100 year old legacy is suffused with the ideals, wisdom and practice of Yoga and the yogic way of life. This legacy is also the source of a deep, unwavering, global commitment to self-transformation through Yoga. As part of its commitment to this legacy, the Institute has trained more than 100000 yoga teachers across the globe and has transformed the lives of millions who sought inner transformation, mental peace, and healthy living. The Institute’s significant contribution to Yoga education, standardization of yoga practices, research, and experiential learning has been widely recognized. 
              </p>
            </div>
          </div>
          <div className={styles.instituteBottomContent}>
            <p className={styles.instituteParagraph}>
            The Yoga Institute guides people’s journey to find within themselves a place of calm and balance. We strive to help people create within themselves a center, a resolute and permanent center, a still point in the turning world. This then serves as the source for mental and physical fitness and joyous living. Our courses are specifically designed for various age-groups and address diverse challenges such as work-life balance, reducing stress and anxiety, treating insomnia, improving focus, concentration and productivity.
            </p>
            <p className={styles.instituteParagraph}>
            Some of our most popular courses include the 21 Day Better Living Course, the Teacher Training Course, the 7 Day Healthy Living Course etc. Our students have repeatedly attested for the therapeutic value and the tangible benefits of these courses. The Yoga Institute adheres to the tenets of Classical Yoga, incorporating its multiple Yoga philosophies such as Karma Yoga, Bhakti Yoga, Hatha Yoga, Mantra Yoga, Laya Yoga etc. The Yoga Institute approaches Classical Yoga with the objective of making it accessible and relevant to the common man. We take great pride in the fact that we have adapted traditional yogic practices to address and resolve the challenges of a global, modern and even ‘woke’ world.So come join us to know more and become part of the new Yogic movement.
            </p>
          </div>
        </section>

        {/* Legacy of Our Foundation Section */}
        <section className={styles.legacySection}>
          <div className={styles.legacyHeader}>
            <h2 className={styles.legacyTitle}>Legacy of Our Foundation</h2>
            <p className={styles.legacySubtitle}>
              From foundational texts to modern interpretations. Every publication reflects true yogic essence.
            </p>
            <Link href="/our-legacy" className={styles.exploreMoreLink}>
              Explore More
              <Image
                src="/icons/arrow_tilt.svg"
                alt=""
                width={20}
                height={20}
                className={styles.arrowIcon}
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className={styles.legacyCard}>
            <div className={styles.legacyImageArea}>
              <div className={styles.legacyImageWrapper}>
                <Image
                  src="/about-us/yogendra_ji.svg"
                  alt="Shri Yogendra ji"
                  fill
                  unoptimized
                  className={styles.legacyImage}
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </div>
            </div>
            <div className={styles.legacyContentArea}>
              <h3 className={styles.legacyName}>Shri Yogendra ji</h3>
              <p className={styles.legacyRole}>FOUNDER AND OUR INSPIRATION</p>
              <p className={styles.legacyParagraph}>
                In 1918, Shri Yogendra ji, the Father of Modern Yoga Renaissance, founded The Yoga Institute in Mumbai to bring powerful Yogic techniques to householders. His teachings that help establish a connection with one's true nature, and his well-researched techniques have inspired inception of the Nispand App.
              </p>
              <p className={styles.legacyParagraph}>
                Yogendra Ji's work drew the attention of researchers and scientists from all over the world. Experts and scholars from various universities began visiting the institute for further studies. He took a scientific approach to the study of Yoga, which was never done before. Yogendra ji firmly believed that people must be educated about Yoga before they start practicing it. Some of his greatest works are Hatha Yoga Simplified, Asana Simplified, Hygiene Simplified, and so on
              </p>
              <Link href="/our-legacy?founder=yogendraji" className={styles.readMoreLink}>
                Read More
                <Image
                  src="/icons/arrow_tilt.svg"
                  alt=""
                  width={20}
                  height={20}
                  className={styles.arrowIcon}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className={styles.legacyPagination}>
            <button className={styles.paginationDot} aria-label="Page 1" aria-pressed="true" />
            <button className={styles.paginationDot} aria-label="Page 2" aria-pressed="false" />
            <button className={styles.paginationDot} aria-label="Page 3" aria-pressed="false" />
            <button className={styles.paginationDot} aria-label="Page 4" aria-pressed="false" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
