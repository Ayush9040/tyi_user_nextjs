'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Image from 'next/image'
import Link from 'next/link'
import styles from './styles.module.scss'
import React, { useState, useRef, useEffect } from 'react'

const LEGACY_DATA = [
  {
    name: 'Shri Yogendra ji',
    role: 'FOUNDER AND OUR INSPIRATION',
    image: '/about-us/yogendra_ji.svg',
    mobileImage: '/about-us/mobile/yogendra_ji_mobile.webp',
    description: [
      'In 1918, Shri Yogendra ji, the Father of Modern Yoga Renaissance, founded The Yoga Institute in Mumbai to bring powerful Yogic techniques to householders. His teachings that help establish a connection with one\'s true nature, and his well-researched techniques have inspired inception of the Nispand App.',
      'Yogendra Ji\'s work drew the attention of researchers and scientists from all over the world. Experts and scholars from various universities began visiting the institute for further studies. He took a scientific approach to the study of Yoga, which was never done before. Yogendra ji firmly believed that people must be educated about Yoga before they start practicing it. Some of his greatest works are Hatha Yoga Simplified, Asana Simplified, Hygiene Simplified, and so on'
    ],
    link: '/our-legacy?founder=yogendraji'
  },
  {
    name: 'Smt. Sitadevi Yogendra',
    role: 'CO-FOUNDER',
    image: '/assets/legacy/sitadevi.webp',
    mobileImage: '/about-us/mobile/yogendra_ji_mobile.webp', // Using available mobile image
    description: [
      'Smt. Sitadevi Yogendra was the devoted wife and partner of Shri Yogendra. She played a crucial role in establishing and running The Yoga Institute.',
      'Her dedication and support were instrumental in the growth and success of the institute. She worked alongside Shri Yogendra ji to bring yoga to the common man and helped shape the institute\'s philosophy and approach to yoga education.'
    ],
    link: '/our-legacy?founder=sitadevi'
  },
  {
    name: 'Dr. Jayadeva Yogendra',
    role: 'DIRECTOR',
    image: '/assets/legacy/jayadeva.webp',
    mobileImage: '/about-us/mobile/yogendra_ji_mobile.webp', // Using available mobile image
    description: [
      'Dr. Jayadeva Yogendra, son of Shri Yogendra, continued his father\'s legacy and modernized the institute\'s approach to yoga.',
      'He was instrumental in bringing scientific research and medical validation to yoga practices. Under his leadership, the Institute expanded its research programs and established collaborations with medical institutions worldwide.'
    ],
    link: '/our-legacy?founder=jayadeva'
  },
  {
    name: 'Dr. Hansaji Yogendra',
    role: 'DIRECTOR',
    image: '/assets/legacy/hansaji.webp',
    mobileImage: '/about-us/mobile/hansji_mobile.webp',
    description: [
      'Dr. Hansaji Yogendra is the current Director of The Yoga Institute. She has been instrumental in expanding the institute\'s reach globally.',
      'Her teachings emphasize the holistic approach to yoga, integrating physical, mental, and spiritual well-being. Under her guidance, the Institute continues to evolve while maintaining its core values and traditions.'
    ],
    link: '/our-legacy?founder=hansaji'
  }
];

