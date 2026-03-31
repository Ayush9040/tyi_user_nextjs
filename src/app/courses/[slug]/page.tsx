'use client'
import React from 'react'


import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Image from 'next/image'
import Link from 'next/link'
import styles from './styles.module.scss'
import { useState, useRef, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Certification from './components/Certification'

interface CourseSection {
    type: number
    title: string
    subTitle?: string
    desc: string
    highlight?: string
    url?: string
    image?: string
    imageURL?: string
    img?: string
    thumbnail?: string
    cards?: any[]
    chapters?: any[]
    mentors?: any[]
    certificates?: any[]
    questions?: any[]
}

enum CourseSectionType {
    OVERVIEW = 1,
    UNIQUE_OFFERINGS = 2,
    COURSE_CURRICULUM = 3,
    SCHEDULE = 4,
    BENEFITS = 5,
    JOURNEY = 6,
    MENTOR = 7,
    CERTIFICATE = 8,
    FAQ = 9,
    REFUND_POLICY = 10
}

interface CourseData {
    _id: string
    title: string
    courseSlug: string
    desc: string
    courseType: string
    schedule: {
        days: string
        timings: string
    }
    startDates: string[]
    fees: any[]
    sections: CourseSection[]
    bannerImages: string[]
    courseCardImages: string[]
    languages: string[]
    preRequisite?: string
    duration?: string
}

const truncateAtWorthIt = (text: string) => {
    if (!text) return { truncatedText: "", hasMore: false };
    const cutOff = "worth it.";
    const cutOffLower = cutOff.toLowerCase();
    const textLower = text.toLowerCase();
    const index = textLower.indexOf(cutOffLower);
    
    if (index !== -1) {
        const truncated = text.substring(0, index + cutOff.length);
        // Compare trimmed lengths to avoid whitespace issues
        const hasMoreContent = text.trim().length > truncated.trim().length + 5; 
        return {
            truncatedText: truncated,
            hasMore: hasMoreContent
        };
    }
    
    // Fallback if "worth it." is not found (approx character limit for 3 lines)
    if (text.length > 222) {
        return {
            truncatedText: text.substring(0, 219) + "...",
            hasMore: true
        };
    }
    
    return {
        truncatedText: text,
        hasMore: false
    };
};

const testimonialsData = [
    {
        id: 1,
        name: "Malavika Krishnamurthy",
        image: "/course-detail/icons/testimonial.svg",
        mobileImage: "/course-detail/icons/testimonial.svg",
        text: "Being part of The Yoga Institute has been a true privilege. From a 7-day health camp to advanced teacher training, every program deepened my practice. Traveling from Hyderabad to Mumbai was always worth it.",
        mobileText: "It is a great privilege to be a part of The Yoga Institute. I was lucky enough to begin with a 7 Day Health Camp in 2014 then 1 month TTC & 21 days health camp. My quest to better myself didn't end there until I underwent a 3 Months Advanced Teachers' Training Course. For all the above programmes, I have travelled from Hyderabad to Mumbai. The serenity at the Institute is truly transformative.",
        fullText: "Being part of The Yoga Institute has been a true privilege. From a 7-day health camp to advanced teacher training, every program deepened my practice. Traveling from Hyderabad to Mumbai was always worth it."
    },
    {
        id: 2,
        name: "Malavika Krishnamurthy",
        image: "/course-detail/icons/testimonial.svg",
        mobileImage: "/course-detail/icons/testimonial.svg",
        text: "Being part of The Yoga Institute has been a true privilege. From a 7-day health camp to advanced teacher training, every program deepened my practice. Traveling from Hyderabad to Mumbai was always worth it.",
        mobileText: "It is a great privilege to be a part of The Yoga Institute. I was lucky enough to begin with a 7 Day Health Camp in 2014 then 1 month TTC & 21 days health camp. My quest to better myself didn't end there until I underwent a 3 Months Advanced Teachers' Training Course. For all the above programmes, I have travelled from Hyderabad to Mumbai. The serenity at the Institute is truly transformative.",
        fullText: "Being part of The Yoga Institute has been a true privilege. From a 7-day health camp to advanced teacher training, every program deepened my practice. Traveling from Hyderabad to Mumbai was always worth it."
    },
    {
        id: 3,
        name: "Malavika Krishnamurthy",
        image: "/course-detail/icons/testimonial.svg",
        mobileImage: "/course-detail/icons/testimonial.svg",
        text: "My TTC journey at The Yoga Institute led me to the Yoga Therapy Course, and continuing with it felt less like a decision and more like something that was always meant to be...",
        mobileText: "It is a great privilege to be a part of The Yoga Institute. I was lucky enough to begin with a 7 Day Health Camp in 2014 then 1 month TTC & 21 days health camp. My quest to better myself didn't end there until I underwent a 3 Months Advanced Teachers' Training Course. For all the above programmes, I have travelled from Hyderabad to Mumbai. The serenity at the Institute is truly transformative.",
        fullText: "My TTC journey at The Yoga Institute led me to the Yoga Therapy Course, and continuing with it felt less like a decision and more like something that was always meant to be.\n\nNot only were the course and guest lectures beautifully designed, there was something deeply impactful in the way Taruna ma'am taught and shared real cases. She instilled the wisdom of acknowledging “it is what it is,” while continuing to shape an action plan, with the belief that everything can be managed. It’s amazing how the repetition of these teachings throughout the program, in different ways and moments, has settled as a strong base within me. These core reminders worked like magic, becoming the foundation of everything I do—especially in Ahara, where awareness and mindfulness came together naturally."
    }
];

const videoTestimonialsData = [
    {
        name: "Malavika Krishnamurthy",
        text: "Being part of The Yoga Institute has been a true privilege. Traveling from Hyderabad to Mumbai was always worth it.",
        image: "/course-detail/malavika1.webp"
    },
    {
        name: "Malavika Krishnamurthy",
        text: "Being part of The Yoga Institute has been a true privilege. Traveling from Hyderabad to Mumbai was always worth it.",
        image: "/course-detail/malavika2.webp"
    },
    {
        name: "Malavika Krishnamurthy",
        text: "Being part of The Yoga Institute has been a true privilege. Traveling from Hyderabad to Mumbai was always worth it.",
        image: "/course-detail/malavika1.webp"
    },
    {
        name: "Malavika Krishnamurthy",
        text: "Being part of The Yoga Institute has been a true privilege. Traveling from Hyderabad to Mumbai was always worth it.",
        image: "/course-detail/malavika2.webp"
    }
];

const TestimonialCard = ({ testimonial, isActive, isPrev, isNext, onClick, isExpanded, onToggle }: any) => {
    const cardClasses = [styles.testimonialCard];
    if (isActive) cardClasses.push(styles.active);
    if (isPrev) cardClasses.push(styles.prev);
    if (isNext) cardClasses.push(styles.next);
    if (isExpanded) cardClasses.push(styles.expanded);

    const fullContent = testimonial.fullText || testimonial.text || "";
    const { truncatedText, hasMore } = truncateAtWorthIt(fullContent);
    const { truncatedText: mobileTruncated, hasMore: mobileHasMore } = truncateAtWorthIt(testimonial.mobileText || fullContent);

    return (
        <div 
            className={cardClasses.join(' ')} 
            onClick={onClick}
        >
            <div className={styles.imageContainer}>
                <Image 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    width={127} 
                    height={127} 
                    className={`${styles.profileImage} ${styles.desktopOnly}`}
                    unoptimized
                />
                <Image 
                    src={testimonial.mobileImage || testimonial.image} 
                    alt={testimonial.name} 
                    width={100} 
                    height={100} 
                    className={`${styles.profileImage} ${styles.mobileOnly}`}
                    unoptimized
                />
            </div>
            <div className={styles.cardContent}>
                <h3 className={styles.name}>{testimonial.name}</h3>
                <div className={styles.textContainer}>
                    <p className={`${styles.text} ${isExpanded ? styles.isExpanded : ''}`}>
                        <span className={styles.desktopText}>
                            {isExpanded ? fullContent : truncatedText}
                            {hasMore && !isExpanded && (
                                <span 
                                    className={styles.readMore}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        e.preventDefault();
                                        onToggle(testimonial.id, e);
                                    }}
                                >
                                    ... Read more
                                </span>
                            )}
                            {isExpanded && (
                                <span 
                                    className={styles.readMore}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        e.preventDefault();
                                        onToggle(testimonial.id, e);
                                    }}
                                >
                                    &nbsp;Show less
                                </span>
                            )}
                        </span>
                        <span className={styles.mobileText}>
                            {isExpanded ? (testimonial.mobileText || fullContent) : mobileTruncated}
                            {mobileHasMore && !isExpanded && (
                                <span 
                                    className={styles.readMore}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        e.preventDefault();
                                        onToggle(testimonial.id, e);
                                    }}
                                >
                                    ... Read more
                                </span>
                            )}
                            {isExpanded && (
                                <span 
                                    className={styles.readMore}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        e.preventDefault();
                                        onToggle(testimonial.id, e);
                                    }}
                                >
                                    &nbsp;Show less
                                </span>
                            )}
                        </span>
                    </p>
                </div>
            </div>
        </div>
    );
};


