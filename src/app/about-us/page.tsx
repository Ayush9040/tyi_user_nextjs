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

export default function AboutUsPage() {
  const [activeFactIndex, setActiveFactIndex] = useState(0);
  const [activeLegacyIndex, setActiveLegacyIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [timelineHeight, setTimelineHeight] = useState(0);
  const [selectedYearRange, setSelectedYearRange] = useState<string | null>(null);
  const [clickedDotIndex, setClickedDotIndex] = useState<number | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const legacyCardWrapperRef = useRef<HTMLDivElement>(null);
  const legacyCardRefs = useRef<(HTMLDivElement | null)[]>([]);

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

  const handleTimelineClick = (index: number) => {
    const clickedFact = FACTS_DATA[index];
    const clickedYearRange = clickedFact?.yearRange;
    
    // If clicking the same dot and it's already filtered, reset filter (show all)
    if (clickedDotIndex === index && selectedYearRange === clickedYearRange) {
      setSelectedYearRange(null);
      setClickedDotIndex(null);
      setActiveFactIndex(0);
      timelineRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    
    // Filter by the clicked dot's specific index (not year range)
    if (clickedYearRange) {
      setSelectedYearRange(clickedYearRange);
      setClickedDotIndex(index); // Track which specific dot was clicked
      setActiveFactIndex(0); // Reset to first item in filtered list
      timelineRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      setClickedDotIndex(index);
      setActiveFactIndex(index);
      const targetRef = contentRefs.current[index];
      if (targetRef) {
        const headerOffset = 100; // Adjust for sticky header height if any
        const elementPosition = targetRef.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  // The data to display: filtered by specific clicked index, or all data (default)
  const dataToDisplay = clickedDotIndex !== null && selectedYearRange
    ? FACTS_DATA.filter((fact, index) => index === clickedDotIndex)
    : FACTS_DATA;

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
                India&apos;s Oldest Yoga <br /> Institute — Our Journey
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
                The Yoga Institute, established by Shri Yogendra Ji in 1918 is the world’s oldest Yoga Center. Being the world’s first established yoga center, the institute has served as a foundation for the evolution of yoga throughout the world. Its 100 year old legacy is suffused with the ideals, wisdom and practice of Yoga and the yogic way of life. This legacy is also the source of a deep, unwavering, global commitment to self-transformation through Yoga. As part of its commitment to this legacy, the Institute has trained more more than 100000 yoga teachers across the globe and has transformed the lives of millions who sought inner transformation, mental peace, and healthy living. The Institute’s significant contribution to Yoga education, standardization of yoga practices, research, and experiential learning has been widely recognized.
              </p>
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
                  <h3 className={styles.legacyName}>{legacy.name}</h3>
                  <p className={styles.legacyRole}>{legacy.role}</p>
                  <div className={styles.legacyImageArea}>
                    <div className={styles.legacyImageWrapper}>
                      <Image
                        src={legacy.image}
                        alt={legacy.name}
                        fill
                        unoptimized
                        className={styles.legacyImage}
                        sizes="(max-width: 768px) 100vw, 40vw"
                      />
                    </div>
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
        <section className={styles.factsSection}>
          <div className={styles.factsHeader}>
            <h2 className={styles.factsTitle}>The Yoga Institute Facts</h2>
            <p className={styles.factsSubtitle}>
              Uncover both ancient and new interesting facts about your very own, ‘The Yoga Institute’. Discover fascinating facts about Shri.Yogendra ji, Mother Sita Devi, Dr. Jayadeva, and Dr. Hansaji Yogendra, among others.
            </p>
            <a href="#" className={styles.factsExploreLink}>Explore More ↗</a>
          </div>

          <div className={styles.timelineContainer} ref={timelineRef}>
            <div className={styles.timelineTrack}>
              {/* Background Line */}
              <div className={styles.timelineBaseLine}></div>

              {/* Active Progress Line */}
              <div
                className={styles.timelineProgressBar}
                style={isMobile ? {
                  height: activeFactIndex === 0 
                    ? '0px' 
                    : `calc((100% - 56px) * ${activeFactIndex / (dataToDisplay.length - 1)})`,
                  width: '3px'
                } : {
                  width: activeFactIndex === 0 
                    ? '0px' 
                    : `calc((100% - 200px) * ${activeFactIndex / (dataToDisplay.length - 1)})`
                }}
              ></div>

              {/* Dots */}
              <div className={styles.timelineDotsContainer}>
                {FACTS_DATA.map((fact, index) => {
                  // Only the specific clicked dot should be active
                  const isClickedDot = clickedDotIndex === index;
                  const isActiveDot = selectedYearRange 
                    ? isClickedDot // When filtered, only the clicked dot is active
                    : index === activeFactIndex; // When not filtered, use activeFactIndex
                  
                  // Check if this dot's year range matches the filter (for visual indication)
                  const matchesFilter = selectedYearRange === fact.yearRange;
                  
                  return (
                    <div key={index} className={`${styles.timelineDotWrapper} ${isActiveDot ? styles.active : ''} ${matchesFilter && !isActiveDot ? styles.filtered : ''}`}>
                      <div
                        className={`${styles.timelineDot} ${isActiveDot ? styles.active : ''} ${index <= activeFactIndex && !selectedYearRange ? styles.filled : ''} ${matchesFilter && selectedYearRange ? styles.filled : ''}`}
                        onClick={() => handleTimelineClick(index)}
                      >
                        {isActiveDot && (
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
                      {fact.yearRange && isActiveDot && (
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

          <div className={styles.factsContentContainer}>
            {dataToDisplay.map((fact: any, index) => {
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
                  ref={(el) => { if (el) contentRefs.current[index] = el; }}
                >
                  <div className={styles.galleryTextContent}>
                    <h3 className={styles.factHeading}>
                      {fact.title} {fact.yearRange && <span>({fact.yearRange})</span>}
                    </h3>
                    <p className={styles.factDescription}>
                      {fact.description}
                    </p>
                  </div>
                  <div className={styles.galleryGrid}>
                    {/* Image 1 - Top Left */}
                    <div className={styles.gridImageWrapper}>
                      <Image 
                        src={fact.galleryImages[0]} 
                        alt="Gallery 1" 
                        fill 
                        unoptimized 
                        className={styles.gridImage} 
                      />
                    </div>
                    {/* Image 2 - Middle, Tall (spans 2 rows) */}
                    <div className={`${styles.gridImageWrapper} ${styles.tallImage}`}>
                      <Image 
                        src={fact.galleryImages[1]} 
                        alt="Gallery 2" 
                        fill 
                        unoptimized 
                        className={styles.gridImage} 
                      />
                    </div>
                    {/* Image 3 - Top Right */}
                    <div className={styles.gridImageWrapper}>
                      <Image 
                        src={fact.galleryImages[2]} 
                        alt="Gallery 3" 
                        fill 
                        unoptimized 
                        className={styles.gridImage} 
                      />
                    </div>
                    {/* Image 4 - Bottom Left */}
                    <div className={styles.gridImageWrapper}>
                      <Image 
                        src={fact.galleryImages[3]} 
                        alt="Gallery 4" 
                        fill 
                        unoptimized 
                        className={styles.gridImage} 
                      />
                    </div>
                    {/* Images 5 & 6 - Bottom Right Pair */}
                    <div className={styles.galleryPair}>
                      <div className={styles.gridImageWrapper}>
                        <Image 
                          src={fact.galleryImages[4]} 
                          alt="Gallery 5" 
                          fill 
                          unoptimized 
                          className={styles.gridImage} 
                        />
                      </div>
                      <div className={styles.gridImageWrapper}>
                        <Image 
                          src={fact.galleryImages[5]} 
                          alt="Gallery 6" 
                          fill 
                          unoptimized 
                          className={styles.gridImage} 
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                // Standard Layout
                <div
                  key={index}
                  className={`${styles.factBlock} ${fact.yearRange === '1957 to 1961' || fact.yearRange === '1972 to 1976' ? styles.reversed : (originalIndex % 2 !== 0 ? styles.reversed : '')} ${index === activeFactIndex ? styles.active : ''}`}
                  data-year-range={fact.yearRange || ''}
                  ref={(el) => { if (el) contentRefs.current[index] = el; }}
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
