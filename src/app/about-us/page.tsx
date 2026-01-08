'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Image from 'next/image'
import Link from 'next/link'
import styles from './styles.module.scss'
import React, { useState, useRef, useEffect } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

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
    description: 'The Yoga Institute organized the first All India Yoga Conference in which 88 Yoga centers participated from across the globe. Drafted Memorandum of Basic Guidelines for All India Seminar of Yoga, Science and Man, sponsored by the Ministry of Health, Government of India The results of the research (a long-term project) were published in book "&quot;Yoga and Therapy."',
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

// Helper function to find original index in FACTS_DATA, handling duplicates
function findOriginalIndex(fact: any): number {
  // Handle the duplicate "1963 to 1970" entries explicitly
  // Gallery type is at index 4, non-gallery is at index 2
  if (fact.yearRange === '1963 to 1970') {
    if (fact.type === 'gallery' || fact.galleryImages) {
      return 4;
    } else {
      return 2;
    }
  }
  
  // For other entries, use findIndex with comprehensive matching
  return FACTS_DATA.findIndex(f => {
    // Match yearRange
    if (f.yearRange !== fact.yearRange) return false;
    
    // Match title
    if (f.title !== fact.title) return false;
    
    // Match type (handle undefined vs empty string)
    const fType = f.type || '';
    const factType = fact.type || '';
    if (fType !== factType) return false;
    
    // Match galleryImages presence (gallery entries have galleryImages)
    const fHasGallery = !!f.galleryImages;
    const factHasGallery = !!fact.galleryImages;
    if (fHasGallery !== factHasGallery) return false;
    
    return true;
  });
}

