import React, { Suspense } from 'react';
import RetreatsClient, { Retreat } from './RetreatsClient';
import { Metadata } from 'next';
import Header from '@/components/Header';
import Image from 'next/image';
import styles from './styles.module.scss';
import { BASE_URL_BOOK_BUTTON } from '@/lib/endpoints';

export const metadata: Metadata = {
  title: 'Yoga Retreat in Alibaug | The Yoga Institute',
  description: 'Experience tranquility and inner peace at our serene yoga retreat center in Alibaug. Join us for mindful practices, Sattvic food, and a peaceful forest sanctuary stay.',
};

/**
 * Server components that fetch data. Wrapped in Suspense to unblock Hero LCP.
 */
async function RetreatsList() {
  try {
    const res = await fetch('https://tyi-test.theyogainstitute.org/cms-redis-api/v1/newCourse/courses/filter-by-category?page=1&limit=10&courseType=YOGARETREAT', {
      next: { revalidate: 3600 } // Cache for 1 hour
    });
    
    if (!res.ok) return <RetreatsClient initialRetreats={[]} initialError="Failed to fetch retreats" />;
    
    const json = await res.json();
    if (!json.success || !Array.isArray(json.data)) return <RetreatsClient initialRetreats={[]} initialError="Invalid API response" />;

    const mappedRetreats: Retreat[] = json.data.map((item: any, index: number): Retreat => ({
      id: index + 1,
      title: item.title,
      image: item.bannerImages?.[0] ?? item.courseCardImages?.[0] ?? '/yoga-retreat/forestyogaretreat.webp',
      description: item.sections?.[0]?.desc ?? item.desc ?? '',
      dates: item.startDates ?? [],
      activities: ['Daily Yoga', 'Forest Walks', 'Mindfulness Workshops'],
      cost: item.fees?.[0] ? `₹${item.fees[0].amount.toLocaleString('en-IN')} Per Person - Inclusive of 8 Meals` : 'Contact for pricing',
      time: item.schedule?.timings ?? '',
      location: item.location || 'Alibaug Forest Sanctuary',
      slug: item.courseSlug || item.slug || ''
    }));

    return <RetreatsClient initialRetreats={mappedRetreats} initialError={null} />;
  } catch (err: any) {
    console.error('Server-side fetch error:', err);
    return <RetreatsClient initialRetreats={[]} initialError={err.message} />;
  }
}

export default function YogaRetreatPage() {
  return (
    <div className={styles.pageWrapper}>
      {/* Critical CSS Inlined for LCP optimization - using dynamic hashes from styles */}
      <style dangerouslySetInnerHTML={{
        __html: `
          .${styles.heroSection} {
            position: relative;
            width: 100%;
            height: 705px;
            overflow: hidden;
            display: flex;
            align-items: center;
            padding: 0 64px;
            background: #f3f9f3;
          }
          .${styles.heroImage} {
            object-fit: cover;
            z-index: 1;
            position: absolute;
            top:0; left:0; width:100%; height:100%;
          }
          .${styles.heroOverlay} {
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            background: linear-gradient(270deg, rgba(0, 0, 0, 0) 28.92%, rgba(0, 0, 0, 0.6) 52.67%);
            z-index: 2;
          }
          .${styles.contentFrame} {
            width: 774px;
            display: flex;
            flex-direction: column;
            gap: 32px;
            position: relative;
            z-index: 3;
          }
          .${styles.title} {
            font-size: 42px;
            line-height: 51px;
            font-weight: 600;
            color: #FFFFFF;
            margin: 0;
          }
          .${styles.description} {
            font-size: 18px;
            line-height: 26px;
            color: #FFFFFF;
            margin: 0;
          }
          @media (max-width: 768px) {
            .${styles.heroSection} {
              height: 572px;
              padding: 0 16px;
              justify-content: center;
              text-align: center;
            }
            .${styles.title} {
              font-size: 32px;
              line-height: 39px;
            }
          }
        `
      }} />
      <Header />
      
      <main>
        {/* LCP CRITICAL: Hero Section is rendered instantly, unblocked by any data fetch */}
        <section className={styles.heroSection}>
          <Image 
            src="/yoga-retreat/herobg.webp"
            alt="Yoga Retreat Hero"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className={styles.heroImage}
          />
          <div className={styles.heroOverlay} />
          <div className={styles.contentFrame}>
            <div className={styles.textGroup}>
              <h1 className={styles.title}>
                Your Journey to Inner <br /> Peace Starts Here
              </h1>
              <p className={styles.description}>
                Discover tranquility in nature at our serene yoga retreat center in Alibaug.
                Reconnect with yourself through mindful practices in a peaceful paradise.
              </p>
            </div>

            <a href={`${BASE_URL_BOOK_BUTTON}enrollment/healthy-weightloss`} className={styles.bookBtn} style={{ textDecoration: 'none' }}>
              <span className={styles.btnText}>Book Now</span>
            </a>
          </div>
        </section>

        {/* Dynamic section streamed via Suspense */}
        <Suspense fallback={
          <section className={styles.retreatsSection}>
             <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Our Rejuvenating Retreats</h2>
             </div>
             <div style={{ padding: '40px', textAlign: 'center', fontSize: '18px', color: '#595959', width: '100%' }}>
                Loading retreats...
              </div>
          </section>
        }>
          <RetreatsList />
        </Suspense>
      </main>
    </div>
  );
}
