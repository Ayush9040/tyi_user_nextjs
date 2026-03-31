"use client";
import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import styles from './styles.module.scss';

const Certification = () => {
  const [activeCert, setActiveCert] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activePage, setActivePage] = useState(0);

  const certificates = [
    {
      id: 1,
      name: "Yoga Institute Certificate",
      image: "/course-detail/tyicertificate.webp"
    },
    {
      id: 2,
      name: "Yoga Alliance",
      image: "/course-detail/yogaalliance.webp"
    },
    {
      id: 3,
      name: "Indian Yoga Association",
      image: "/course-detail/indianyogaassociation.webp"
    },
    {
      id: 4,
      name: "Government Certification",
      image: "/course-detail/sathyamevajayathe.webp"
    },
      {
      id: 5,
      name: "International Association of Yoga Therapists",
      image: "/course-detail/iayt.webp"
    }
  ];

  // Specific high-fidelity assets for Mobile responsiveness ONLY
  const mobileLogos = [
    { id: 2, name: "Indian Yoga Association", image: "/course-detail/iya_mobile.webp", originalIndex: 2 },
    { id: 3, name: "Yoga Certification Board", image: "/course-detail/ycb_mobile.webp", originalIndex: 3 },
    { id: 4, name: "Yoga Alliance", image: "/course-detail/yogaalliance.webp", originalIndex: 1 },
    { id: 5, name: "International Association of Yoga Therapists", image: "/course-detail/iayt.webp", originalIndex: 4 }
  ];

  // Derived thumbnails (excluding the active one)
  const thumbnails = certificates
    .map((cert, originalIndex) => ({ ...cert, originalIndex }))
    .filter((_, idx) => idx !== activeCert);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      const maxScroll = scrollWidth - clientWidth;
      if (maxScroll <= 0) return;
      
      const threshold = maxScroll / 2;
      const index = scrollLeft > threshold ? 1 : 0;
      
      if (index !== activePage) {
        setActivePage(index);
      }
    }
  };

  const scrollToPage = (index: number) => {
    if (scrollRef.current) {
      const { scrollWidth, clientWidth } = scrollRef.current;
      const maxScroll = scrollWidth - clientWidth;
      const scrollAmount = index === 0 ? 0 : maxScroll;
      
      scrollRef.current.scrollTo({
        left: scrollAmount,
        behavior: 'smooth'
      });
      setActivePage(index);
    }
  };

  useEffect(() => {
    setActivePage(0);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: 0, behavior: 'instant' });
    }
  }, [activeCert]);

  return (
    <section className={styles.certificationSection}>
      <div className={styles.certContainer}>
        <div className={styles.certHeader}>
          <h2 className={styles.certTitle}>Globally Recognised Certification</h2>
          <p className={styles.certSubtitle}>A credential respected by yoga institutions and professionals worldwide</p>
        </div>

        <div className={styles.certMainArea}>
          <div className={styles.certMainImageWrapper}>
            {/* <Image
              src={certificates[activeCert].image}
              alt={certificates[activeCert].name}
              fill
              className={styles.certMainImage}
              priority
              unoptimized
            /> */}
            <Image
  src={certificates[activeCert].image}
  alt={certificates[activeCert].name}
  fill
  className={styles.certMainImage}
  priority
  sizes="(max-width: 768px) 100vw, 582px"
/>
          </div>

          {/* Web View Logos Section (Untouched) */}
          <div className={styles.certLogosSectionDesktop}>
            <div 
              className={styles.certLogosScrollContainer}
              ref={scrollRef}
              onScroll={handleScroll}
            >
              <div className={styles.certLogosRow}>
                {thumbnails.map((cert) => (
                  <div 
                    key={cert.id} 
                    className={styles.certLogoWrapper}
                    onClick={() => setActiveCert(cert.originalIndex)}
                  >
                    <Image 
                      src={cert.image} 
                      alt={cert.name} 
                      fill 
                      className={styles.certLogo} 
                      unoptimized
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.paginationDots}>
              {[0, 1].map((i) => (
                <span
                  key={i}
                  className={`${styles.dot} ${activePage === i ? styles.activeDot : ''}`}
                  onClick={() => scrollToPage(i)}
                />
              ))}
            </div>
          </div>

          {/* Mobile View Logos Section - High-Fidelity Grid */}
          <div className={styles.certLogosSectionMobile}>
            <div className={styles.certLogosGridMobile}>
              {mobileLogos.map((cert) => (
                <div 
                  key={cert.id} 
                  className={styles.certLogoWrapperMobile}
                  onClick={() => setActiveCert(cert.originalIndex)}
                >
                  <div className={styles.certLogoInnerMobile}>
                    <Image 
                      src={cert.image} 
                      alt={cert.name} 
                      fill 
                      className={styles.certLogo} 
                      unoptimized
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certification;