const FACTS_DATA = [
  {
    yearRange: '1956 - 1976',
    title: 'Growth Peroid',
    description: 'Dr. Jayadeva and Dr. Hansaji Yogendra have propelled the Institute to unprecedented excellence through their visionary leadership, deep wisdom, and compassionate service. Under their guidance, the Institute has evolved into a global beacon of authentic yoga education, pioneering world-class yoga therapy programs rooted in classical philosophy and modern scientific validation. Their dedication has not only strengthened the Institute\'s therapeutic and holistic health offerings but also expanded its reach worldwide - building international collaborations, earning global recognition, and transforming countless lives. Through their efforts, the Institute continues to uphold its legacy while setting new benchmarks in yoga research, therapy, and conscious living.',
    image: '/about-us/growth_period.svg',
    alt: 'Growth Period',
  },
  {
    yearRange: '1957 to 1961',
    title: 'Recognition, Research & Government Collaboration',
    description: 'Central Government of India commissions The Yoga Institute to conduct a survey of \'Yogis in India\'. Dr. William S. Kroger, the well-known Professor of Psychosomatic Medicine of Chicago, stated in honour of Shri Yogendraji, "Your work is of tremendous importance to medical advances. Am deeply impressed by your sound and scientific approach." The Central Government recognised The Yoga Institute as a special training institute of Yoga and research. Dr. Jayadeva carried out an extensive survey of Yoga Literature from the prehistoric period and published details of 150 Yoga centers in the book \'Yoga in Modern Life.\'',
    image: '/about-us/research.svg',
    alt: 'Recognition, Research & Government Collaboration',
  },
  {
    yearRange: '1963 to 1970',
    title: 'Presidential Visits, Scientific Validation & Research Expansion',
    description: 'Dr. Zakir Hussain, former President of India, visited the Institute in Dec 1963.Collation and Publication of Hatha Yoga Pradipika by Dr. Jayadeva Yogendra. X-Ray research on Kechari Mudra published by The Yoga Institute. This gave further credibility to the technique.Radiological studies on Yogendra Pranayama were conducted by Dr. L. Kurulkar. Research in the history of Yoga tracing Vedic Upanishad era, pre and post- classical period of Patanjali. Dr. S. Radhakrishnan, former President of India, visited the Institute. The Yoga Institute launched the Medical Research Unit for research on psychosomatic and psychiatric diseases in accord with The Central Council for Research in Indian Medicine and Homeopathy.',
    image: '/about-us/presidental_visit.svg',
    alt: 'Presidential Visits',
  },
  {
    yearRange: '1972 to 1976',
    title: 'National Conferences, Policy Contributions & Published Findings',
    description: 'The Yoga Institute organized the first All India Yoga Conference in which 88 Yoga centers participated from across the globe. Drafted Memorandum of Basic Guidelines for All India Seminar of Yoga, Science and Man, sponsored by the Ministry of Health, Government of India The results of the research (a long-term project) were published in book "Yoga and Therapy."',
    image: '/about-us/national_conference.svg',
    alt: 'National Conferences',
  },
  {
    type: 'gallery',
    yearRange: '1963 to 1970',
    title: 'Presidential Visits, Scientific Validation & Research Expansion',
    description: 'Dr. Zakir Hussain, former President of India, visited the Institute in Dec 1963.Collation and Publication of Hatha Yoga Pradipika by Dr. Jayadeva Yogendra. X-Ray research on Kechari Mudra published by The Yoga Institute. This gave further credibility to the technique.Radiological studies on Yogendra Pranayama were conducted by Dr. L. Kurulkar. Research in the history of Yoga tracing Vedic Upanishad era, pre and post- classical period of Patanjali. Dr. S. Radhakrishnan, former President of India, visited the Institute. The Yoga Institute launched the Medical Research Unit for research on psychosomatic and psychiatric diseases in accord with The Central Council for Research in Indian Medicine and Homeopathy.',
    galleryImages: [
      '/about-us/gallery_1.svg', // Col 1 Top
      '/about-us/gallery_2.svg', // Col 1 Bottom
      '/about-us/gallery_3.svg', // Col 2 Tall
      '/about-us/gallery_4.svg', // Col 3 Top
      '/about-us/gallery_5.svg', // Col 3 Bottom
      '/about-us/gallery_6.svg', // Col 3 Bottom
    ],
    galleryImagesMobile: [
      '/about-us/mobile/gallery_1.webp', // Col 1 Top
      '/about-us/mobile/gallery_2.webp', // Col 1 Bottom
      '/about-us/mobile/gallery_3.webp', // Col 2 Tall
      '/about-us/mobile/gallery_4.svg', // Col 3 Top
      '/about-us/mobile/gallery_5.svg', // Col 3 Bottom
      '/about-us/mobile/gallery_6.svg', // Col 3 Bottom
    ],
    alt: 'Gallery',
  },
  {
    yearRange: '1980 - 1995',
  },
  {
    yearRange: '1996 - 2010',
  },
  {
    yearRange: '2011 - Present',
  }
];

// Helper function to get facts data based on clicked index
function getFactsData(clickedIndex: number | null) {
  return clickedIndex !== null ? FACTS_DATA.slice(clickedIndex) : FACTS_DATA;
}