export default function CourseDetailPage() {
    const params = useParams()
    const slug = params?.slug as string
    const [courseData, setCourseData] = useState<CourseData | null>(null)
    const [loading, setLoading] = useState(true)

    const [activeTab, setActiveTab] = useState('Overview')
    const [expandedModule, setExpandedModule] = useState<number | null>(0)
    const [isCurriculumExpanded, setIsCurriculumExpanded] = useState(false)
    const [isScheduleExpanded, setIsScheduleExpanded] = useState(false)
    const [testimonialPage, setTestimonialPage] = useState(Math.floor(testimonialsData.length / 2))
    const [expandedTestimonials, setExpandedTestimonials] = useState<Set<number>>(new Set())

    const toggleTestimonial = (index: number) => {
        setExpandedTestimonials(prev => {
            const next = new Set(prev)
            if (next.has(index)) {
                next.delete(index)
            } else {
                next.add(index)
            }
            return next
        })
    }
    const [touchStart, setTouchStart] = useState<number | null>(null)
    const [touchEnd, setTouchEnd] = useState<number | null>(null)
    const [isDragging, setIsDragging] = useState(false)
    const [dragStart, setDragStart] = useState<number | null>(null)
    const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null)
    const [showUpcomingDatesModal, setShowUpcomingDatesModal] = useState(false)
    const [selectedDateOption, setSelectedDateOption] = useState(0)
    const [selectedCertificate, setSelectedCertificate] = useState(0)
    const [selectedProgramCard, setSelectedProgramCard] = useState(0)
    const [isMobileUniqueOfferings, setIsMobileUniqueOfferings] = useState(false)
    const [isMobile, setIsMobile] = useState(false)
    const [uniqueOfferingsActiveIndex, setUniqueOfferingsActiveIndex] = useState(0)
    const [journeyActiveIndex, setJourneyActiveIndex] = useState(0)
    const [summaryActiveIndex, setSummaryActiveIndex] = useState(0)
    const [facilitiesActiveIndex, setFacilitiesActiveIndex] = useState(0)
    const uniqueOfferingsScrollRef = useRef<HTMLDivElement | null>(null)
    const summaryScrollRef = useRef<HTMLDivElement | null>(null)
    const journeyScrollRef = useRef<HTMLDivElement | null>(null)
    const facilitiesScrollRef = useRef<HTMLDivElement | null>(null)
    const testimonialsScrollRef = useRef<HTMLDivElement | null>(null)
    const videoTestimonialsScrollRef = useRef<HTMLDivElement | null>(null)
    const [videoTestimonialPage, setVideoTestimonialPage] = useState(0)
    const [selectedTestimonial, setSelectedTestimonial] = useState<any>(null)
    const [isPaused, setIsPaused] = useState(false)
    const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null)
    const isProgrammaticScrollRef = useRef(false)
    const animationRef = useRef<number | null>(null)





    const handleDotClick = (index: number) => {
        if (!testimonialsScrollRef.current) return;

        isProgrammaticScrollRef.current = true;
        testimonialsScrollRef.current.style.scrollSnapType = 'none';

        setTestimonialPage(index);

        requestAnimationFrame(() => {
            const container = testimonialsScrollRef.current;
            if (!container) return;
            const cards = container.children;
            const targetCard = cards[index] as HTMLElement;
            if (!targetCard) return;

            const containerWidth = container.clientWidth;
            const cardWidth = targetCard.offsetWidth;
            const cardLeft = targetCard.offsetLeft;
            const targetScroll = cardLeft - (containerWidth - cardWidth) / 2;

            smoothScrollTo(container, targetScroll, 600);
        });
    };

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                setLoading(true)
                const response = await fetch(`https://tyi-test.theyogainstitute.org/cms-redis-api/v1/newCourse/course/getBySlug/${slug}`)
                const json = await response.json()
                if (json.success) {
                    setCourseData(json.data)
                }
            } catch (error) {
                console.error('Error fetching course:', error)
            } finally {
                setLoading(false)
            }
        }
        if (slug) fetchCourse()
    }, [slug])

    const getSection = (type: number) => courseData?.sections?.find((s: CourseSection) => s.type == type)

    // Data parsing for sections - moved up so they are available in swipe/scroll handlers
    const uniqueOfferingsSection = getSection(CourseSectionType.UNIQUE_OFFERINGS)
    const designOfferings = [
        {
            title: "Direct Guidance from the Source",
            description: "You will have an opportunity to directly interact with our Guru Dr. Hansaji Yogendra.",
            image: `/course-detail/offerings1.webp`
        },
        {
            title: "Expert-Led Training",
            description: "Develop clarity, focus, and emotional balance through guided meditation.",
            image: `/course-detail/offerings2.webp`
        },
        {
            title: "Masters-Led Training",
            description: "Learn conscious breathing techniques to enhance energy and awareness.",
            image: `/course-detail/offerings3.webp`
        }
    ];

    // Always use the designOfferings data for title, description, and image
    const uniqueOfferings = designOfferings;

    const faqSection = getSection(CourseSectionType.FAQ)
    const faqData = faqSection?.questions || []

    const curriculumSection = getSection(CourseSectionType.COURSE_CURRICULUM)
    const curriculumModules = curriculumSection?.chapters?.map((chapter: any, index: number) => ({
        id: index,
        title: chapter.title,
        subtitle: (typeof chapter.desc === 'string' ? chapter.desc.replace(/<[^>]*>?/gm, '') : '') || '',
        meta: chapter.durationText || `Module ${index + 1} - 2 Hours to Complete`,
        content: chapter.subChapters?.map((sub: any) => ({
            icon: (sub as any).icon || '/icons/bhavas-of-buddhi.svg',
            title: (sub as any).title,
            description: (typeof (sub as any).desc === 'string' ? (sub as any).desc.replace(/<[^>]*>?/gm, '') : '') || ''
        }))
    })) || []

    const certificationsSection = getSection(CourseSectionType.CERTIFICATE)
    const certificates = certificationsSection?.certificates?.map((c: any) => ({
        title: c.name,
        image: c.imageURL,
        benefits: c.points?.map((p: any) => `${p.title} - ${p.desc}`),
        logo: c.secondaryImage || c.imageURL,
        agency: c.agency || ''
    })) || []

    const benefitsSection = getSection(CourseSectionType.BENEFITS)
    const benefits = benefitsSection?.cards?.map((card: any, index: number) => ({
        title: card.title,
        description: (typeof card.desc === 'string' ? card.desc.replace(/&nbsp;|<[^>]*>?/gm, ' ') : '') || '',
        icon: card.icon || '/icons/bhavas-of-buddhi.svg',
        image: card.imageURL || card.image || `/course-detail/journey${(index % 3) + 1}.webp`
    })) || []

    const journeySection = getSection(CourseSectionType.JOURNEY)
    const designJourneyCards = [
        {
            title: "Teach With Confidence",
            description: "Safely guide asana, pranayama, and meditation for every student.",
            image: `/course-detail/journey1.webp`
        },
        {
            title: "Deepen Your Practice",
            description: "Build a daily sadhana rooted in yoga, kriyas, and mindful living.",
            image: `/course-detail/journey2.webp`
        },
        {
            title: "Continue Your Journey",
            description: "Build a daily sadhana rooted in yoga, kriyas, and mindful living.",
            image: `/course-detail/journey3.webp`
        }
    ];
    // Always use the design journey cards data
    const journeyCardsData = designJourneyCards;

    const facilitiesData = [
        {
            title: 'Hostel',
            description: 'Comfortable on-campus stay designed for rest, discipline, and focused learning.',
            image: '/course-detail/hostel.webp'
        },
        {
            title: 'Library',
            description: 'A quiet, curated library supporting deep study, reflection, and lifelong learning.',
            image: '/course-detail/library.webp'
        },
        {
            title: 'Yogic Halls',
            description: 'Dedicated yogic halls designed for silent, disciplined, and mindful practice.',
            image: '/course-detail/yogic_hall.webp'
        },
        {
            title: 'Rooftop Space',
            description: 'A serene rooftop space connecting practice with nature, light, and stillness.',
            image: '/course-detail/rooftop_space.webp'
        }
    ]


    const tabs = React.useMemo(() => {
        if (!courseData?.sections) return []

        const availableTabs: string[] = []
        const sections = courseData.sections

        // Check for sections in preferred order
        if (sections.some(s => s.type == CourseSectionType.OVERVIEW)) availableTabs.push('Overview')
        if (sections.some(s => s.type == CourseSectionType.UNIQUE_OFFERINGS)) availableTabs.push('Unique Offerings')
        if (sections.some(s => s.type == CourseSectionType.COURSE_CURRICULUM)) availableTabs.push('Curriculum')
        if (sections.some(s => s.type == CourseSectionType.CERTIFICATE)) availableTabs.push('Certification')
        
        // Refund Policy - always show
        availableTabs.push('Refund Policy')

        return availableTabs
    }, [courseData?.sections])

    const upcomingDates = [
        { id: 0, dateRange: '1st Sep to 30th Sep 2024', mode: 'Online' },
        { id: 1, dateRange: '1st Sep to 30th Sep 2024', mode: 'Online & Oncampus' },
        { id: 2, dateRange: '1st Sep to 30th Sep 2024', mode: 'Online & Oncampus' },
        { id: 3, dateRange: '1st Sep to 30th Sep 2024', mode: 'Online & Oncampus' },
        { id: 4, dateRange: '1st Sep to 30th Sep 2024', mode: 'Online & Oncampus' },
        { id: 5, dateRange: '1st Sep to 30th Sep 2024', mode: 'Online & Oncampus' }
    ]

    const handleTabClick = (tab: string) => {
        setActiveTab(tab)

        // Map tab names to section IDs
        const sectionMap: { [key: string]: string } = {
            'Overview': 'overview',
            'Unique Offerings': 'unique-offerings',
            'Curriculum': 'curriculum',
            'Certification': 'certification',
            'Refund Policy': 'refund-policy'
        }

        const sectionId = sectionMap[tab]
        if (sectionId) {
            const element = document.getElementById(sectionId)
            if (element) {
                const offset = 100 // Offset for fixed header
                const elementPosition = element.getBoundingClientRect().top
                const offsetPosition = elementPosition + window.pageYOffset - offset

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                })
            }
        } else if (tab === 'Overview') {
            // Scroll to top for Overview
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            })
        }
    }

    // Intersection Observer to update active tab based on scroll position
    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -70% 0px', // Trigger when section is 20% from top
            threshold: 0
        }

        const observerCallback = (entries: IntersectionObserverEntry[]) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.id
                    const tabMap: { [key: string]: string } = {
                        'overview': 'Overview',
                        'unique-offerings': 'Unique Offerings',
                        'curriculum': 'Curriculum',
                        'certification': 'Certification',
                        'refund-policy': 'Refund Policy'
                    }

                    const tabName = tabMap[sectionId]
                    if (tabName && tabs.includes(tabName)) {
                        setActiveTab(tabName)
                    }
                }
            })
        }

        const observer = new IntersectionObserver(observerCallback, observerOptions)

        // Observe all sections
        const sections = [
            'overview',
            'unique-offerings',
            'curriculum',
            'certification',
            'refund-policy'
        ]

        sections.forEach((sectionId) => {
            const element = document.getElementById(sectionId)
            if (element) {
                observer.observe(element)
            }
        })

        return () => {
            sections.forEach((sectionId) => {
                const element = document.getElementById(sectionId)
                if (element) {
                    observer.unobserve(element)
                }
            })
        }
    }, [tabs])


    const [selectedBenefit, setSelectedBenefit] = useState(0)
    const toggleModule = (id: number) => {
        setExpandedModule(expandedModule === id ? null : id)
    }

    const minSwipeDistance = 20

    const [activeSwipeSection, setActiveSwipeSection] = useState<string | null>(null)
    const onTouchStart = (e: React.TouchEvent, section: string) => {
        setTouchEnd(null)
        setTouchStart(e.targetTouches[0].clientX)
        setActiveSwipeSection(section)
    }

    const onTouchMove = (e: React.TouchEvent) => {
        setTouchEnd(e.targetTouches[0].clientX)
    }

    const onTouchEnd = () => {
        if (touchStart === null || touchEnd === null || !activeSwipeSection) {
            setTouchStart(null)
            setTouchEnd(null)
            setActiveSwipeSection(null)
            return
        }
        const distance = touchStart - touchEnd
        const isLeftSwipe = distance > minSwipeDistance
        const isRightSwipe = distance < -minSwipeDistance

        if (activeSwipeSection === 'testimonials') {
            if (isRightSwipe && testimonialPage > 0) {
                handleDotClick(testimonialPage - 1)
            } else if (isLeftSwipe && testimonialPage < testimonialsData.length - 1) {
                handleDotClick(testimonialPage + 1)
            }
        } else if (activeSwipeSection === 'video-testimonials') {
            const container = videoTestimonialsScrollRef.current;
            if (container) {
                if (isRightSwipe && videoTestimonialPage > 0) {
                    const next = videoTestimonialPage - 1;
                    setVideoTestimonialPage(next);
                    container.scrollTo({ left: next * (container.scrollWidth / videoTestimonialsData.length), behavior: 'smooth' });
                } else if (isLeftSwipe && videoTestimonialPage < videoTestimonialsData.length - 1) {
                    const next = videoTestimonialPage + 1;
                    setVideoTestimonialPage(next);
                    container.scrollTo({ left: next * (container.scrollWidth / videoTestimonialsData.length), behavior: 'smooth' });
                }
            }
        } else if (activeSwipeSection === 'journey') {
            if (isLeftSwipe && journeyActiveIndex < journeyCardsData.length - 1) {
                setJourneyActiveIndex(journeyActiveIndex + 1)
            }
            if (isRightSwipe && journeyActiveIndex > 0) {
                setJourneyActiveIndex(journeyActiveIndex - 1)
            }
        } else if (activeSwipeSection === 'facilities') {
            if (isLeftSwipe && facilitiesActiveIndex < facilitiesData.length - 1) {
                setFacilitiesActiveIndex(facilitiesActiveIndex + 1)
            }
            if (isRightSwipe && facilitiesActiveIndex > 0) {
                setFacilitiesActiveIndex(facilitiesActiveIndex - 1)
            }
        } else if (activeSwipeSection === 'unique-offerings') {
            if (isLeftSwipe && uniqueOfferingsActiveIndex < uniqueOfferings.length - 1) {
                setUniqueOfferingsActiveIndex(uniqueOfferingsActiveIndex + 1)
            }
            if (isRightSwipe && uniqueOfferingsActiveIndex > 0) {
                setUniqueOfferingsActiveIndex(uniqueOfferingsActiveIndex - 1)
            }
        } else if (activeSwipeSection === 'summary') {
            if (isLeftSwipe && summaryActiveIndex < 1) {
                setSummaryActiveIndex(summaryActiveIndex + 1)
            }
            if (isRightSwipe && summaryActiveIndex > 0) {
                setSummaryActiveIndex(summaryActiveIndex - 1)
            }
        }

        setTouchStart(null)
        setTouchEnd(null)
        setActiveSwipeSection(null)
    }

    // Effect to center the middle card on mount
    useEffect(() => {
        const timer = setTimeout(() => {
            const middle = Math.floor(testimonialsData.length / 2);
            handleDotClick(middle);
        }, 800);
        return () => clearTimeout(timer);
    }, []);
    
    // Auto-scroll logic deleted for now to allow manual control focus

    const onMouseDown = (e: React.MouseEvent, section: string) => {
        setIsDragging(true)
        setDragStart(e.clientX)
        setTouchEnd(null)
        setActiveSwipeSection(section)
    }

    const onMouseMove = (e: React.MouseEvent) => {
        if (!isDragging || dragStart === null) return
        setTouchEnd(e.clientX)
    }

    const onMouseUp = () => {
        if (!isDragging || dragStart === null || touchEnd === null || !activeSwipeSection) {
            setIsDragging(false)
            setDragStart(null)
            setTouchEnd(null)
            setActiveSwipeSection(null)
            return
        }
        const distance = dragStart - touchEnd
        const isLeftSwipe = distance > minSwipeDistance
        const isRightSwipe = distance < -minSwipeDistance

        if (activeSwipeSection === 'testimonials') {
            if (isLeftSwipe && testimonialPage < testimonialsData.length - 1) {
                setTestimonialPage(testimonialPage + 1)
            }
            if (isRightSwipe && testimonialPage > 0) {
                setTestimonialPage(testimonialPage - 1)
            }
        } else if (activeSwipeSection === 'summary') {
            if (isLeftSwipe && summaryActiveIndex < 1) {
                setSummaryActiveIndex(summaryActiveIndex + 1)
            }
            if (isRightSwipe && summaryActiveIndex > 0) {
                setSummaryActiveIndex(summaryActiveIndex - 1)
            }
        } else if (activeSwipeSection === 'facilities') {
            if (isLeftSwipe && facilitiesActiveIndex < facilitiesData.length - 1) {
                setFacilitiesActiveIndex(facilitiesActiveIndex + 1)
            }
            if (isRightSwipe && facilitiesActiveIndex > 0) {
                setFacilitiesActiveIndex(facilitiesActiveIndex - 1)
            }
        } else if (activeSwipeSection === 'unique-offerings') {
            if (isLeftSwipe && uniqueOfferingsActiveIndex < uniqueOfferings.length - 1) {
                setUniqueOfferingsActiveIndex(uniqueOfferingsActiveIndex + 1)
            }
            if (isRightSwipe && uniqueOfferingsActiveIndex > 0) {
                setUniqueOfferingsActiveIndex(uniqueOfferingsActiveIndex - 1)
            }
        }

        setIsDragging(false)
        setDragStart(null)
        setTouchEnd(null)
        setActiveSwipeSection(null)
    }

    const onMouseLeave = () => {
        setIsDragging(false)
        setDragStart(null)
        setTouchEnd(null)
    }

    const handleUniqueOfferingsScroll = () => {
        if (uniqueOfferingsScrollRef.current) {
            const { scrollLeft, clientWidth } = uniqueOfferingsScrollRef.current;
            const newIndex = Math.round(scrollLeft / clientWidth);
            if (newIndex !== uniqueOfferingsActiveIndex) {
                setUniqueOfferingsActiveIndex(newIndex);
            }
        }
    };

    const handleSummaryScroll = () => {
        if (summaryScrollRef.current) {
            const { scrollLeft, clientWidth } = summaryScrollRef.current;
            const newIndex = Math.round(scrollLeft / clientWidth);
            if (newIndex !== summaryActiveIndex) {
                setSummaryActiveIndex(newIndex);
            }
        }
    };

    const handleJourneyScroll = () => {
        if (journeyScrollRef.current) {
            const { scrollLeft, clientWidth } = journeyScrollRef.current;
            const newIndex = Math.round(scrollLeft / clientWidth);
            if (newIndex !== journeyActiveIndex) {
                setJourneyActiveIndex(newIndex);
            }
        }
    };

    const handleFacilitiesScroll = () => {
        if (facilitiesScrollRef.current) {
            const { scrollLeft, clientWidth } = facilitiesScrollRef.current;
            const newIndex = Math.round(scrollLeft / clientWidth);
            if (newIndex !== facilitiesActiveIndex) {
                setFacilitiesActiveIndex(newIndex);
            }
        }
    };

    const handleTestimonialsScroll = () => {
        if (isProgrammaticScrollRef.current) return;

        if (scrollTimeoutRef.current) {
            clearTimeout(scrollTimeoutRef.current);
        }

        scrollTimeoutRef.current = setTimeout(() => {
            if (testimonialsScrollRef.current) {
                const container = testimonialsScrollRef.current;
                const { scrollLeft, clientWidth } = container;
                const cards = container.children;
                if (!cards.length) return;

                const trackCenter = scrollLeft + clientWidth / 2;
                let closestIndex = 0;
                let minDistance = Infinity;

                for (let i = 0; i < cards.length; i++) {
                    const card = cards[i] as HTMLElement;
                    const cardCenter = card.offsetLeft + card.offsetWidth / 2;
                    const distance = Math.abs(trackCenter - cardCenter);
                    if (distance < minDistance) {
                        minDistance = distance;
                        closestIndex = i;
                    }
                }

                if (closestIndex !== testimonialPage) {
                    setTestimonialPage(closestIndex);
                }
            }
        }, 150);
    };

    const smoothScrollTo = (container: HTMLElement, targetScroll: number, duration = 600) => {
        if (animationRef.current) {
            cancelAnimationFrame(animationRef.current);
        }

        const startScroll = container.scrollLeft;
        const distance = targetScroll - startScroll;
        
        if (Math.abs(distance) < 1) {
            isProgrammaticScrollRef.current = false;
            return;
        }

        const startTime = performance.now();

        const easeInOutCubic = (t: number) => {
            return t < 0.5
                ? 4 * t * t * t
                : 1 - Math.pow(-2 * t + 2, 3) / 2;
        };

        const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeInOutCubic(progress);

            container.scrollLeft = startScroll + distance * easedProgress;

            if (progress < 1) {
                animationRef.current = requestAnimationFrame(animate);
            } else {
                animationRef.current = null;
                if (testimonialsScrollRef.current) {
                    testimonialsScrollRef.current.style.scrollSnapType = 'x mandatory';
                }
                setTimeout(() => {
                    isProgrammaticScrollRef.current = false;
                }, 200);
            }
        };

        animationRef.current = requestAnimationFrame(animate);
    };



    useEffect(() => {
        if (selectedTestimonial || isPaused) return;

        const intervalId = setInterval(() => {
            const nextIndex = (testimonialPage + 1) % testimonialsData.length;
            handleDotClick(nextIndex);
        }, 6500);

        return () => clearInterval(intervalId);
    }, [testimonialPage, selectedTestimonial, isPaused, testimonialsData.length]);

    const handleVideoTestimonialsScroll = () => {
        if (videoTestimonialsScrollRef.current) {
            const { scrollLeft, clientWidth } = videoTestimonialsScrollRef.current;
            const newIndex = Math.round(scrollLeft / clientWidth);
            if (newIndex !== videoTestimonialPage) {
                setVideoTestimonialPage(newIndex);
            }
        }
    };

    const onWheel = (e: React.WheelEvent) => {
        if (Math.abs(e.deltaY) > 50) {
            if (e.deltaY > 0 && testimonialPage < 2) {
                setTestimonialPage(testimonialPage + 1)
            } else if (e.deltaY < 0 && testimonialPage > 0) {
                setTestimonialPage(testimonialPage - 1)
            }
        }
    }

    useEffect(() => {
        const updateMobile = () => {
            const width = typeof window !== 'undefined' ? window.innerWidth : 768
            setIsMobileUniqueOfferings(width <= 768)
            setIsMobile(width <= 768)
        }
        updateMobile()
        window.addEventListener('resize', updateMobile)
        return () => window.removeEventListener('resize', updateMobile)
    }, [])

    useEffect(() => {
        // Scroll Index logic removed for uniqueOfferings as it now uses transforms
    }, [])
    if (loading) {
        return <div className={styles.loading}>Loading course details...</div>
    }

    if (!courseData) {
        return <div className={styles.error}>Course not found.</div>
    }

    const programDetails = getSection(CourseSectionType.OVERVIEW)
    // const mainBanner = courseData.bannerImages?.[0] || '/course-detail/hero_section.webp'
    const overviewSection = getSection(CourseSectionType.OVERVIEW)
    const mainBanner = courseData.bannerImages?.[0] || 
                      courseData.courseCardImages?.[0] || 
                      (courseData.category && typeof courseData.category !== 'string' ? courseData.category.bannerImages?.[0] : null) ||
                      overviewSection?.imageURL ||
                      overviewSection?.image ||
                      '/course-detail/courseherobg.webp'
    const rawNextBatchDate = courseData.startDates?.[0] || 'TBA'
    // Format date to match img1 feel (concise, if it's a range just show the start)
    const nextBatchDate = rawNextBatchDate.includes(' to ') 
        ? rawNextBatchDate.split(' to ')[0] 
        : rawNextBatchDate
    const minFees = courseData.fees?.[0]?.amount || '0'
    const teachingMethod = courseData.fees?.[0]?.mode || 'Offline'
    const mainLanguage = courseData.languages?.[0] || 'English'
    const courseDuration = courseData.duration || '1 Month'

    const formatScheduleDays = (days: any) => {
        if (!days || typeof days !== 'string') return ''
        return days
            .replace(/Monday/gi, 'Mon')
            .replace(/Tuesday/gi, 'Tue')
            .replace(/Wednesday/gi, 'Wed')
            .replace(/Thursday/gi, 'Thu')
            .replace(/Friday/gi, 'Fri')
            .replace(/Saturday/gi, 'Sat')
            .replace(/Sunday/gi, 'Sun')
    }

    const scheduleSection = getSection(CourseSectionType.SCHEDULE)
    const scheduleData = scheduleSection?.cards?.map((card: any) => ({
        timing: card.title,
        schedule: (typeof card.desc === 'string' ? card.desc.replace(/<[^>]*>?/gm, '') : '') || ''
    })) || []

    const refundPolicySection = courseData?.sections?.find(s => 
        s.type == CourseSectionType.REFUND_POLICY || 
        (s.title && /refund/i.test(s.title))
    )

    // Split schedule data into two roughly equal columns
    const splitIndex = Math.ceil(scheduleData.length / 2)
    const morningSchedule = scheduleData.slice(0, splitIndex)
    const afternoonSchedule = scheduleData.slice(splitIndex)

    return (
        <div className={styles.pageContainer}>
            <Header />
            <main className={styles.main}>
                <section className={styles.heroSection}>
                    <div className={styles.contentWrapper}>
                        {isMobile ? (
                            <div className={styles.mobileHeroContainer}>
                                {/* Breadcrumbs */}
                                <nav className={styles.breadcrumbsMobile}>
                                    <Link href="/courses">Courses</Link>
                                    <span className={styles.breadcrumbSeparator}>/</span>
                                    <Link href="/courses/yoga">Yoga Courses</Link>
                                    <span className={styles.breadcrumbSeparator}>/</span>
                                    <span className={styles.breadcrumbActive}>Course Details</span>
                                </nav>

                                {/* Course Title and Description Section */}
                                <div className={styles.courseTitleSectionMobile}>
                                    <h1 className={styles.courseTitleMobile}>
                                        {courseData.title}
                                    </h1>
                                    <p className={styles.shortDescriptionMobile}>
                                        {courseData.desc}
                                    </p>
                                </div>

                                {/* Next Batch Information */}
                                <div className={styles.nextBatchMobile}>
                                    <span className={styles.nextBatchTextMobile}>Next Batch: {nextBatchDate}</span>
                                    <div className={styles.separatorMobile}></div>
                                    <button
                                        className={styles.viewAllLinkMobile}
                                        onClick={() => setShowUpcomingDatesModal(true)}
                                    >
                                        View all
                                        <Image
                                            src="/icons/arrow_tilt.svg"
                                            alt=""
                                            width={16}
                                            height={16}
                                            className={styles.arrowIcon}
                                            unoptimized
                                        />
                                    </button>
                                </div>

                                {/* Enroll Now Button */}
                                <button className={styles.enrollButtonMobile}>
                                    Enroll Now
                                </button>

                                {/* Video Player */}
                                <div className={styles.videoPlayerMobile}>
                                    <Image
                                        src={mainBanner}
                                        alt={courseData.title}
                                        fill
                                        className={styles.videoImage}
                                        priority
                                        draggable={false}
                                    />
                                    {/* <div className={styles.playButtonIcon}>
                                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <circle cx="24" cy="24" r="24" fill="white" />
                                            <path d="M31.5 24L19.5 31V17L31.5 24Z" fill="#FF6347" />
                                        </svg>
                                    </div> */}
                                </div>

                                {/* Course Overview Box - Slider for mobile */}
                                <div className={styles.summaryBoxMobileWrapper}>
                                    <div
                                        className={styles.summaryBoxMobileSlider}
                                        ref={summaryScrollRef}
                                        onScroll={handleSummaryScroll}
                                    >
                                        <div className={styles.summaryBoxMobileTrack}>
                                            {/* Page 1 (Duration & Teaching Method) */}
                                            <div className={styles.summaryBoxMobilePage}>
                                                <div className={styles.summaryItemMobile}>
                                                    <div className={styles.summaryLabelMobile}>Duration</div>
                                                    <div className={styles.summaryValueMobile}>{courseDuration}</div>
                                                </div>
                                                <div className={styles.summaryDividerVertical}></div>
                                                <div className={styles.summaryItemMobile}>
                                                    <div className={styles.summaryLabelMobile}>Teaching Method</div>
                                                    <div className={styles.summaryValueMobile}>{teachingMethod}</div>
                                                </div>
                                            </div>

                                            {/* Page 2 (Language & Starts From) */}
                                            <div className={styles.summaryBoxMobilePage}>
                                                <div className={styles.summaryItemMobile}>
                                                    <div className={styles.summaryLabelMobile}>Language</div>
                                                    <div className={styles.summaryValueMobile}>{mainLanguage}</div>
                                                </div>
                                                <div className={styles.summaryDividerVertical}></div>
                                                <div className={styles.summaryItemMobile}>
                                                    <div className={styles.summaryLabelMobile}>Starts from</div>
                                                    <div className={styles.summaryValueMobile}>₹{minFees}</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Pagination Dots at bottom right */}
                                    <div className={styles.summaryPaginationDots}>
                                        {[0, 1].map((dot: number) => (
                                            <button
                                                key={`summary-dot-${dot}`}
                                                className={`${styles.summaryPaginationDot} ${summaryActiveIndex === dot ? styles.summaryPaginationDotActive : ''}`}
                                                onClick={() => {
                                                    if (summaryScrollRef.current) {
                                                        const container = summaryScrollRef.current;
                                                        container.scrollTo({
                                                            left: dot * container.clientWidth,
                                                            behavior: 'smooth'
                                                        });
                                                    }
                                                }}
                                                aria-label={`Go to slide ${dot + 1}`}
                                                aria-current={summaryActiveIndex === dot ? 'true' : 'false'}
                                            />
                                        ))}
                                    </div>
                                </div>

                                {/* Navigation Tabs */}
                                <div className={styles.tabsContainerMobile}>
                                    {tabs.map((tab: string) => (
                                        <button
                                            key={tab}
                                            className={`${styles.tabMobile} ${activeTab === tab ? styles.activeTabMobile : ''}`}
                                            onClick={() => handleTabClick(tab)}
                                        >
                                            {tab}
                                        </button>
                                    ))}
                                </div>

                                {/* Program Details Section */}
                                {programDetails && (
                                    <div id="overview" className={styles.programDetailsMobile}>
                                        <h2 className={styles.programDetailsTitleMobile}>{programDetails?.title || 'Program Details'}</h2>
                                        
                                        <div className={styles.programCardsGrid}>
                                            {/* Card 1: Experienced Instructors */}
                                            <div 
                                                className={`${styles.programCard} ${selectedProgramCard === 0 ? styles.highlighted : ''}`}
                                                onClick={() => setSelectedProgramCard(0)}
                                            >
                                                <div className={styles.programCardHeader}>
                                                    <div className={styles.programCardIconWrapper}>
                                                        <Image 
                                                            src="/course-detail/icons/experienced.svg" 
                                                            alt="" 
                                                            width={12} 
                                                            height={12} 
                                                            className={styles.programCardIconImg}
                                                        />
                                                    </div>
                                                    <h3 className={styles.programCardTitle}>Experienced Instructors</h3>
                                                </div>
                                                <p className={styles.programCardDescription}>
                                                    Every class is guided by certified teachers, helping you master alignment, and flow confidently.
                                                </p>
                                            </div>

                                            {/* Card 2: Flexible learning Options */}
                                            <div 
                                                className={`${styles.programCard} ${selectedProgramCard === 1 ? styles.highlighted : ''}`}
                                                onClick={() => setSelectedProgramCard(1)}
                                            >
                                                <div className={styles.programCardHeader}>
                                                    <div className={styles.programCardIconWrapper}>
                                                        <Image 
                                                            src="/course-detail/icons/flexible.svg" 
                                                            alt="" 
                                                            width={12} 
                                                            height={12} 
                                                            className={styles.programCardIconImg}
                                                        />
                                                    </div>
                                                    <h3 className={styles.programCardTitle}>Flexible learning Options</h3>
                                                </div>
                                                <p className={styles.programCardDescription}>
                                                    Choose between online and on-campus formats to suit your personal schedule.
                                                </p>
                                            </div>

                                            {/* Card 3: Recognized Certification */}
                                            <div 
                                                className={`${styles.programCard} ${selectedProgramCard === 2 ? styles.highlighted : ''}`}
                                                onClick={() => setSelectedProgramCard(2)}
                                            >
                                                <div className={styles.programCardHeader}>
                                                    <div className={styles.programCardIconWrapper}>
                                                        <Image 
                                                            src="/course-detail/icons/recognized.svg" 
                                                            alt="" 
                                                            width={12} 
                                                            height={12} 
                                                            className={styles.programCardIconImg}
                                                        />
                                                    </div>
                                                    <h3 className={styles.programCardTitle}>Recognized Certification</h3>
                                                </div>
                                                <p className={styles.programCardDescription}>
                                                    Earn a globally valid certification accredited by several international yoga bodies.
                                                </p>
                                            </div>

                                            {/* Card 4: Comfortable Stay */}
                                            <div 
                                                className={`${styles.programCard} ${selectedProgramCard === 3 ? styles.highlighted : ''}`}
                                                onClick={() => setSelectedProgramCard(3)}
                                            >
                                                <div className={styles.programCardHeader}>
                                                    <div className={styles.programCardIconWrapper}>
                                                        <Image 
                                                            src="/course-detail/icons/comfortable.svg" 
                                                            alt="" 
                                                            width={12} 
                                                            height={12} 
                                                            className={styles.programCardIconImg}
                                                        />
                                                    </div>
                                                    <h3 className={styles.programCardTitle}>Comfortable Stay</h3>
                                                </div>
                                                <p className={styles.programCardDescription}>
                                                    Experience a disciplined, serene, and restorative stay at our Mumbai campus.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Sticky Summary Card (Rendered at bottom for mobile) */}
                                <div className={styles.mobileSummaryCard}>
                                    <div className={styles.stickyCardContent}>
                                        <h2 className={styles.stickyCardTitle}>
                                            {courseData.title}
                                        </h2>

                                        <div className={styles.stickyCardSection}>
                                            <h3 className={styles.stickyCardSectionTitle}>Course Details:</h3>
                                            <div className={styles.stickyCardDetails}>
                                                <div className={styles.stickyCardItem}>
                                                    <span className={styles.checkmark}>✔</span>
                                                    <span>Schedule: {formatScheduleDays(courseData.schedule?.days)} ({courseData.schedule?.timings})</span>
                                                </div>
                                                <div className={styles.stickyCardItem}>
                                                    <span className={styles.checkmark}>✔</span>
                                                    <span>Prerequisites: {courseData.preRequisite || 'None'}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className={styles.stickyCardSection}>
                                            <h3 className={styles.stickyCardSectionTitle}>Fees Details:</h3>
                                            <div className={styles.feesDetails}>
                                                {courseData.fees?.map((fee: any, idx: number) => (
                                                    <div key={idx} className={styles.feeItem}>
                                                        <span className={styles.checkmark}>✔</span>
                                                        <div className={styles.feeItemContent}>
                                                            <span>{fee.mode}: <span className={styles.feeAmount}>{fee.currency} {fee.amount}/-</span></span>
                                                            {fee.description && <span className={styles.feeItemSubtext}>{fee.description}</span>}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <button className={styles.enrolButton}>
                                        Enrol Now
                                        <span className={styles.arrowContainer}>
                                            <Image
                                                src="/icons/arrow-right.svg"
                                                alt=""
                                                width={16}
                                                height={16}
                                                className={styles.enrolArrow}
                                            />
                                        </span>
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                {/* Hero Top Row: Text and Video */}
                                <div className={styles.heroContentRow}>
                                    <div className={styles.heroTopLeft}>
                                        {/* Breadcrumbs */}
                                        <nav className={styles.breadcrumbs}>
                                            <Link href="/courses">Courses</Link>
                                            <span className={styles.breadcrumbSeparator}>/</span>
                                            <Link href="/courses/yoga">Yoga Courses</Link>
                                            <span className={styles.breadcrumbSeparator}>/</span>
                                            <span className={styles.breadcrumbActive}>Course Details</span>
                                        </nav>

                                        {/* Course Title and Description Section */}
                                        <div className={styles.courseTitleSection}>
                                            <h1 className={styles.courseTitle}>
                                                {courseData.title}
                                            </h1>

                                            {/* Short Description */}
                                            <p className={styles.shortDescription}>
                                                {courseData.desc}
                                            </p>
                                        </div>

                                        {/* Next Batch Information */}
                                        <div className={styles.nextBatch}>
                                            <span className={styles.nextBatchText}>Next Batch: {nextBatchDate}</span>
                                            <span className={styles.nextBatchSeparator}>|</span>
                                            <button
                                                className={styles.viewAllLink}
                                                onClick={() => setShowUpcomingDatesModal(true)}
                                            >
                                                View all
                                                <Image
                                                    src="/icons/arrow_tilt.svg"
                                                    alt=""
                                                    width={16}
                                                    height={16}
                                                    className={styles.arrowIcon}
                                                    unoptimized
                                                />
                                            </button>
                                        </div>

                                        {/* Enroll Now Button (Top) */}
                                        <button className={styles.enrollButton}>
                                            Enroll Now
                                        </button>
                                    </div>

                                    <div className={styles.heroTopRight}>
                                        {/* Main Image/Video Player */}
                                        <div className={styles.videoPlayer}>
                                            <Image
                                                src={mainBanner}
                                                alt={courseData.title}
                                                fill
                                                className={styles.videoImage}
                                                priority
                                            />
                                            {/* Play Button Overlay */}
                                            {/* <div className={styles.playButtonIcon}>
                                                <svg width="73" height="73" viewBox="0 0 73 73" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <circle cx="36.5" cy="36.5" r="36.5" fill="white" />
                                                    <path d="M48 36.5L31 46.5V26.5L48 36.5Z" fill="#FF6636" />
                                                </svg>
                                            </div> */}
                                        </div>
                                    </div>
                                </div>

                                {/* Hero Bottom Row: Summary/Tabs and Sticky Card */}
                                <div className={styles.heroContentRow}>
                                    <div className={styles.heroBottomLeft}>
                                        {/* Course Overview Box */}
                                        <div className={styles.summaryBox}>
                                            <div className={styles.summaryItem}>
                                                <div className={styles.summaryLabel}>Duration</div>
                                                <div className={styles.summaryValue}>{courseDuration}</div>
                                            </div>
                                            <div className={styles.summaryDivider}></div>
                                            <div className={styles.summaryItem}>
                                                <div className={styles.summaryLabel}>Teaching Method</div>
                                                <div className={styles.summaryValue}>{teachingMethod}</div>
                                            </div>
                                            <div className={styles.summaryDivider}></div>
                                            <div className={styles.summaryItem}>
                                                <div className={styles.summaryLabel}>Language</div>
                                                <div className={styles.summaryValue}>{mainLanguage}</div>
                                            </div>
                                            <div className={styles.summaryDivider}></div>
                                            <div className={styles.summaryItem}>
                                                <div className={styles.summaryLabel}>Starts from</div>
                                                <div className={styles.summaryValue}>₹{minFees}</div>
                                            </div>
                                        </div>

                                        {/* Tabs and Details Group */}
                                        <div className={styles.tabsAndDetailsGroup}>
                                            {/* Navigation Tabs */}
                                            <div className={styles.tabsContainer}>
                                                {tabs.map((tab: string) => (
                                                    <button
                                                        key={tab}
                                                        className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ''}`}
                                                        onClick={() => handleTabClick(tab)}
                                                    >
                                                        {tab}
                                                    </button>
                                                ))}
                                            </div>

                                            {programDetails && (
                                                <div id="overview" className={styles.programDetails}>
                                                    <h2 className={styles.programDetailsTitle}>{programDetails?.title || 'Program Details'}</h2>
                                                    
                                                    {/* Program detail description could go here if needed, but per img2 we show cards */}
                                                    <div className={styles.programCardsGrid}>
                                                        {/* Card 1: Experienced Instructors */}
                                                        <div 
                                                            className={`${styles.programCard} ${selectedProgramCard === 0 ? styles.highlighted : ''}`}
                                                            onClick={() => setSelectedProgramCard(0)}
                                                        >
                                                            <div className={styles.programCardHeader}>
                                                                <div className={styles.programCardIconWrapper}>
                                                                    <Image 
                                                                        src="/course-detail/icons/experienced.svg" 
                                                                        alt="" 
                                                                        width={18} 
                                                                        height={18} 
                                                                        className={styles.programCardIconImg}
                                                                    />
                                                                </div>
                                                                <h3 className={styles.programCardTitle}>Experienced Instructors</h3>
                                                            </div>
                                                            <p className={styles.programCardDescription}>
                                                                Every class is guided by certified teachers, helping you master alignment, and flow confidently.
                                                            </p>
                                                        </div>

                                                        {/* Card 2: Flexible learning Options */}
                                                        <div 
                                                            className={`${styles.programCard} ${selectedProgramCard === 1 ? styles.highlighted : ''}`}
                                                            onClick={() => setSelectedProgramCard(1)}
                                                        >
                                                            <div className={styles.programCardHeader}>
                                                                <div className={styles.programCardIconWrapper}>
                                                                    <Image 
                                                                        src="/course-detail/icons/flexible.svg" 
                                                                        alt="" 
                                                                        width={18} 
                                                                        height={18} 
                                                                        className={styles.programCardIconImg}
                                                                    />
                                                                </div>
                                                                <h3 className={styles.programCardTitle}>Flexible learning Options</h3>
                                                            </div>
                                                            <p className={styles.programCardDescription}>
                                                                Every class is guided by certified teachers, helping you master alignment, and flow confidently.
                                                            </p>
                                                        </div>

                                                        {/* Card 3: Recognized Certification */}
                                                        <div 
                                                            className={`${styles.programCard} ${selectedProgramCard === 2 ? styles.highlighted : ''}`}
                                                            onClick={() => setSelectedProgramCard(2)}
                                                        >
                                                            <div className={styles.programCardHeader}>
                                                                <div className={styles.programCardIconWrapper}>
                                                                    <Image 
                                                                        src="/course-detail/icons/recognized.svg" 
                                                                        alt="" 
                                                                        width={18} 
                                                                        height={18} 
                                                                        className={styles.programCardIconImg}
                                                                    />
                                                                </div>
                                                                <h3 className={styles.programCardTitle}>Recognized Certification</h3>
                                                            </div>
                                                            <p className={styles.programCardDescription}>
                                                                Every class is guided by certified teachers, helping you master alignment, and flow confidently.
                                                            </p>
                                                        </div>

                                                        {/* Card 4: Comfortable Stay */}
                                                        <div 
                                                            className={`${styles.programCard} ${selectedProgramCard === 3 ? styles.highlighted : ''}`}
                                                            onClick={() => setSelectedProgramCard(3)}
                                                        >
                                                            <div className={styles.programCardHeader}>
                                                                <div className={styles.programCardIconWrapper}>
                                                                    <Image 
                                                                        src="/course-detail/icons/comfortable.svg" 
                                                                        alt="" 
                                                                        width={18} 
                                                                        height={18} 
                                                                        className={styles.programCardIconImg}
                                                                    />
                                                                </div>
                                                                <h3 className={styles.programCardTitle}>Comfortable Stay</h3>
                                                            </div>
                                                            <p className={styles.programCardDescription}>
                                                                Every class is guided by certified teachers, helping you master alignment, and flow confidently.
                                                            </p>
                                                        </div>
                                                    </div>

                                                    {/* Original description if present */}
                                                    {programDetails?.desc && (
                                                        <div
                                                            className={styles.programDescription}
                                                            dangerouslySetInnerHTML={{ __html: programDetails.desc }}
                                                        />
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className={styles.heroBottomRight}>
                                        {/* Sticky Summary Card */}
                                        <div className={styles.stickyCard}>
                                            <div className={styles.stickyCardContent}>
                                                <h2 className={styles.stickyCardTitle}>
                                                    {courseData.title}
                                                </h2>

                                                <div className={styles.stickyCardSection}>
                                                    <h3 className={styles.stickyCardSectionTitle}>Course Details:</h3>
                                                    <div className={styles.stickyCardDetails}>
                                                        <div className={styles.stickyCardItem}>
                                                            <span className={styles.checkmark}>✔</span>
                                                            <span>Schedule: {formatScheduleDays(courseData.schedule?.days)} ({courseData.schedule?.timings})</span>
                                                        </div>
                                                        <div className={styles.stickyCardItem}>
                                                            <span className={styles.checkmark}>✔</span>
                                                            <span>Prerequisites: {courseData.preRequisite || 'None'}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className={styles.stickyCardSection}>
                                                    <h3 className={styles.stickyCardSectionTitle}>Fees Details:</h3>
                                                    <div className={styles.feesDetails}>
                                                        {courseData.fees?.map((fee: any, idx: number) => (
                                                            <div key={idx} className={styles.feeItem}>
                                                                <span className={styles.checkmark}>✔</span>
                                                                <div className={styles.feeItemContent}>
                                                                    <span>{fee.mode}: <span className={styles.feeAmount}>{fee.currency} {fee.amount}/-</span></span>
                                                                    {fee.description && <span className={styles.feeItemSubtext}>{fee.description}</span>}
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>

                                            <button className={styles.enrolButton}>
                                                Enrol Now
                                                <span className={styles.arrowContainer}>
                                                    <Image
                                                        src="/icons/arrow-right.svg"
                                                        alt=""
                                                        width={16}
                                                        height={16}
                                                        className={styles.enrolArrow}
                                                    />
                                                </span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </section>

                {/* Our Unique Offerings Section */}
                {uniqueOfferings.length > 0 && (
                    <section id="unique-offerings" className={styles.uniqueOfferingsSectionOuter} key="unique-offerings">
                        <div className={styles.uniqueOfferingsContainer}>
                            <div className={styles.uniqueOfferingsHeader}>
                                <h2 className={styles.uniqueOfferingsTitle}>{uniqueOfferingsSection?.title || 'Our Unique Offerings'}</h2>
                                <p className={styles.uniqueOfferingsSubtitle}>
                                    {uniqueOfferingsSection?.subTitle || `With over 1,00,000 successfully certified students, the ${courseData.title}`}
                                </p>
                            </div>

                            {isMobileUniqueOfferings ? (
                                <div className={styles.uniqueOffersMobileSliderWrapper}>
                                    <div
                                        className={styles.uniqueOffersCardsSlider}
                                        ref={uniqueOfferingsScrollRef}
                                        onScroll={handleUniqueOfferingsScroll}
                                    >
                                        <div className={styles.uniqueOffersSliderTrack}>
                                            {uniqueOfferings.map((offer: { image: string; title: string; description: string }, index: number) => (
                                                <div
                                                    key={`uo-${index}`}
                                                    className={`${styles.offeringCard} ${styles.uniqueOffersSliderCard}`}
                                                >
                                                    <div className={styles.offeringImageWrapper}>
                                                        <Image
                                                            src={offer.image}
                                                            alt=""
                                                            width={370}
                                                            height={178}
                                                            className={styles.offeringImage}
                                                            unoptimized
                                                            draggable={false}
                                                        />
                                                    </div>
                                                    <div className={styles.offeringCardContent}>
                                                        <h3 className={styles.offeringCardTitle}>{offer.title}</h3>
                                                        <p className={styles.offeringCardDescription}>{offer.description}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className={styles.uniqueOffersIndicators}>
                                        {uniqueOfferings.map((_: any, index: number) => (
                                            <button
                                                key={`uod-${index}`}
                                                className={`${styles.uniqueOffersIndicator} ${uniqueOfferingsActiveIndex === index ? styles.uniqueOffersIndicatorActive : ''
                                                    }`}
                                                onClick={() => {
                                                    if (uniqueOfferingsScrollRef.current) {
                                                        const container = uniqueOfferingsScrollRef.current;
                                                        container.scrollTo({
                                                            left: index * container.clientWidth,
                                                            behavior: 'smooth'
                                                        });
                                                    }
                                                }}
                                                aria-label={`Slide ${index + 1}`}
                                                aria-current={uniqueOfferingsActiveIndex === index ? 'true' : 'false'}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div className={styles.uniqueOfferingsDesktopWrapper}>
                                    <div
                                        className={styles.uniqueOfferingsGrid}
                                        ref={uniqueOfferingsScrollRef}
                                        onScroll={handleUniqueOfferingsScroll}
                                    >
                                        {uniqueOfferings.map((offer: { image: string; title: string; description: string }, index: number) => (
                                            <div key={index} className={`${styles.offeringCard} ${index === 0 ? styles.highlighted : ''}`}>
                                                <div className={styles.offeringImageWrapper}>
                                                    <Image
                                                        src={offer.image}
                                                        alt=""
                                                        width={370}
                                                        height={178}
                                                        className={styles.offeringImage}
                                                        unoptimized
                                                    />
                                                </div>
                                                <div className={styles.offeringCardContent}>
                                                    <h3 className={styles.offeringCardTitle}>{offer.title}</h3>
                                                    <p className={styles.offeringCardDescription}>{offer.description}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    {uniqueOfferings.length > 3 && (
                                        <div className={styles.uniqueOffersIndicators}>
                                            {uniqueOfferings.map((_: any, index: number) => (
                                                <button
                                                    key={`uodd-${index}`}
                                                    className={`${styles.uniqueOffersIndicator} ${uniqueOfferingsActiveIndex === index ? styles.uniqueOffersIndicatorActive : ''}`}
                                                    onClick={() => {
                                                        if (uniqueOfferingsScrollRef.current) {
                                                            const container = uniqueOfferingsScrollRef.current;
                                                            // Calculate index offset considering 3 cards visible
                                                            container.scrollTo({
                                                                left: index * (410 + 24),
                                                                behavior: 'smooth'
                                                            });
                                                        }
                                                    }}
                                                    aria-label={`Slide ${index + 1}`}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                        <span className={styles.uniqueOfferingsDecorativeText}>अष्टांग</span>
                    </section>
                )}

                {/* Course Curriculum Section */}
                {curriculumSection && (
                    <section id="curriculum" className={styles.curriculumSectionOuter} key="curriculum">
                        <div className={styles.curriculumContainer}>
                            <div className={styles.curriculumHeader}>
                                <div className={styles.curriculumLogo}>
                                    <span className={styles.ashtangaText}>अष्टांग</span>
                                </div>
                                <div className={styles.curriculumHeaderContent}>
                                    <h2 className={styles.curriculumTitle}>{curriculumSection.title || 'Course Curriculum'}</h2>
                                    <div className={styles.curriculumSubtitleWrapper}>
                                        <p className={styles.curriculumSubtitle}>
                                            {curriculumSection.subTitle || (typeof curriculumSection.desc === 'string' ? curriculumSection.desc.replace(/&nbsp;|<[^>]*>?/gm, ' ') : `200 hrs Yoga TTC Batch 1`)}
                                        </p>
                                        <Link href="#" className={styles.viewFullSyllabusLink}>
                                            View Full Syllabus
                                            <Image
                                                src="/icons/arrow_tilt.svg"
                                                alt=""
                                                width={16}
                                                height={16}
                                                className={styles.tiltArrowIcon}
                                                unoptimized
                                            />
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.curriculumModulesList}>
                                {curriculumModules.slice(0, isCurriculumExpanded ? curriculumModules.length : 3).map((module: any) => (
                                    <div
                                        key={module.id}
                                        className={`${styles.curriculumModule} ${expandedModule === module.id ? styles.isExpanded : ''}`}
                                    >
                                        <div
                                            className={styles.moduleHeader}
                                            onClick={() => toggleModule(module.id)}
                                        >
                                            <div className={styles.moduleHeaderLeft}>
                                                <h3 className={styles.moduleTitle}>{module.title}</h3>
                                                {expandedModule !== module.id ? (
                                                    <div className={styles.moduleMeta}>
                                                        <div className={styles.moduleMetaItem}>
                                                            <Image
                                                                src="/icons/clock.svg"
                                                                alt=""
                                                                width={18}
                                                                height={18}
                                                                className={styles.clockIcon}
                                                                unoptimized
                                                            />
                                                            <span className={styles.moduleMetaText}>{module.meta || 'Module 1 - 2 Hours to Complete'}</span>
                                                        </div>
                                                        <span className={styles.metaDot}>•</span>
                                                        <span className={styles.moduleCongratulationsText}>
                                                            Congratulations on reaching this milestone.
                                                        </span>
                                                    </div>
                                                ) : (
                                                    <p className={styles.moduleDescription}>
                                                        {module.subtitle || 'Congratulations on reaching this milestone. Watch the Introduction video and review the Capstone Overview before you begin.'}
                                                    </p>
                                                )}
                                            </div>
                                            <div className={`${styles.moduleChevron} ${expandedModule === module.id ? styles.isChevronOpen : ''}`}>
                                                <Image
                                                    src="/icons/course_arrow.svg"
                                                    alt=""
                                                    width={34}
                                                    height={34}
                                                    unoptimized
                                                />
                                            </div>
                                        </div>

                                        {expandedModule === module.id && module.content && (
                                            <div className={styles.moduleBody}>
                                                {module.content.map((topic: any, tIdx: number) => (
                                                    <div key={`topic-${tIdx}`} className={styles.topicItem}>
                                                        <div className={styles.topicIconWrapper}>
                                                            <Image
                                                                src={topic.icon || '/icons/curriculum_topic.svg'}
                                                                alt=""
                                                                width={18}
                                                                height={18}
                                                                className={styles.topicIcon}
                                                                unoptimized
                                                            />
                                                        </div>
                                                        <div className={styles.topicTextContent}>
                                                            <h4 className={styles.topicTitle}>{topic.title}</h4>
                                                            <p className={styles.topicDescription}>{topic.description}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>

                            {curriculumModules.length > 3 && (
                                <div className={styles.viewMoreContainer}>
                                    <button
                                        className={styles.viewMoreLink}
                                        onClick={() => setIsCurriculumExpanded(!isCurriculumExpanded)}
                                    >
                                        {isCurriculumExpanded ? 'View less' : 'View more'}
                                    </button>
                                </div>
                            )}
                        </div>
                    </section>
                )}


                {/* Benefits Beyond the Mat Section */}
                {benefitsSection && (
                    <section id="benefits" className={styles.benefitsSectionOuter}>
                        <div className={styles.benefitsSection}>
                            <div className={styles.benefitsLogo}>
                                <span className={styles.ashtangaText}>अष्टांग</span>
                            </div>

                            <h2 className={styles.benefitsTitle}>{benefitsSection.title}</h2>
                            <p className={styles.benefitsSubtitle}>
                                {benefitsSection.subTitle || (typeof benefitsSection.desc === 'string' ? benefitsSection.desc.replace(/<[^>]*>?/gm, '') : '') || 'Build, deepen, and master your yoga practice with confidence.'}
                            </p>

                            {isMobile ? (
                                <div className={styles.benefitsMobileListOnly}>
                                    {benefits.map((benefit: any, index: number) => {
                                        const isActive = index === selectedBenefit

                                        return (
                                            <div
                                                key={index}
                                                className={`${styles.benefitMobileItemWrapper} ${isActive ? styles.expanded : ''}`}
                                                onClick={() => setSelectedBenefit(index)}
                                            >
                                                {isActive ? (
                                                    <div className={styles.highlightedBenefitUnit}>
                                                        <div className={styles.benefitsImageWrapperMobile}>
                                                            <Image
                                                                src={benefit.image}
                                                                alt={benefit.title}
                                                                width={600}
                                                                height={800}
                                                                className={styles.benefitsImage}
                                                                unoptimized
                                                            />
                                                        </div>
                                                        <div className={styles.benefitCardHighlighted}>
                                                            <div className={styles.benefitHeaderMobile}>
                                                                <div className={styles.benefitIconWrapper}>
                                                                    <Image
                                                                        src={benefit.icon}
                                                                        alt={benefit.title}
                                                                        width={24}
                                                                        height={24}
                                                                        className={styles.benefitIcon}
                                                                        unoptimized
                                                                    />
                                                                </div>
                                                                <h3 className={styles.benefitCardTitle}>{benefit.title}</h3>
                                                            </div>
                                                            <p className={styles.benefitCardDescription}>
                                                                {benefit.description}
                                                            </p>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div className={styles.benefitItem}>
                                                        <div className={styles.benefitIconWrapper}>
                                                            <Image
                                                                src={benefit.icon}
                                                                alt={benefit.title}
                                                                width={24}
                                                                height={24}
                                                                className={styles.benefitIcon}
                                                                unoptimized
                                                            />
                                                        </div>
                                                        <span className={styles.benefitText}>{benefit.title}</span>
                                                    </div>
                                                )}
                                            </div>
                                        )
                                    })}
                                </div>
                            ) : (
                                <div className={styles.benefitsContent}>
                                    <div className={styles.benefitsImageWrapper}>
                                        <Image
                                            src={benefits[selectedBenefit].image}
                                            alt="Benefits"
                                            width={600}
                                            height={800}
                                            className={styles.benefitsImage}
                                            unoptimized
                                        />
                                    </div>

                                    <div className={styles.benefitsList}>
                                        {benefits.map((benefit: any, index: number) => {
                                            const isActive = index === selectedBenefit

                                            return (
                                                <div
                                                    key={index}
                                                    className={isActive ? styles.benefitCardHighlighted : styles.benefitItem}
                                                    onClick={() => setSelectedBenefit(index)}
                                                >
                                                    <div className={styles.benefitIconWrapper}>
                                                        <Image
                                                            src={benefit.icon}
                                                            alt={benefit.title}
                                                            width={24}
                                                            height={24}
                                                            className={styles.benefitIcon}
                                                            unoptimized
                                                        />
                                                    </div>

                                                    {isActive ? (
                                                        <div className={styles.benefitContentWrapper}>
                                                            <h3 className={styles.benefitCardTitle}>{benefit.title}</h3>
                                                            <p className={styles.benefitCardDescription}>
                                                                {benefit.description}
                                                            </p>
                                                        </div>
                                                    ) : (
                                                        <span className={styles.benefitText}>{benefit.title}</span>
                                                    )}
                                                </div>
                                            )
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>
                    </section>
                )}


                {/* Your Journey Beyond Certification Section */}
                {journeySection && (
                    <section id="journey" className={styles.journeySectionOuter}>
                        <div className={styles.journeySection}>
                            <div className={styles.journeyHeader}>
                                <h2 className={styles.journeyTitle}>{journeySection.title || 'Your Journey Beyond Certification'}</h2>
                                <p className={styles.journeySubtitle}>
                                    {journeySection.subTitle || 'Build, deepen, and master your yoga practice with confidence'}
                                </p>
                            </div>

                            <div className={styles.journeyContent}>
                                <div className={styles.masteryHeader}>
                                    <h3 className={styles.masteryTitle}>From Learning to Lifelong Mastery</h3>
                                </div>

                                <div className={styles.journeyCardsNew}>
                                    {journeyCardsData.map((card: any, index: number) => (
                                        <div key={index} className={styles.journeyCardNew}>
                                            <div className={styles.journeyCardImageWrapper}>
                                                <Image
                                                    src={card.image}
                                                    alt={card.title}
                                                    fill
                                                    className={styles.journeyCardBg}
                                                    unoptimized
                                                />
                                                <div className={styles.journeyCardOverlay} />
                                            </div>
                                            <div className={styles.journeyCardContentNew}>
                                                <h3 className={styles.journeyCardTitleNew}>{card.title}</h3>
                                                <p className={styles.journeyCardDescriptionNew}>{card.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* Facilities of the Institute Section */}
                <section className={styles.facilitiesSectionOuter}>
                    <div className={styles.facilitiesSection}>
                        <div className={styles.facilitiesHeader}>
                            <div className={styles.facilitiesHeaderContent}>
                                <h2 className={styles.facilitiesTitle}>Facilities of the Institute</h2>
                                <p className={styles.facilitiesSubtitle}>
                                    Spaces designed to support learning, practice, and inner growth
                                </p>
                                <button className={styles.exploreMoreLink}>
                                    Explore more
                                    <Image
                                        src="/icons/arrow_tilt.svg"
                                        alt=""
                                        width={16}
                                        height={16}
                                        className={styles.arrowIcon}
                                        unoptimized
                                    />
                                </button>
                            </div>
                        </div>

                        {/* Facilities Cards - Desktop Grid / Mobile Slider */}
                        <div className={isMobile ? styles.facilitiesMobileSliderWrapper : styles.facilitiesCardsWrapper}>
                            <div 
                                className={isMobile ? styles.facilitiesMobileSlider : styles.facilitiesCards}
                                ref={isMobile ? facilitiesScrollRef : undefined}
                                onScroll={isMobile ? handleFacilitiesScroll : undefined}
                                onTouchStart={isMobile ? (e) => onTouchStart(e, 'facilities') : undefined}
                                onTouchMove={isMobile ? onTouchMove : undefined}
                                onTouchEnd={isMobile ? onTouchEnd : undefined}
                            >
                                <div className={isMobile ? styles.facilitiesMobileTrack : styles.facilitiesGridInner}>
                                    {facilitiesData.map((facility: any, index: number) => (
                                        <div key={index} className={isMobile ? styles.facilitiesMobileCard : styles.facilityCard}>
                                            <div className={styles.facilityImageWrapper}>
                                                <Image
                                                    src={facility.image}
                                                    alt={facility.title}
                                                    width={297}
                                                    height={173}
                                                    className={styles.facilityImage}
                                                    unoptimized
                                                />
                                            </div>
                                            <div className={styles.facilityCardContent}>
                                                <h3 className={styles.facilityCardTitle}>{facility.title}</h3>
                                                <div className={styles.facilityCardDescFrame}>
                                                    <p className={styles.facilityCardDescription}>{facility.description}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Pagination Dots - Visible on mobile if length > 1, or desktop if more than 4 items */}
                            {(isMobile ? facilitiesData.length > 1 : facilitiesData.length > 4) && (
                                <div className={styles.facilitiesPagination}>
                                    {facilitiesData.map((_: any, index: number) => (
                                        <div
                                            key={index}
                                            className={`${styles.facilityDot} ${facilitiesActiveIndex === index ? styles.activeFacilityDot : ''}`}
                                            onClick={() => {
                                                if (isMobile && facilitiesScrollRef.current) {
                                                    const container = facilitiesScrollRef.current;
                                                    container.scrollTo({
                                                        left: index * container.clientWidth,
                                                        behavior: 'smooth'
                                                    });
                                                } else {
                                                    setFacilitiesActiveIndex(index);
                                                }
                                            }}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                        {isMobile && (
                            <div className={styles.pratyaharaText}>
                                प्रत्याहार
                            </div>
                        )}
                    </div>
                </section>



                {/* Testimonials From Our Students Section */}
                <section className={styles.carouselSection}>
                    <div className={styles.testimonialsHeader}>
                        <h2 className={styles.testimonialsTitle}>Testimonials From Our Students</h2>
                        <p className={styles.testimonialsSubtitle}>Hear directly from students who experienced the transformation</p>
                    </div>

                    <div 
                        className={styles.sliderContainer}
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                    >
                        <div 
                            className={styles.cardsTrack}
                            ref={testimonialsScrollRef}
                            onScroll={() => handleTestimonialsScroll()}
                            onTouchStart={(e) => onTouchStart(e, 'testimonials')}
                            onTouchMove={onTouchMove}
                            onTouchEnd={onTouchEnd}
                        >
                            {testimonialsData.map((item: any, index: number) => {
                                const len = testimonialsData.length;
                                const isActive = index === testimonialPage;
                                const isPrev = index === (testimonialPage - 1 + len) % len;
                                const isNext = index === (testimonialPage + 1) % len;
                                
                                return (
                                    <TestimonialCard
                                        key={item.id || index}
                                        testimonial={item}
                                        isActive={isActive}
                                        isPrev={isPrev}
                                        isNext={isNext}
                                        onClick={() => handleDotClick(index)}
                                        isExpanded={expandedTestimonials.has(item.id)}
                                        onToggle={toggleTestimonial}
                                    />
                                );
                            })}
                        </div>
                    </div>

                    {testimonialsData.length > 2 && (
                        <div className={styles.pagination}>
                            {testimonialsData.map((_: any, index: number) => (
                                <button
                                    key={index}
                                    className={`${styles.dot} ${index === testimonialPage ? styles.activeDot : ''}`}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleDotClick(index);
                                    }}
                                    aria-label={`Go to testimonial ${index + 1}`}
                                />
                            ))}
                        </div>
                    )}


                    {/* Bottom Row: Video Testimonials */}
                    <div className={styles.testimonialsVideoGroup}>
                        <div 
                            className={styles.testimonialsVideoRow}
                            ref={videoTestimonialsScrollRef}
                            onScroll={handleVideoTestimonialsScroll}
                            onTouchStart={(e) => onTouchStart(e, 'video-testimonials')}
                            onTouchMove={onTouchMove}
                            onTouchEnd={onTouchEnd}
                        >
                            {videoTestimonialsData.map((item, index) => (
                                <div key={index} className={styles.videoTestimonialCard}>
                                    <div className={styles.videoThumbnailContainer}>
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            className={styles.videoThumbnail}
                                            unoptimized
                                        />
                                        <div className={styles.videoPlayOverlay}>
                                            <div className={styles.playIconBg}>
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                    <path d="M7 6V18L17 12L7 6Z" fill="#181818" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                    <div className={styles.videoCardContent}>
                                        <h3 className={styles.testimonialCardName}>{item.name}</h3>
                                        <p className={styles.testimonialCardText}>{item.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pagination Dots for Video Group - Only if more than 2 */}
                        {videoTestimonialsData.length > (isMobile ? 1 : 2) && (
                            <div className={styles.testimonialsPagination}>
                                {Array.from({ length: Math.ceil(videoTestimonialsData.length / (isMobile ? 1 : 2)) }).map((_, dotIndex) => (
                                    <div 
                                        key={dotIndex} 
                                        className={`${styles.testimonialDot} ${videoTestimonialPage === dotIndex ? styles.activeTestimonialDot : ''}`}
                                        onClick={() => {
                                            if (videoTestimonialsScrollRef.current) {
                                                const container = videoTestimonialsScrollRef.current;
                                                container.scrollTo({
                                                    left: dotIndex * container.clientWidth,
                                                    behavior: 'smooth'
                                                });
                                                setVideoTestimonialPage(dotIndex);
                                            }
                                        }}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </section>
{/* 
                <section className={styles.certificationSection}>
                    <Certification />
                </section> */}

                <section id="certification" className={styles.certificationSection}>
    <Certification />
</section>

                {/* FAQ Section */}
                {faqSection && (
                    <section id="faq" className={styles.faqSection}>
                        <div className={styles.faqLogo}>
                            <span className={styles.dhaaranaText}>धारणा</span>
                        </div>
                        <div className={styles.faqContainer}>
                            <div className={styles.faqHeader}>
                                <div className={styles.faqHeaderContent}>
                                    <h2 className={styles.faqTitle}>{faqSection?.title}</h2>
                                    <p className={styles.faqSubtitle}>
                                        {faqSection?.subTitle || (typeof faqSection?.desc === 'string' ? faqSection?.desc.replace(/<[^>]*>?/gm, '') : '') || 'Find answers to the most common questions about us.'}
                                    </p>
                                </div>
                            </div>

                            <div className={styles.faqItems}>
                                {faqData.map((faq: any, index: number) => (
                                    <div
                                        key={index}
                                        className={`${styles.faqItem} ${expandedFAQ === index ? styles.faqItemExpanded : ''}`}
                                        onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                                    >
                                        <div className={styles.faqQuestion}>
                                            <span className={styles.faqQuestionText}>{faq.question}</span>
                                            <div className={`${styles.faqChevron} ${expandedFAQ === index ? styles.faqChevronOpen : ''}`}>
                                                <Image
                                                    src="/icons/faq_arrow.svg"
                                                    alt=""
                                                    width={16}
                                                    height={16}
                                                    className={styles.faqArrowIcon}
                                                    unoptimized
                                                />
                                            </div>
                                        </div>
                                        {expandedFAQ === index && (
                                            <div className={styles.faqAnswer}>
                                                <p>{faq.answer}</p>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* Refund Policy Section */}
                {refundPolicySection && (
                    <section id="refund-policy" className={styles.faqSection}>
                        <div className={styles.faqContainer}>
                            <h2 className={styles.faqTitle}>{refundPolicySection?.title}</h2>
                            <div
                                className={styles.faqAnswer}
                                style={{ display: 'block', padding: '20px 0' }}
                                dangerouslySetInnerHTML={{ __html: refundPolicySection?.desc || '' }}
                            />
                        </div>
                    </section>
                )}

                {showUpcomingDatesModal && (
                    <>
                        <div
                            className={styles.modalOverlay}
                            onClick={() => setShowUpcomingDatesModal(false)}
                        />
                        <div className={styles.upcomingDatesModal}>
                            <div className={styles.modalHeader}>
                                <h2 className={styles.modalTitle}>Upcoming Dates</h2>
                                <button
                                    className={styles.modalCloseButton}
                                    onClick={() => setShowUpcomingDatesModal(false)}
                                    aria-label="Close modal"
                                >
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M18 6L6 18M6 6L18 18" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                            </div>
                            <div className={styles.upcomingDatesGrid}>
                                {upcomingDates.map((dateOption: any) => (
                                    <div
                                        key={dateOption.id}
                                        className={`${styles.dateOption} ${selectedDateOption === dateOption.id ? styles.dateOptionSelected : ''}`}
                                        onClick={() => setSelectedDateOption(dateOption.id)}
                                    >
                                        <div className={styles.dateOptionContent}>
                                            <div className={styles.dateOptionDateWrapper}>
                                                <Image
                                                    src="/icons/calender.svg"
                                                    alt="Calendar"
                                                    width={18}
                                                    height={18}
                                                    className={styles.calendarIcon}
                                                    unoptimized
                                                />
                                                <p className={styles.dateOptionDate}>{dateOption.dateRange}</p>
                                            </div>
                                            <div className={styles.dateOptionModeWrapper}>
                                                <Image
                                                    src="/icons/online.svg"
                                                    alt="Online"
                                                    width={18}
                                                    height={18}
                                                    className={styles.onlineIcon}
                                                    unoptimized
                                                />
                                                <p className={styles.dateOptionMode}>{dateOption.mode}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </main>
            <Footer />
        </div>
    )
}

