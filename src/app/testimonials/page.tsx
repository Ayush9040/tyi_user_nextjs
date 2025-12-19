// app/testimonial/page.tsx
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './styles.module.scss';
import testimonials from './testimonials.json';
import dynamic from 'next/dynamic';

const TestimonialClient = dynamic(() => import('./TestimonialClient'));

export default function TestimonialPage() {
  return (
    <main className={styles.pageShell}>
      <div className={styles.pageWrap}>
        <Header />

        <section
          id="testimonials"
          className={styles.outerSection}
          aria-labelledby="testimonials-heading"
        >
          {/* HERO / INTRO SECTION */}
          <section
            className={styles.testimonialHero}
            role="region"
            aria-label="Testimonials from The Yoga Institute community"
          >
            <div className={styles.container}>
              <header className={styles.heroHeader}>
                <p className={styles.eyebrow}>
                  MEET OUR HAPPY YOGA INSTITUTE COMMUNITY
                </p>

                <h1 id="testimonials-heading" className={styles.title}>
                  <span className={styles.titleLine}>Empowering Minds,</span>
                  <span className={styles.titleLine}>Healing Bodies,</span>
                  <span className={styles.titleLine}>Touching Lives</span>
                </h1>

                <p className={styles.description}>
                  From renowned public figures to everyday students, thousands
                  have transformed their lives at The Yoga Institute. Read what
                  our celebrity practitioners and dedicated students say about
                  their journey with us.
                </p>
              </header>
            </div>
          </section>

          {/* SECOND SECTION – EXPERIENCE INTRO */}
          <section
            className={styles.testimonialHeroCompact}
            role="region"
            aria-label="The Yoga Institute experience"
          >
            <div className={styles.container}>
              <header className={styles.heroHeader}>
                <h2 className={styles.subTitle}>
                  The Yoga Institute Experience
                </h2>

                <p className={styles.description}>
                  Experience the heartfelt journeys of those who discovered
                  purpose, peace, and authentic transformation at The Yoga
                  Institute. Where ancient wisdom meets modern lives—awakening
                  clarity, balance, and meaningful change.
                </p>
              </header>

              {/* HERE goes our client-side part */}
              <TestimonialClient testimonials={testimonials} />
            </div>
          </section>
        </section>

        <Footer />
      </div>
    </main>
  );
}