export default function AboutUsPage() {
  const [activeFactIndex, setActiveFactIndex] = useState(0);
  const [activeLegacyIndex, setActiveLegacyIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isGalleryMobile, setIsGalleryMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [timelineHeight, setTimelineHeight] = useState(0);
  const [selectedYearRange, setSelectedYearRange] = useState<string | null>(null);
  const [clickedDotIndex, setClickedDotIndex] = useState<number | null>(null);
  const [isTimelineSticky, setIsTimelineSticky] = useState(false);
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const hasAutoScrolledRef = useRef(false);
  const isScrollingTimelineRef = useRef(false);
  const isUserScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const timelineScrollQueueRef = useRef<NodeJS.Timeout | null>(null);
  const lastScrollTargetRef = useRef<number | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const legacyCardWrapperRef = useRef<HTMLDivElement>(null);
  const legacyCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const factsContentRef = useRef<HTMLDivElement>(null);
  const factsSectionRef = useRef<HTMLElement>(null);
  const timelineOriginalTop = useRef<number | null>(null);
  // Add at top of component
  const scrollDebounceRef = useRef<NodeJS.Timeout | null>(null);
  const isUserInteractingRef = useRef(false);
  const isUserScrollingManuallyRef = useRef(false);
  const scrollInteractionTimeoutRef = useRef<NodeJS.Timeout | null>(null);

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

  // Set mounted state to prevent hydration errors
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Detect mobile for gallery section (below 768px - tablet and above show desktop view)
  useEffect(() => {
    if (!isMounted) return;

    const checkGalleryMobile = () => {
      const galleryMobile = window.innerWidth < 768; // Only show Swiper below 768px
      setIsGalleryMobile(galleryMobile);
    };

    checkGalleryMobile();
    window.addEventListener('resize', checkGalleryMobile);

    return () => {
      window.removeEventListener('resize', checkGalleryMobile);
    };
  }, [isMounted]);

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

  // Store original timeline position and recalculate on mount/resize
  useEffect(() => {
    const calculateOriginalTop = () => {
      if (timelineRef.current) {
        const rect = timelineRef.current.getBoundingClientRect();
        timelineOriginalTop.current = rect.top + window.scrollY;
      }
    };

    // Calculate on mount
    calculateOriginalTop();

    // Recalculate on resize
    const handleResize = () => {
      // Only recalculate if not currently sticky to avoid jumping
      if (!isTimelineSticky) {
        calculateOriginalTop();
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [isTimelineSticky]);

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

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Track user scrolling for debouncing (works on all devices)
  useEffect(() => {
    const handleScrollTracking = () => {
      // Mark that user is scrolling
      isUserScrollingRef.current = true;
      
      // Clear existing timeout
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      
      // Reset scrolling flag after scroll stops (longer on mobile for touch scrolling)
      const scrollStopDelay = isMobile ? 400 : 200;
      scrollTimeoutRef.current = setTimeout(() => {
        isUserScrollingRef.current = false;
      }, scrollStopDelay);
    };

    window.addEventListener('scroll', handleScrollTracking, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScrollTracking);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [isMobile]);

  // Update active fact based on scroll position (desktop only - IntersectionObserver handles mobile)
  useEffect(() => {
    // On mobile, skip this handler - IntersectionObserver handles it better
    if (isMobile || isAutoScrolling || clickedDotIndex !== null) return;

    let ticking = false;
    let lastUpdateTime = 0;
    const UPDATE_THROTTLE = 100;

    const handleScroll = () => {
      if (ticking) return;
      
      const now = Date.now();
      if (now - lastUpdateTime < UPDATE_THROTTLE) {
        return;
      }
      
      ticking = true;
      lastUpdateTime = now;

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
              const originalIndex = findOriginalIndex(fact);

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
  }, [isAutoScrolling, clickedDotIndex, isMobile]);

  // Reset contentRefs and titleRefs when clickedDotIndex changes (which changes dataToDisplay)
  useEffect(() => {
    // Clear refs when filtering changes to allow re-population
    // Use a small delay to ensure DOM updates are complete before clearing
    const timeoutId = setTimeout(() => {
      contentRefs.current = [];
      titleRefs.current = [];
    }, 50);
    
    return () => clearTimeout(timeoutId);
  }, [clickedDotIndex]);

  // Add this effect BEFORE the IntersectionObserver effect
  useEffect(() => {
    const handleUserScroll = () => {
      isUserScrollingManuallyRef.current = true;
      
      if (scrollInteractionTimeoutRef.current) {
        clearTimeout(scrollInteractionTimeoutRef.current);
      }
      
      scrollInteractionTimeoutRef.current = setTimeout(() => {
        isUserScrollingManuallyRef.current = false;
      }, isMobile ? 800 : 500);
    };

    window.addEventListener('scroll', handleUserScroll, { passive: true });
    window.addEventListener('touchmove', handleUserScroll, { passive: true });
    window.addEventListener('wheel', handleUserScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleUserScroll);
      window.removeEventListener('touchmove', handleUserScroll);
      window.removeEventListener('wheel', handleUserScroll);
      if (scrollInteractionTimeoutRef.current) {
        clearTimeout(scrollInteractionTimeoutRef.current);
      }
    };
  }, [isMobile]);

  // REPLACE the entire IntersectionObserver effect with this simplified version:
  useEffect(() => {
    if (clickedDotIndex !== null) return; // Don't update during filtering

    const currentDataToDisplay = getFactsData(clickedDotIndex);
    const observers: IntersectionObserver[] = [];

    const options = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: [0.3, 0.6], // Simplified thresholds
    };

    const refToOriginalIndex = new Map<HTMLElement, number>();

    titleRefs.current.forEach((ref, displayIndex) => {
      if (!ref) return;

      const fact = currentDataToDisplay[displayIndex];
      if (!fact) return;

      const originalIndex = findOriginalIndex(fact);

      if (originalIndex !== -1) {
        refToOriginalIndex.set(ref, originalIndex);

        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio > 0.4) {
              const idx = refToOriginalIndex.get(entry.target as HTMLElement);
              if (idx !== undefined) {
                setActiveFactIndex(idx);
              }
            }
          });
        }, options);

        observer.observe(ref);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [clickedDotIndex]);

  // Add scroll interaction tracking
  useEffect(() => {
    const handleInteractionStart = () => {
      isUserInteractingRef.current = true;
      if (scrollDebounceRef.current) {
        clearTimeout(scrollDebounceRef.current);
      }
    };

    const handleInteractionEnd = () => {
      scrollDebounceRef.current = setTimeout(() => {
        isUserInteractingRef.current = false;
      }, 1000);
    };

    window.addEventListener('scroll', handleInteractionStart, { passive: true });
    window.addEventListener('touchstart', handleInteractionStart, { passive: true });
    window.addEventListener('wheel', handleInteractionStart, { passive: true });
    
    window.addEventListener('scrollend', handleInteractionEnd);
    window.addEventListener('touchend', handleInteractionEnd);

    return () => {
      window.removeEventListener('scroll', handleInteractionStart);
      window.removeEventListener('touchstart', handleInteractionStart);
      window.removeEventListener('wheel', handleInteractionStart);
      window.removeEventListener('scrollend', handleInteractionEnd);
      window.removeEventListener('touchend', handleInteractionEnd);
      if (scrollDebounceRef.current) {
        clearTimeout(scrollDebounceRef.current);
      }
    };
  }, []);

  // Helper function to scroll timeline to active dot
  const scrollTimelineToActiveDot = React.useCallback((force = false) => {
    if (!timelineRef.current || isMobile || clickedDotIndex !== null) return;
    
    // Prevent multiple simultaneous scrolls
    if (isScrollingTimelineRef.current) {
      // If forced (autoscroll), retry after a delay
      if (force) {
        setTimeout(() => {
          if (!isScrollingTimelineRef.current) {
            scrollTimelineToActiveDot(force);
          }
        }, 300);
      }
      return;
    }
    
    isScrollingTimelineRef.current = true;

    // Use requestAnimationFrame to ensure DOM is ready
    requestAnimationFrame(() => {
      if (!timelineRef.current) {
        isScrollingTimelineRef.current = false;
        return;
      }
      
      const timelineContainer = timelineRef.current;
      const dotsContainer = timelineContainer.querySelector(`.${styles.timelineDotsContainer}`) as HTMLElement;
      if (!dotsContainer || dotsContainer.children.length === 0) {
        isScrollingTimelineRef.current = false;
        return;
      }

      const activeDotWrapper = dotsContainer.children[activeFactIndex] as HTMLElement;
      if (!activeDotWrapper) {
        isScrollingTimelineRef.current = false;
        return;
      }

      // Get the dot element inside the wrapper
      const activeDot = activeDotWrapper.querySelector(`.${styles.timelineDot}`) as HTMLElement;
      if (!activeDot) {
        isScrollingTimelineRef.current = false;
        return;
      }

      // Ensure element is laid out
      const containerRect = timelineContainer.getBoundingClientRect();
      const dotRect = activeDot.getBoundingClientRect();
      
      // Check if positions are valid
      if (containerRect.width === 0 || dotRect.width === 0) {
        // Retry after a short delay if layout isn't ready
        isScrollingTimelineRef.current = false;
        setTimeout(() => scrollTimelineToActiveDot(force), 100);
        return;
      }
      
      // Calculate positions relative to the container
      const dotLeft = dotRect.left - containerRect.left + timelineContainer.scrollLeft;
      const containerWidth = containerRect.width;
      const maxScroll = timelineContainer.scrollWidth - containerWidth;

      // Scroll to center the dot
      let targetScroll = dotLeft - containerWidth / 2 + dotRect.width / 2;
      
      // For last index, ensure we don't scroll beyond max
      if (activeFactIndex === FACTS_DATA.length - 1) {
        targetScroll = Math.min(targetScroll, maxScroll);
      }
      
      timelineContainer.scrollTo({
        left: Math.max(0, Math.min(targetScroll, maxScroll)),
        behavior: 'smooth'
      });
      
      // Reset flag after scroll completes (smooth scroll takes ~500ms)
      setTimeout(() => {
        isScrollingTimelineRef.current = false;
        lastScrollTargetRef.current = null; // Reset target after scroll completes
      }, 600);
    });
  }, [isMobile, clickedDotIndex, activeFactIndex]);

  // Unified autoscroll effect: triggers when facts section comes into view
  // COMMENTED OUT - Keep ONLY the IntersectionObserver for tracking scroll position
  // useEffect(() => {
  //   if (!factsSectionRef.current || isMobile || !isMounted || clickedDotIndex !== null) return;

  //   let lastTriggerTime = 0;
  //   const TRIGGER_COOLDOWN = 1000; // Only trigger once per second

  //   const triggerAutoscroll = () => {
  //     const now = Date.now();
  //     if (now - lastTriggerTime < TRIGGER_COOLDOWN) return;
      
  //     lastTriggerTime = now;
  //     hasAutoScrolledRef.current = true;
      
  //     // Clear any pending scrolls from activeFactIndex effect
  //     if (timelineScrollQueueRef.current) {
  //       clearTimeout(timelineScrollQueueRef.current);
  //       timelineScrollQueueRef.current = null;
  //     }
      
  //     // Reset scroll target to allow autoscroll
  //     lastScrollTargetRef.current = null;
      
  //     // Wait for timeline to be ready
  //     const checkAndScroll = () => {
  //       if (!timelineRef.current || clickedDotIndex !== null) return;
        
  //       const dotsContainer = timelineRef.current.querySelector(`.${styles.timelineDotsContainer}`) as HTMLElement;
  //       if (!dotsContainer || dotsContainer.children.length === 0) {
  //         setTimeout(checkAndScroll, 150);
  //         return;
  //       }
        
  //       // Perform the scroll
  //       scrollTimelineToActiveDot(true);
        
  //       // Allow activeFactIndex changes to scroll after autoscroll completes
  //       // Longer delay to prevent conflicts, especially at index 0
  //       setTimeout(() => {
  //         hasAutoScrolledRef.current = false;
  //         lastScrollTargetRef.current = activeFactIndex; // Set target to prevent immediate re-scroll
  //       }, 1500); // Increased from 1200ms
  //     };
      
  //     // Delay to ensure DOM is ready
  //     setTimeout(checkAndScroll, 500);
  //   };

  //   // Check initial state (for refresh scenario)
  //   const checkInitial = () => {
  //     if (factsSectionRef.current) {
  //       const rect = factsSectionRef.current.getBoundingClientRect();
  //       const isInView = rect.top < window.innerHeight * 0.8 && rect.bottom > 0;
  //       if (isInView) {
  //         triggerAutoscroll();
  //       }
  //     }
  //   };
    
  //   // Check after mount
  //   setTimeout(checkInitial, 1000);

  //   // IntersectionObserver for scroll detection
  //   const observer = new IntersectionObserver(
  //     (entries) => {
  //       entries.forEach((entry) => {
  //         if (entry.isIntersecting && entry.intersectionRatio > 0.1) {
  //           triggerAutoscroll();
  //         }
  //       });
  //     },
  //     {
  //       root: null,
  //       rootMargin: '0px 0px -20% 0px',
  //       threshold: [0, 0.1, 0.2, 0.3],
  //     }
  //   );

  //   observer.observe(factsSectionRef.current);

  //   return () => {
  //     observer.disconnect();
  //   };
  // }, [isMobile, clickedDotIndex, scrollTimelineToActiveDot, isMounted]);

  // Scroll timeline horizontally when activeFactIndex changes (desktop only)
  // COMMENTED OUT - Keep ONLY the IntersectionObserver for tracking scroll position
  // useEffect(() => {
  //   if (isMobile || !timelineRef.current || clickedDotIndex !== null || !isMounted) return;
    
  //   // Don't scroll if currently auto-scrolling or already scrolling
  //   if (hasAutoScrolledRef.current || isScrollingTimelineRef.current) return;
    
  //   // Skip if same target as last scroll (prevents duplicate scrolls)
  //   if (lastScrollTargetRef.current === activeFactIndex) return;

  //   // Clear any pending scroll
  //   if (timelineScrollQueueRef.current) {
  //     clearTimeout(timelineScrollQueueRef.current);
  //   }

  //   // Get the last valid index (FACTS_DATA.length - 1)
  //   const lastIndex = FACTS_DATA.length - 1;
  //   const isFirstOrLast = activeFactIndex === 0 || activeFactIndex === lastIndex;
    
  //   // Queue the scroll with debounce - longer for first/last indices to prevent conflicts
  //   const debounceDelay = isFirstOrLast ? 400 : 300;
  //   timelineScrollQueueRef.current = setTimeout(() => {
  //     // Double-check conditions after debounce
  //     if (!timelineRef.current || clickedDotIndex !== null || hasAutoScrolledRef.current || isScrollingTimelineRef.current) {
  //       timelineScrollQueueRef.current = null;
  //       return;
  //     }
      
  //     // Check if timeline is in viewport
  //     const timelineRect = timelineRef.current.getBoundingClientRect();
  //     if (timelineRect.top >= window.innerHeight || timelineRect.bottom <= 0) {
  //       timelineScrollQueueRef.current = null;
  //       return;
  //     }
      
  //     requestAnimationFrame(() => {
  //       if (!timelineRef.current) {
  //         timelineScrollQueueRef.current = null;
  //         return;
  //       }
        
  //       const timelineContainer = timelineRef.current;
  //       const dotsContainer = timelineContainer.querySelector(`.${styles.timelineDotsContainer}`) as HTMLElement;
  //       if (!dotsContainer || dotsContainer.children.length <= activeFactIndex) {
  //         timelineScrollQueueRef.current = null;
  //         return;
  //       }
        
  //       const activeDotWrapper = dotsContainer.children[activeFactIndex] as HTMLElement;
  //       if (!activeDotWrapper) {
  //         timelineScrollQueueRef.current = null;
  //         return;
  //       }
        
  //       const activeDot = activeDotWrapper.querySelector(`.${styles.timelineDot}`) as HTMLElement;
  //       if (!activeDot) {
  //         timelineScrollQueueRef.current = null;
  //         return;
  //       }
        
  //       const containerRect = timelineContainer.getBoundingClientRect();
  //       const dotRect = activeDot.getBoundingClientRect();
        
  //       // Calculate if dot is already visible
  //       const dotLeft = dotRect.left - containerRect.left + timelineContainer.scrollLeft;
  //       const containerWidth = containerRect.width;
  //       const visibleLeft = timelineContainer.scrollLeft;
  //       const visibleRight = visibleLeft + containerWidth;
  //       // Larger margin for first/last indices to prevent unnecessary scrolls
  //       const margin = isFirstOrLast ? containerWidth * 0.4 : containerWidth * 0.3;
        
  //       // For last index, check if we're at max scroll (don't scroll if already at end)
  //       if (activeFactIndex === lastIndex) {
  //         const maxScroll = timelineContainer.scrollWidth - containerWidth;
  //         const currentScroll = timelineContainer.scrollLeft;
  //         // If already near the end, don't scroll
  //         if (currentScroll >= maxScroll - 50) {
  //           lastScrollTargetRef.current = activeFactIndex;
  //           timelineScrollQueueRef.current = null;
  //           return;
  //         }
  //       }
        
  //       // Only scroll if dot is not visible
  //       if (dotLeft < visibleLeft + margin || dotLeft > visibleRight - margin) {
  //         lastScrollTargetRef.current = activeFactIndex;
  //         scrollTimelineToActiveDot();
  //       } else {
  //         // Even if not scrolling, update target to prevent re-triggering
  //         lastScrollTargetRef.current = activeFactIndex;
  //       }
        
  //       timelineScrollQueueRef.current = null;
  //     });
  //   }, debounceDelay);

  //   return () => {
  //     if (timelineScrollQueueRef.current) {
  //       clearTimeout(timelineScrollQueueRef.current);
  //       timelineScrollQueueRef.current = null;
  //     }
  //   };
  // }, [activeFactIndex, isMobile, clickedDotIndex, scrollTimelineToActiveDot, isMounted]);

  // Auto-scroll to active fact block (disabled - we want manual scroll to update timeline)
  // This effect is kept but disabled to prevent conflicts with user scrolling

  const handleTimelineClick = (index: number) => {
    // Toggle off if clicking same dot
    if (clickedDotIndex === index) {
      setClickedDotIndex(null);
      setActiveFactIndex(0);
      setSelectedYearRange(null);
      
      // Scroll timeline to active dot after reset
      setTimeout(() => {
        if (timelineRef.current && !isMobile) {
          scrollTimelineToActiveDot();
        }
      }, 100);
      return;
    }

    // Cumulative filtering - show all items from clicked index onward
    setClickedDotIndex(index);
    setActiveFactIndex(index); // Set active index to clicked index
    setSelectedYearRange(null);

    // Scroll to timeline section
    timelineRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
    
    // Scroll timeline to clicked dot after a delay to ensure DOM updates
    setTimeout(() => {
      if (timelineRef.current && !isMobile) {
        scrollTimelineToActiveDot();
      }
    }, 200);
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
                The Yoga Institute, established by Shri Yogendra Ji in 1918 is the world&apos;s oldest Yoga Center. Being the world&apos;s first established yoga center, the institute has served as a foundation for the evolution of yoga throughout the world. Its 100 year old legacy is suffused with the ideals, wisdom and practice of Yoga and the yogic way of life. This legacy is also the source of a deep, unwavering, global commitment to self-transformation through Yoga. As part of its commitment to this legacy, the Institute has trained more more than 100000 yoga teachers across the globe and has transformed the lives of millions who sought inner transformation, mental peace, and healthy living. The Institute&apos;s significant contribution to Yoga education, standardization of yoga practices, research, and experiential learning has been widely recognized.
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
                style={{ 
                  width: clickedDotIndex === null 
                    ? activeFactIndex === 0 
                      ? '0px'
                      : `calc(((100% - 120px) / ${FACTS_DATA.length - 1}) * ${activeFactIndex} + 60px)`
                    : clickedDotIndex === 0
                      ? '0px'
                      : `calc(((100% - 120px) / ${FACTS_DATA.length - 1}) * ${clickedDotIndex} + 60px)`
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
              const originalIndex = findOriginalIndex(fact);

              return fact.type === 'gallery' ? (
                // Gallery Layout
                <div
                  key={index}
                  className={`${styles.galleryBlock} ${
                    originalIndex % 2 !== 0 ? styles.reversed : ''
                  } ${originalIndex === activeFactIndex ? styles.active : ''}`}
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
                    <h3 
                      className={styles.factHeading}
                      ref={(el) => { 
                        if (el) {
                          titleRefs.current[index] = el;
                        }
                      }}
                    >
                      {fact.title} {fact.yearRange && <span>({fact.yearRange})</span>}
                    </h3>
                    <p className={styles.factDescription}>
                      {fact.description}
                    </p>
                  </div>
                  <div className={styles.gallerySwiperContainer}>
                    {/* Desktop Grid Layout - Shows all 6 images */}
                    <div className={styles.galleryGridDesktop}>
                      {/* Image 1 */}
                      <div className={styles.gridImageWrapper}>
                        <Image
                          src={fact.galleryImages[0]}
                          alt="Gallery 1"
                          fill
                          unoptimized
                          className={`${styles.gridImage} ${styles.gridImageDesktop}`}
                        />
                      </div>
                      {/* Image 2 - Tall (spans 2 rows) */}
                      <div className={`${styles.gridImageWrapper} ${styles.tallImage}`}>
                        <Image
                          src={fact.galleryImages[1]}
                          alt="Gallery 2"
                          fill
                          unoptimized
                          className={`${styles.gridImage} ${styles.gridImageDesktop}`}
                        />
                      </div>
                      {/* Image 3 */}
                      <div className={styles.gridImageWrapper}>
                        <Image
                          src={fact.galleryImages[2]}
                          alt="Gallery 3"
                          fill
                          unoptimized
                          className={`${styles.gridImage} ${styles.gridImageDesktop}`}
                        />
                      </div>
                      {/* Image 4 */}
                      <div className={styles.gridImageWrapper}>
                        <Image
                          src={fact.galleryImages[3]}
                          alt="Gallery 4"
                          fill
                          unoptimized
                          className={`${styles.gridImage} ${styles.gridImageDesktop}`}
                        />
                      </div>
                      {/* Images 5 & 6 Pair */}
                      <div className={styles.galleryPair}>
                        <div className={styles.gridImageWrapper}>
                          <Image
                            src={fact.galleryImages[4]}
                            alt="Gallery 5"
                            fill
                            unoptimized
                            className={`${styles.gridImage} ${styles.gridImageDesktop}`}
                          />
                        </div>
                        <div className={styles.gridImageWrapper}>
                          <Image
                            src={fact.galleryImages[5]}
                            alt="Gallery 6"
                            fill
                            unoptimized
                            className={`${styles.gridImage} ${styles.gridImageDesktop}`}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Mobile Swiper - Shows 3 images per slide - Only render after mount to avoid hydration errors */}
                    {isMounted && fact.galleryImagesMobile && (
                      <div className={styles.gallerySwiperWrapper}>
                        <Swiper
                          modules={[Navigation, Pagination]}
                          spaceBetween={0}
                          slidesPerView={1}
                          navigation={true}
                          pagination={{
                            clickable: true,
                            dynamicBullets: false,
                          }}
                          className={styles.gallerySwiper}
                        >
                        {/* Slide 1 - Gallery 1 top left, Gallery 2 tall right, Gallery 3 bottom left */}
                        <SwiperSlide className={styles.gallerySwiperSlide}>
                          <div className={styles.gallerySwiperGrid}>
                            {/* Gallery 1 - Top left */}
                            <div className={styles.gridImageWrapper}>
                              <Image
                                src={fact.galleryImagesMobile[0]}
                                alt="Gallery 1"
                                fill
                                unoptimized
                                className={styles.gridImage}
                              />
                            </div>
                            {/* Gallery 2 - Tall right, spans both rows */}
                            <div className={`${styles.gridImageWrapper} ${styles.tallImage}`}>
                              <Image
                                src={fact.galleryImagesMobile[1]}
                                alt="Gallery 2"
                                fill
                                unoptimized
                                className={styles.gridImage}
                              />
                            </div>
                            {/* Gallery 3 - Bottom left */}
                            <div className={styles.gridImageWrapper}>
                              <Image
                                src={fact.galleryImagesMobile[2]}
                                alt="Gallery 3"
                                fill
                                unoptimized
                                className={styles.gridImage}
                              />
                            </div>
                          </div>
                        </SwiperSlide>
                        {/* Slide 2 - Gallery 4 top left, Gallery 5 tall right, Gallery 6 bottom left */}
                        <SwiperSlide className={styles.gallerySwiperSlide}>
                          <div className={styles.gallerySwiperGrid}>
                            {/* Gallery 4 - Top left */}
                            <div className={styles.gridImageWrapper}>
                              <Image
                                src={fact.galleryImagesMobile[3]}
                                alt="Gallery 4"
                                fill
                                unoptimized
                                className={styles.gridImage}
                              />
                            </div>
                            {/* Gallery 5 - Tall right, spans both rows */}
                            <div className={`${styles.gridImageWrapper} ${styles.tallImage}`}>
                              <Image
                                src={fact.galleryImagesMobile[4]}
                                alt="Gallery 5"
                                fill
                                unoptimized
                                className={styles.gridImage}
                              />
                            </div>
                            {/* Gallery 6 - Bottom left */}
                            <div className={styles.gridImageWrapper}>
                              <Image
                                src={fact.galleryImagesMobile[5]}
                                alt="Gallery 6"
                                fill
                                unoptimized
                                className={styles.gridImage}
                              />
                            </div>
                          </div>
                        </SwiperSlide>
                        </Swiper>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                // Standard Layout
                <div
                  key={index}
                  className={`${styles.factBlock} ${
                    fact.yearRange === '1957 to 1961' || fact.yearRange === '1972 to 1976' 
                      ? styles.reversed 
                      : (originalIndex % 2 !== 0 ? styles.reversed : '')
                  } ${originalIndex === activeFactIndex ? styles.active : ''}`}
                  data-year-range={fact.yearRange || ''}
                  data-fact-index={originalIndex}
                  ref={(el) => {
                    if (el) contentRefs.current[index] = el;
                  }}
                >
                  {/* TEXT FIRST - Order 1 */}
                  <div className={styles.factTextWrapper}>
                    <h3 className={styles.factHeading} ref={(el) => {
                      if (el) titleRefs.current[index] = el;
                    }}>
                      {fact.title}
                      {fact.yearRange && <span>({fact.yearRange})</span>}
                    </h3>
                    <div className={styles.factTextContent}>
                      <p className={styles.factDescription}>
                        {fact.description}
                      </p>
                    </div>
                  </div>

                  {/* IMAGE SECOND - Order 2 */}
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