export default function AboutUsPage() {
  const [activeFactIndex, setActiveFactIndex] = useState(0);
  const [activeLegacyIndex, setActiveLegacyIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isGalleryMobile, setIsGalleryMobile] = useState(false);
  const [gallerySlide, setGallerySlide] = useState(0);
  const [timelineHeight, setTimelineHeight] = useState(0);
  const [selectedYearRange, setSelectedYearRange] = useState<string | null>(null);
  const [clickedDotIndex, setClickedDotIndex] = useState<number | null>(null);
  const [isTimelineSticky, setIsTimelineSticky] = useState(false);
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const legacyCardWrapperRef = useRef<HTMLDivElement>(null);
  const legacyCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const factsContentRef = useRef<HTMLDivElement>(null);
  const factsSectionRef = useRef<HTMLElement>(null);
  const timelineOriginalTop = useRef<number | null>(null);

  // Detect mobile screen size and calculate timeline height
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth <= 767;
      setIsMobile(mobile);

      // Calculate timeline height for vertical layout
      if (mobile && timelineRef.current) {
        const track = timelineRef.current.querySelector(`.${styles.timelineTrack}`) as HTMLElement;
        if (track) {
          setTimelineHeight(track.scrollHeight);
        }
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Also update on mount and when active index changes
    const timeoutId = setTimeout(checkMobile, 100);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', checkMobile);
    };
  }, [activeFactIndex]);

  // Detect mobile for gallery section (max-width: 1023px)
  useEffect(() => {
    const checkGalleryMobile = () => {
      const galleryMobile = window.innerWidth <= 1023;
      setIsGalleryMobile(galleryMobile);
      // Reset slide when switching between mobile/desktop
      if (!galleryMobile) {
        setGallerySlide(0);
      }
    };

    checkGalleryMobile();
    window.addEventListener('resize', checkGalleryMobile);

    return () => {
      window.removeEventListener('resize', checkGalleryMobile);
    };
  }, []);

  // Update wrapper height when active card changes
  useEffect(() => {
    const updateHeight = () => {
      const activeCard = legacyCardRefs.current[activeLegacyIndex];
      if (activeCard && legacyCardWrapperRef.current) {
        // Force a reflow to ensure card is rendered
        activeCard.offsetHeight;

        // Use requestAnimationFrame to ensure DOM has fully updated
        requestAnimationFrame(() => {
          const rect = activeCard.getBoundingClientRect();
          const height = activeCard.scrollHeight || activeCard.offsetHeight;

          if (height > 0 && legacyCardWrapperRef.current) {
            legacyCardWrapperRef.current.style.height = `${height}px`;
          }
        });
      }
    };

    // Delay to ensure card transition has started
    const timeoutId = setTimeout(updateHeight, 100);

    // Also update on window resize and image load
    const handleResize = () => {
      updateHeight();
    };

    window.addEventListener('resize', handleResize);

    // Update when images load
    const images = document.querySelectorAll('.legacyCard img');
    images.forEach(img => {
      img.addEventListener('load', updateHeight);
    });

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', handleResize);
      images.forEach(img => {
        img.removeEventListener('load', updateHeight);
      });
    };
  }, [activeLegacyIndex]);

  // Store original timeline position
  useEffect(() => {
    if (timelineRef.current && timelineOriginalTop.current === null) {
      const rect = timelineRef.current.getBoundingClientRect();
      timelineOriginalTop.current = rect.top + window.scrollY;
    }
  }, []);

  // Sticky timeline on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (!timelineRef.current || timelineOriginalTop.current === null) return;

      const scrollY = window.scrollY;
      const shouldBeSticky = scrollY >= timelineOriginalTop.current;

      setIsTimelineSticky(shouldBeSticky);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initial state

    // Recalculate original position on resize
    const handleResize = () => {
      if (timelineRef.current && !isTimelineSticky) {
        const rect = timelineRef.current.getBoundingClientRect();
        timelineOriginalTop.current = rect.top + window.scrollY;
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [isTimelineSticky]);

  // Update active fact based on scroll position (fallback to IntersectionObserver)
  useEffect(() => {
    if (isAutoScrolling || clickedDotIndex !== null) return;

    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        if (contentRefs.current.length === 0) {
          ticking = false;
          return;
        }

        const viewportTop = window.scrollY;
        const viewportCenter = viewportTop + window.innerHeight / 2;
        let closestIndex = -1;
        let closestDistance = Infinity;

        const currentDataToDisplay = getFactsData(clickedDotIndex);

        contentRefs.current.forEach((ref, displayIndex) => {
          if (!ref) return;

          const fact = currentDataToDisplay[displayIndex];
          if (!fact) return;

          const rect = ref.getBoundingClientRect();
          const elementTop = rect.top + window.scrollY;
          const elementBottom = elementTop + rect.height;
          const elementCenter = elementTop + rect.height / 2;
          
          // Check if element is in viewport
          const isInViewport = elementBottom > viewportTop && elementTop < viewportTop + window.innerHeight;
          
          if (isInViewport) {
            const distance = Math.abs(elementCenter - viewportCenter);
            
            // Prefer elements closer to viewport center
            if (distance < closestDistance) {
              // Find original index
              const originalIndex = FACTS_DATA.findIndex(f =>
                f.yearRange === fact.yearRange &&
                f.title === fact.title &&
                (f.type || '') === (fact.type || '')
              );

              if (originalIndex !== -1) {
                closestDistance = distance;
                closestIndex = originalIndex;
              }
            }
          }
        });

        if (closestIndex !== -1) {
          setActiveFactIndex((prev) => {
            if (prev !== closestIndex) {
              return closestIndex;
            }
            return prev;
          });
        }

        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initial state

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isAutoScrolling, clickedDotIndex]);

  // Reset contentRefs when clickedDotIndex changes (which changes dataToDisplay)
  useEffect(() => {
    contentRefs.current = [];
  }, [clickedDotIndex]);

  // IntersectionObserver to track which fact block is in view and update activeFactIndex
  useEffect(() => {
    if (isAutoScrolling || clickedDotIndex !== null) return; // Don't update during auto-scroll or when filtering

    // Compute dataToDisplay inside the effect
    const currentDataToDisplay = getFactsData(clickedDotIndex);

    const observers: IntersectionObserver[] = [];
    const options = {
      root: null,
      rootMargin: '-25% 0px -55% 0px', // Trigger when element is in upper-middle portion of viewport
      threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
    };

    // Create a map of refs to their original indices in FACTS_DATA
    const refToOriginalIndex = new Map<HTMLElement, number>();
    const intersectionRatios = new Map<number, number>();

    // Wait for refs to be populated - use multiple attempts to ensure refs are ready
    let attempts = 0;
    const maxAttempts = 10;
    
    const setupObservers = () => {
      const validRefs = contentRefs.current.filter(ref => ref !== null);
      
      if (validRefs.length === 0 && attempts < maxAttempts) {
        attempts++;
        setTimeout(setupObservers, 100);
        return;
      }

      contentRefs.current.forEach((ref, displayIndex) => {
        if (!ref) return;

        // Find the fact in currentDataToDisplay
        const fact = currentDataToDisplay[displayIndex];
        if (!fact) return;

        // Find original index in FACTS_DATA
        const originalIndex = FACTS_DATA.findIndex(f =>
          f.yearRange === fact.yearRange &&
          f.title === fact.title &&
          (f.type || '') === (fact.type || '')
        );

        if (originalIndex !== -1) {
          refToOriginalIndex.set(ref, originalIndex);
        }

        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            const originalIdx = refToOriginalIndex.get(entry.target as HTMLElement);
            if (originalIdx !== undefined) {
              intersectionRatios.set(originalIdx, entry.intersectionRatio);
            }
          });

          // Find the fact with the highest intersection ratio
          let maxRatio = 0;
          let mostVisibleIndex = -1;
          intersectionRatios.forEach((ratio, idx) => {
            if (ratio > maxRatio) {
              maxRatio = ratio;
              mostVisibleIndex = idx;
            }
          });

          // Update activeFactIndex if we found a visible fact with significant visibility
          if (mostVisibleIndex !== -1 && maxRatio > 0.15) {
            setActiveFactIndex((prev) => {
              if (prev !== mostVisibleIndex) {
                return mostVisibleIndex;
              }
              return prev;
            });
          }
        }, options);

        observer.observe(ref);
        observers.push(observer);
      });
    };

    const timeoutId = setTimeout(setupObservers, 300);

    return () => {
      clearTimeout(timeoutId);
      observers.forEach((observer) => observer.disconnect());
      refToOriginalIndex.clear();
      intersectionRatios.clear();
    };
  }, [clickedDotIndex, isAutoScrolling]);

  // Helper function to scroll timeline to active dot
  const scrollTimelineToActiveDot = React.useCallback(() => {
    if (!timelineRef.current || isMobile || clickedDotIndex !== null) return;

    const timelineContainer = timelineRef.current;
    const dotsContainer = timelineContainer.querySelector(`.${styles.timelineDotsContainer}`) as HTMLElement;
    if (!dotsContainer) return;

    const activeDotWrapper = dotsContainer.children[activeFactIndex] as HTMLElement;
    if (!activeDotWrapper) return;

    // Get the dot element inside the wrapper
    const activeDot = activeDotWrapper.querySelector(`.${styles.timelineDot}`) as HTMLElement;
    if (!activeDot) return;

    const containerRect = timelineContainer.getBoundingClientRect();
    const dotRect = activeDot.getBoundingClientRect();
    
    // Calculate positions relative to the container
    const dotLeft = dotRect.left - containerRect.left + timelineContainer.scrollLeft;
    const containerWidth = containerRect.width;

    // Scroll to center the dot
    const targetScroll = dotLeft - containerWidth / 2 + dotRect.width / 2;
    timelineContainer.scrollTo({
      left: Math.max(0, targetScroll),
      behavior: 'smooth'
    });
  }, [isMobile, clickedDotIndex, activeFactIndex]);

  // Detect when facts section comes into view and trigger timeline autoscroll
  useEffect(() => {
    if (!factsSectionRef.current || isMobile) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.1) {
            // Facts section is in view, trigger timeline scroll
            // Small delay to ensure timeline is rendered
            setTimeout(() => {
              if (timelineRef.current && clickedDotIndex === null) {
                scrollTimelineToActiveDot();
              }
            }, 300);
          }
        });
      },
      {
        root: null,
        rootMargin: '-10% 0px -80% 0px',
        threshold: [0, 0.1, 0.2, 0.3],
      }
    );

    observer.observe(factsSectionRef.current);

    return () => {
      observer.disconnect();
    };
  }, [isMobile, clickedDotIndex, scrollTimelineToActiveDot]);

  // Scroll timeline horizontally to show active dot (desktop only)
  useEffect(() => {
    if (isMobile || !timelineRef.current || clickedDotIndex !== null) return;

    // Use requestAnimationFrame to ensure DOM is ready
    requestAnimationFrame(() => {
      scrollTimelineToActiveDot();
    });
  }, [activeFactIndex, isMobile, clickedDotIndex, scrollTimelineToActiveDot]);

  // Auto-scroll to active fact block (disabled - we want manual scroll to update timeline)
  // This effect is kept but disabled to prevent conflicts with user scrolling

  const handleTimelineClick = (index: number) => {
    // Toggle off if clicking same dot
    if (clickedDotIndex === index) {
      setClickedDotIndex(null);
      setActiveFactIndex(0);
      setSelectedYearRange(null);
      return;
    }

    // Cumulative filtering - show all items from clicked index onward
    setClickedDotIndex(index);
    setActiveFactIndex(index); // Set active index to clicked index
    setSelectedYearRange(null);

    timelineRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  };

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
                <span className={styles.headingLine1}>India&apos;s Oldest Yoga</span>
                <span className={styles.headingLine2Web}>Institute — Our Journey</span>
                <span className={styles.headingLine2Mobile}>Institute — Our</span>
                <span className={styles.headingLine3}>Journey</span>
              </h1>
              <p className={styles.description}>
                Founded in 1918 by Shri Yogendra ji, The Yoga Institute stands as the world&apos;s oldest organized Yoga center, preserving a 100-year legacy of classical Yoga traditions. Guided today by Dr. Hansaji Yogendra, we continue to share the wisdom of holistic Yoga, touching millions with simple, powerful teachings.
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
            <h2 className={styles.instituteHeading}>The Yoga Institute</h2>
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
              <p className={styles.instituteDescription}>
                The Yoga Institute, established by Shri Yogendra Ji in 1918 is the world's oldest Yoga Center. Being the world's first established yoga center, the institute has served as a foundation for the evolution of yoga throughout the world. Its 100 year old legacy is suffused with the ideals, wisdom and practice of Yoga and the yogic way of life. This legacy is also the source of a deep, unwavering, global commitment to self-transformation through Yoga. As part of its commitment to this legacy, the Institute has trained more more than 100000 yoga teachers across the globe and has transformed the lives of millions who sought inner transformation, mental peace, and healthy living. The Institute's significant contribution to Yoga education, standardization of yoga practices, research, and experiential learning has been widely recognized.
              </p>
            </div>
            {/* Mobile Image - Only visible on responsive breakpoints (s, m, l) - Placed after 1st paragraph */}
            <div className={styles.instituteMobileImageArea}>
              <div className={styles.instituteMobileImageWrapper}>
                <Image
                  src="/about-us/mobile/yoga_insitution_mobile.webp"
                  alt="The Yoga Institute outdoor event"
                  fill
                  unoptimized
                  className={styles.instituteMobileImage}
                  sizes="(max-width: 1023px) 100vw, 0vw"
                />
              </div>
            </div>
          </div>
          <div className={styles.instituteBottomContent}>
            <p className={styles.instituteParagraph}>
              The Yoga Institute guides people’s journey to find within themselves a place of calm and balance. We strive to help people create within themselves a center, a resolute and permanent center, a still point in the turning world. This then serves as the source for mental and physical fitness and joyous living. Our courses are specifically designed for various age-groups and address diverse challenges such as work-life balance, reducing stress and anxiety, treating insomnia, improving focus, concentration and productivity.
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

          <div className={styles.legacyBody}>
            <div className={styles.legacyCardWrapper} ref={legacyCardWrapperRef}>
              {LEGACY_DATA.map((legacy, index) => (
                <div
                  key={index}
                  ref={(el) => { legacyCardRefs.current[index] = el; }}
                  className={`${styles.legacyCard} ${index === activeLegacyIndex ? styles.active : ''}`}
                >
                  {/* Desktop: Name/Role first, then image */}
                  <h3 className={`${styles.legacyName} ${styles.legacyNameDesktop}`}>{legacy.name}</h3>
                  <p className={`${styles.legacyRole} ${styles.legacyRoleDesktop}`}>{legacy.role}</p>
                  
                  {/* Image Area - Shows mobile image on responsive, desktop image on desktop */}
                  <div className={styles.legacyImageArea}>
                    <div className={styles.legacyImageWrapper}>
                      {/* Desktop Image */}
                      <Image
                        src={legacy.image}
                        alt={legacy.name}
                        fill
                        unoptimized
                        className={`${styles.legacyImage} ${styles.legacyImageDesktop}`}
                        sizes="(max-width: 1023px) 0vw, 40vw"
                      />
                      {/* Mobile Image - Only visible on responsive breakpoints */}
                      <Image
                        src={legacy.mobileImage || legacy.image}
                        alt={legacy.name}
                        fill
                        unoptimized
                        className={`${styles.legacyImage} ${styles.legacyImageMobile}`}
                        sizes="(max-width: 1023px) 100vw, 0vw"
                      />
                    </div>
                  </div>
                  
                  {/* Mobile: Name/Role under image - Only visible on responsive breakpoints */}
                  <div className={styles.legacyNameRoleMobile}>
                    <h3 className={`${styles.legacyName} ${styles.legacyNameMobile}`}>{legacy.name}</h3>
                    <p className={`${styles.legacyRole} ${styles.legacyRoleMobile}`}>{legacy.role}</p>
                  </div>
                  
                  <div className={`${styles.legacyContentArea} ${(index === 1 || index === 2 || index === 3) ? styles.reducedParagraphGap : ''}`}>
                    {legacy.description.map((paragraph, pIndex) => (
                      <p key={pIndex} className={styles.legacyParagraph}>
                        {paragraph}
                      </p>
                    ))}
                    <Link href={legacy.link} className={styles.readMoreLink}>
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
              ))}
            </div>

            <div className={styles.legacyPagination}>
              {LEGACY_DATA.map((_, index) => (
                <button
                  key={index}
                  className={styles.paginationDot}
                  aria-label={`Page ${index + 1}`}
                  aria-pressed={index === activeLegacyIndex}
                  onClick={() => setActiveLegacyIndex(index)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Blessings Section */}
        <section className={styles.blessingsSection}>
          <div className={styles.blessingsContainer}>
            <div className={styles.blessingsTopRow}>
              <div className={styles.blessingsContent}>
                <h2 className={styles.blessingsTitle}>Dr Hansaji’s Blessings</h2>
                <div className={styles.blessingsTextWrapper}>
                  <p className={styles.blessingsParagraph}>
                    Namaskar!<br />
                    &quot;Give every day the chance to become the most beautiful day of your life.&quot;<br />
                    Life is beautiful; it should be experienced with an abundance of joy and prosperity. But worry is a master-thief who constantly steals from us our moments of joy, our time with those we love most and our bliss. Caught in unending cycles of worry, we neglect what we should cherish most. But the power to choose beauty, to choose joy, to make everyday beautiful is available to you in the art and science of Yoga. With Yoga you can choose balance, invite equanimity and calibrate your life towards abundance.<br />
                    Yoga: these four letters strung together with the matrix of your life can alter the foundations of your life and the genesis of your consciousness.<br />
                    Give yoga a chance and watch it transform your life, work, relationships and your world. Timeless and perceptive, Yoga is there to bestow its grace upon you; all you have to do is embrace it.
                  </p>
                </div>
              </div>
              <div className={styles.blessingsImageWrapper}>
                <Image
                  src="/about-us/hansajis_blessings.svg"
                  alt="Dr Hansaji's Blessings"
                  fill
                  unoptimized
                  className={styles.blessingsImage}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>

            <p className={styles.blessingsBottomParagraph}>
              So come, enter the path of Yoga. Enter the path of balance, oneness and knowing. Yoga trains the mind towards all that is life-reinforcing, towards all that is positive. This then allows the flow of success, prosperity and goodness into your life. Let positivity and beauty flow through every pore of your being, every single day! When you find within you happiness and peace, you find within you the consciousness to share these blessings. Happiness flows from you to your family, to your neighborhood, to your country, to the world. A beautiful day within you will lead to a beautiful world outside you.
            </p>
          </div>
        </section>

        {/*Facts Section*/}
        <section className={styles.factsSection} ref={factsSectionRef}>
          <div className={styles.factsHeader}>
            <h2 className={styles.factsTitle}>
              <span className={styles.factsTitleLine1}>The Yoga Institute</span>
              <span className={styles.factsTitleLine2}> Facts</span>
            </h2>
            <p className={styles.factsSubtitle}>
              Uncover both ancient and new interesting facts about your very own, ‘The Yoga Institute’. Discover fascinating facts about Shri.Yogendra ji, Mother Sita Devi, Dr. Jayadeva, and Dr. Hansaji Yogendra, among others.
            </p>
            <a href="#" className={styles.factsExploreLink}>Explore More ↗</a>
          </div>

          <div className={`${styles.timelineContainer} ${isTimelineSticky ? styles.sticky : ''}`} ref={timelineRef}>
            <div className={styles.timelineTrack}>
              {/* Background Line */}
              <div className={styles.timelineBaseLine}></div>

              {/* Active Progress Line */}
              <div
                className={styles.timelineProgressBar}
                style={isMobile ? {
                  height: clickedDotIndex === null
                    ? `calc((100% - 56px) * ${activeFactIndex / (FACTS_DATA.length - 1)})`
                    : `calc((100% - 56px) * ${clickedDotIndex / (FACTS_DATA.length - 1)})`,
                  width: '3px'
                } : {
                  width: clickedDotIndex === null
                    ? `calc((100% - 200px) * ${activeFactIndex / (FACTS_DATA.length - 1)})`
                    : `calc((100% - 200px) * ${clickedDotIndex / (FACTS_DATA.length - 1)})`
                }}
              ></div>

              {/* Dots */}
              <div className={styles.timelineDotsContainer}>
                {FACTS_DATA.map((fact, index) => {
                  // Show all dots up to and including activeFactIndex as active
                  const isActive =
                    clickedDotIndex !== null
                      ? index >= clickedDotIndex
                      : index <= activeFactIndex;

                  // Show year range label for the current active node
                  const isCurrentNode =
                    clickedDotIndex !== null
                      ? index === clickedDotIndex
                      : index === activeFactIndex;

                  return (
                    <div
                      key={index}
                      className={`${styles.timelineDotWrapper} ${isActive ? styles.active : ''
                        }`}
                    >
                      <div
                        className={`${styles.timelineDot} ${isActive ? styles.filled : ''
                          } ${isCurrentNode ? styles.active : ''}`}
                        onClick={() => handleTimelineClick(index)}
                      >
                        {isCurrentNode && (
                          <Image
                            src="/icons/timeline_icon.svg"
                            alt="Timeline Icon"
                            width={32}
                            height={32}
                            unoptimized
                            className={styles.activeIcon}
                          />
                        )}
                      </div>
                      {fact.yearRange && isCurrentNode && (
                        <div className={`${styles.yearRangeLabel} ${styles.active}`}>
                          {fact.yearRange}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className={`${styles.factsContentContainer} ${isTimelineSticky ? styles.stickyContent : ''}`} ref={factsContentRef}>
            {getFactsData(clickedDotIndex).map((fact: any, index: number) => {
              // Only render fact blocks that have content (title, description, or image)
              // Skip items that only have yearRange (they're only for timeline)
              if (!fact.title && !fact.description && !fact.image && !fact.type) {
                return null;
              }

              // Find original index in FACTS_DATA for proper alternating layout
              const originalIndex = FACTS_DATA.findIndex(f =>
                f.yearRange === fact.yearRange &&
                f.title === fact.title &&
                (f.type || '') === (fact.type || '')
              );

              return fact.type === 'gallery' ? (
                // Gallery Layout
                <div
                  key={index}
                  className={styles.galleryBlock}
                  data-year-range={fact.yearRange || ''}
                  data-fact-index={originalIndex}
                  ref={(el) => { 
                    if (el) {
                      // Store ref at the display index (index in dataToDisplay)
                      contentRefs.current[index] = el;
                    }
                  }}
                >
                  <div className={styles.galleryTextContent}>
                    <h3 className={styles.factHeading}>
                      {fact.title} {fact.yearRange && <span>({fact.yearRange})</span>}
                    </h3>
                    <p className={styles.factDescription}>
                      {fact.description}
                    </p>
                  </div>
                  <div className={styles.gallerySwiperContainer}>
                    <button
                      onClick={() => setGallerySlide((prev) => Math.max(0, prev - 1))}
                      className={`${styles.galleryNavButton} ${styles.galleryNavLeft}`}
                      aria-label="Previous Slide"
                      disabled={!isGalleryMobile || gallerySlide === 0}
                    >
                      ❮
                    </button>
                    <div className={styles.gallerySwiperWrapper}>
                      <div
                        className={styles.gallerySwiperTrack}
                        style={{ transform: `translateX(-${isGalleryMobile ? gallerySlide * 100 : 0}%)` }}
                      >
                        {/* Slide 1 - Images 1, 2, 3 */}
                        <div className={styles.gallerySlide}>
                          <div className={styles.galleryGrid}>
                    {/* Image 1 - Top Left */}
                    <div className={styles.gridImageWrapper}>
                      {/* Desktop Image */}
                      <Image
                        src={fact.galleryImages[0]}
                        alt="Gallery 1"
                        fill
                        unoptimized
                        className={`${styles.gridImage} ${styles.gridImageDesktop}`}
                      />
                      {/* Mobile Image */}
                      {fact.galleryImagesMobile && (
                        <Image
                          src={fact.galleryImagesMobile[0]}
                          alt="Gallery 1"
                          fill
                          unoptimized
                          className={`${styles.gridImage} ${styles.gridImageMobile}`}
                        />
                      )}
                    </div>
                    {/* Image 2 - Middle, Tall (spans 2 rows) */}
                    <div className={`${styles.gridImageWrapper} ${styles.tallImage}`}>
                      {/* Desktop Image */}
                      <Image
                        src={fact.galleryImages[1]}
                        alt="Gallery 2"
                        fill
                        unoptimized
                        className={`${styles.gridImage} ${styles.gridImageDesktop}`}
                      />
                      {/* Mobile Image */}
                      {fact.galleryImagesMobile && (
                        <Image
                          src={fact.galleryImagesMobile[1]}
                          alt="Gallery 2"
                          fill
                          unoptimized
                          className={`${styles.gridImage} ${styles.gridImageMobile}`}
                        />
                      )}
                    </div>
                    {/* Image 3 - Top Right */}
                    <div className={styles.gridImageWrapper}>
                      {/* Desktop Image */}
                      <Image
                        src={fact.galleryImages[2]}
                        alt="Gallery 3"
                        fill
                        unoptimized
                        className={`${styles.gridImage} ${styles.gridImageDesktop}`}
                      />
                      {/* Mobile Image */}
                      {fact.galleryImagesMobile && (
                        <Image
                          src={fact.galleryImagesMobile[2]}
                          alt="Gallery 3"
                          fill
                          unoptimized
                          className={`${styles.gridImage} ${styles.gridImageMobile}`}
                        />
                      )}
                    </div>
                            {/* Image 4 - Bottom Left - Hidden on mobile (shown in slide 2) */}
                            <div className={`${styles.gridImageWrapper} ${styles.gallerySlide1Image}`}>
                              {/* Desktop Image */}
                              <Image
                                src={fact.galleryImages[3]}
                                alt="Gallery 4"
                                fill
                                unoptimized
                                className={`${styles.gridImage} ${styles.gridImageDesktop}`}
                              />
                              {/* Mobile Image - Hidden, shown in slide 2 */}
                            </div>
                            {/* Images 5 & 6 - Bottom Right Pair - Hidden on mobile (shown in slide 2) */}
                            <div className={`${styles.galleryPair} ${styles.gallerySlide1Image}`}>
                              <div className={styles.gridImageWrapper}>
                                {/* Desktop Image */}
                                <Image
                                  src={fact.galleryImages[4]}
                                  alt="Gallery 5"
                                  fill
                                  unoptimized
                                  className={`${styles.gridImage} ${styles.gridImageDesktop}`}
                                />
                                {/* Mobile Image - Hidden, shown in slide 2 */}
                              </div>
                              <div className={styles.gridImageWrapper}>
                                {/* Desktop Image */}
                                <Image
                                  src={fact.galleryImages[5]}
                                  alt="Gallery 6"
                                  fill
                                  unoptimized
                                  className={`${styles.gridImage} ${styles.gridImageDesktop}`}
                                />
                                {/* Mobile Image - Hidden, shown in slide 2 */}
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* Slide 2 - Gallery 4, 5, 6 - Only visible on mobile/responsive */}
                        <div className={styles.gallerySlide}>
                          <div className={styles.galleryGridSlide2}>
                            {/* Image 4 */}
                            <div className={styles.gridImageWrapper}>
                              {fact.galleryImagesMobile && (
                                <Image
                                  src={fact.galleryImagesMobile[3]}
                                  alt="Gallery 4"
                                  fill
                                  unoptimized
                                  className={styles.gridImage}
                                />
                              )}
                            </div>
                            {/* Images 5 & 6 Pair */}
                            <div className={styles.galleryPair}>
                              <div className={styles.gridImageWrapper}>
                                {fact.galleryImagesMobile && (
                                  <Image
                                    src={fact.galleryImagesMobile[4]}
                                    alt="Gallery 5"
                                    fill
                                    unoptimized
                                    className={styles.gridImage}
                                  />
                                )}
                              </div>
                              <div className={styles.gridImageWrapper}>
                                {fact.galleryImagesMobile && (
                                  <Image
                                    src={fact.galleryImagesMobile[5]}
                                    alt="Gallery 6"
                                    fill
                                    unoptimized
                                    className={styles.gridImage}
                                  />
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => setGallerySlide((prev) => Math.min(1, prev + 1))}
                      className={`${styles.galleryNavButton} ${styles.galleryNavRight}`}
                      aria-label="Next Slide"
                      disabled={!isGalleryMobile || gallerySlide === 1}
                    >
                      ❯
                    </button>
                    {/* Pagination Dots - Only visible on mobile */}
                    {isGalleryMobile && (
                      <div className={styles.galleryPagination}>
                        <button
                          className={`${styles.galleryPaginationDot} ${gallerySlide === 0 ? styles.active : ''}`}
                          onClick={() => setGallerySlide(0)}
                          aria-label="Slide 1"
                        />
                        <button
                          className={`${styles.galleryPaginationDot} ${gallerySlide === 1 ? styles.active : ''}`}
                          onClick={() => setGallerySlide(1)}
                          aria-label="Slide 2"
                        />
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                // Standard Layout
                <div
                  key={index}
                  className={`${styles.factBlock} ${fact.yearRange === '1957 to 1961' || fact.yearRange === '1972 to 1976' ? styles.reversed : (originalIndex % 2 !== 0 ? styles.reversed : '')} ${originalIndex === activeFactIndex ? styles.active : ''}`}
                  data-year-range={fact.yearRange || ''}
                  data-fact-index={originalIndex}
                  ref={(el) => { 
                    if (el) {
                      // Store ref at the display index (index in dataToDisplay)
                      contentRefs.current[index] = el;
                    }
                  }}
                >
                  <div className={styles.factImageWrapper}>
                    <Image
                      src={fact.image}
                      alt={fact.alt}
                      fill
                      unoptimized
                      className={styles.factImage}
                      sizes="(max-width: 1024px) 100vw, 398px"
                    />
                  </div>
                  <div className={styles.factTextWrapper}>
                    <h3 className={styles.factHeading}>
                      {fact.title} {fact.yearRange && <span>({fact.yearRange})</span>}
                    </h3>
                    <div className={styles.factTextContent}>
                      <p className={styles.factDescription}>
                        {fact.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

