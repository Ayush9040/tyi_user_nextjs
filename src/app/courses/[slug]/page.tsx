'use client'
import React from 'react'


import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Image from 'next/image'
import Link from 'next/link'
import styles from './styles.module.scss'
import { useState, useRef, useEffect } from 'react'
import { useParams } from 'next/navigation'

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

const TESTIMONIAL_CHAR_LIMIT = 150

export default function CourseDetailPage() {
    const params = useParams()
    const slug = params?.slug as string
    const [courseData, setCourseData] = useState<CourseData | null>(null)
    const [loading, setLoading] = useState(true)

    const [activeTab, setActiveTab] = useState('Overview')
    const [expandedModule, setExpandedModule] = useState<number | null>(0)
    const [isCurriculumExpanded, setIsCurriculumExpanded] = useState(false)
    const [isScheduleExpanded, setIsScheduleExpanded] = useState(false)
    const [testimonialPage, setTestimonialPage] = useState(1)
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
    const [selectedMentor, setSelectedMentor] = useState(0)
    const [selectedCertificate, setSelectedCertificate] = useState(0)
    const [isMobileUniqueOfferings, setIsMobileUniqueOfferings] = useState(false)
    const [isMobile, setIsMobile] = useState(false)
    const [uniqueOfferingsActiveIndex, setUniqueOfferingsActiveIndex] = useState(0)
    const [journeyActiveIndex, setJourneyActiveIndex] = useState(0)
    const [summaryActiveIndex, setSummaryActiveIndex] = useState(0)
    const [facilitiesActiveIndex, setFacilitiesActiveIndex] = useState(0)
    const [mentorsActiveIndex, setMentorsActiveIndex] = useState(0)
    const uniqueOfferingsScrollRef = useRef<HTMLDivElement | null>(null)
    const summaryScrollRef = useRef<HTMLDivElement | null>(null)
    const journeyScrollRef = useRef<HTMLDivElement | null>(null)
    const facilitiesScrollRef = useRef<HTMLDivElement | null>(null)
    const mentorsScrollRef = useRef<HTMLDivElement | null>(null)
    const testimonialsScrollRef = useRef<HTMLDivElement | null>(null)
    const uniqueOfferingsCardRefs = useRef<HTMLDivElement[]>([])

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

    const getSection = (type: number) => courseData?.sections?.find((s: CourseSection) => s.type === type)

    const tabs = React.useMemo(() => {
        if (!courseData?.sections) return []
        const availableTabs: string[] = []
        courseData.sections.forEach(section => {
            switch (section.type) {
                case CourseSectionType.OVERVIEW: availableTabs.push('Overview'); break
                case CourseSectionType.UNIQUE_OFFERINGS: availableTabs.push('Unique Offerings'); break
                case CourseSectionType.COURSE_CURRICULUM: availableTabs.push('Curriculum'); break
                case CourseSectionType.CERTIFICATE: availableTabs.push('Certificate'); break
                case CourseSectionType.REFUND_POLICY: availableTabs.push('Refund Policy'); break
                default: break
            }
        })
        // Fallback check for refund policy by title if type not explicitly 10
        if (!availableTabs.includes('Refund Policy') && courseData.sections.some(s => s.title?.toLowerCase().includes('refund'))) {
            availableTabs.push('Refund Policy')
        }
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
            'Certificate': 'certification',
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
                        'certification': 'Certificate',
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
            if (isLeftSwipe && testimonialPage < testimonialsData.length - 1) {
                setTestimonialPage(testimonialPage + 1)
            }
            if (isRightSwipe && testimonialPage > 0) {
                setTestimonialPage(testimonialPage - 1)
            }
        } else if (activeSwipeSection === 'mentors') {
            const maxMentorsPage = Math.ceil((mentors.length - 1) / 2) - 1
            if (isLeftSwipe && mentorsActiveIndex < maxMentorsPage) {
                setMentorsActiveIndex(mentorsActiveIndex + 1)
            }
            if (isRightSwipe && mentorsActiveIndex > 0) {
                setMentorsActiveIndex(mentorsActiveIndex - 1)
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
        } else if (activeSwipeSection === 'mentors') {
            const maxMentorsPage = Math.ceil((mentors.length - 1) / 2) - 1
            if (isLeftSwipe && mentorsActiveIndex < maxMentorsPage) {
                setMentorsActiveIndex(mentorsActiveIndex + 1)
            }
            if (isRightSwipe && mentorsActiveIndex > 0) {
                setMentorsActiveIndex(mentorsActiveIndex - 1)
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

    const handleMentorsScroll = () => {
        if (mentorsScrollRef.current) {
            const { scrollLeft, clientWidth } = mentorsScrollRef.current;
            const newIndex = Math.round(scrollLeft / clientWidth);
            if (newIndex !== mentorsActiveIndex) {
                setMentorsActiveIndex(newIndex);
            }
        }
    };

    const handleTestimonialsScroll = () => {
        if (testimonialsScrollRef.current) {
            const { scrollLeft, clientWidth } = testimonialsScrollRef.current;
            const newIndex = Math.round(scrollLeft / clientWidth);
            if (newIndex !== testimonialPage) {
                setTestimonialPage(newIndex);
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
            const width = typeof window !== 'undefined' ? window.innerWidth : 1024
            setIsMobileUniqueOfferings(width < 768)
            setIsMobile(width < 1024)
        }
        updateMobile()
        window.addEventListener('resize', updateMobile)
        return () => window.removeEventListener('resize', updateMobile)
    }, [])

    useEffect(() => {
        // Scroll Index logic removed for uniqueOfferings as it now uses transforms
    }, [])

    const uniqueOfferingsSection = getSection(CourseSectionType.UNIQUE_OFFERINGS)
    const uniqueOfferings = uniqueOfferingsSection?.cards?.map((card: any) => ({
        icon: card.icon || '/icons/one-on-one-guidence.svg',
        title: card.title,
        description: (typeof card.desc === 'string' ? card.desc.replace(/<[^>]*>?/gm, '') : '') || ''
    })) || []

    const faqSection = getSection(CourseSectionType.FAQ)
    const faqData = faqSection?.questions || []

    if (loading) {
        return <div className={styles.loading}>Loading course details...</div>
    }

    if (!courseData) {
        return <div className={styles.error}>Course not found.</div>
    }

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

    const mentorsSection = getSection(CourseSectionType.MENTOR)
    const mentors = mentorsSection?.mentors?.map((m: any) => ({
        name: m.name,
        title: m.career,
        image: m.image,
        description: (typeof m.desc === 'string' ? m.desc.replace(/<[^>]*>?/gm, '') : '') || ''
    })) || []

    const certificationsSection = getSection(CourseSectionType.CERTIFICATE)
    const certificates = certificationsSection?.certificates?.map((c: any) => ({
        title: c.name,
        image: c.imageURL,
        benefits: c.points?.map((p: any) => `${p.title} - ${p.desc}`),
        logo: c.secondaryImage || c.imageURL, // Try secondaryImage for logo
        agency: c.agency || ''
    })) || []

    // const benefitsSection = getSection(CourseSectionType.BENEFITS)
    // const benefits = benefitsSection?.cards?.map((card: any) => ({
    //     title: card.title,
    //     description: (typeof card.desc === 'string' ? card.desc.replace(/<[^>]*>?/gm, '') : '') || '',
    //     icon: card.icon || '/icons/bhavas-of-buddhi.svg',
    //     image: card.imageURL 

    // })) || []


    const benefitsSection = getSection(CourseSectionType.BENEFITS)
    const benefits = benefitsSection?.cards?.map((card: any) => ({
        title: card.title,
        description: (typeof card.desc === 'string' ? card.desc.replace(/<[^>]*>?/gm, '') : '') || '',
        icon: card.icon || '/icons/bhavas-of-buddhi.svg',
        image: card.imageURL

    })) || []

    console.log('debug: benefitsSection', benefitsSection)

    const journeySection = getSection(CourseSectionType.JOURNEY)
    const journeyCardsData = journeySection?.cards?.map((card: any) => ({
        title: card.title,
        description: (typeof card.desc === 'string' ? card.desc.replace(/<[^>]*>?/gm, '') : '') || '',
        icon: card.icon || '/icons/bhavas-of-buddhi.svg'
    })) || []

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

    const testimonialsData = [
        {
            name: 'Malavika Krishnamurthy',
            text: 'It is a great privilege to be a part of The Yoga Institute. I was lucky enough to begin with a 7 Day Health Camp in 2014 then 1 month TTC & 21 days health camp. My quest to better myself didn\'t end there until I underwent a 3 Months Advanced Teachers\' Training Course. For all the above programmes, I have travelled from Hyderabad to Mumbai. The serenity at the Institute II the above programmes...',
            image: '/course-detail/testimonial.webp'
        },
        {
            name: 'Malavika Krishnamurthy',
            text: 'It is a great privilege to be a part of The Yoga Institute. I was lucky enough to begin with a 7 Day Health Camp in 2014 then 1 month TTC & 21 days health camp. My quest to better myself didn\'t end there until I underwent a 3 Months Advanced Teachers\' Training Course. For all the above programmes, I have travelled from Hyderabad to Mumbai. The serenity at the Institute II the above programmes...',
            image: '/course-detail/testimonial.webp'
        },
        {
            name: 'Malavika Krishnamurthy',
            text: 'It is a great privilege to be a part of The Yoga Institute. I was lucky enough to begin with a 7 Day Health Camp in 2014 then 1 month TTC & 21 days health camp. My quest to better myself didn\'t end there until I underwent a 3 Months Advanced Teachers\' Training Course. For all the above programmes, I have travelled from Hyderabad to Mumbai. The serenity at the Institute II the above programmes...',
            image: '/course-detail/testimonial.webp'
        }
    ]

    const programDetails = getSection(CourseSectionType.OVERVIEW)
    const mainBanner = courseData.bannerImages?.[0] || '/course-detail/hero_section.webp'
    const nextBatchDate = courseData.startDates?.[0] || 'TBA'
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

    const refundPolicySection = courseData.sections?.find(s => s.type === CourseSectionType.REFUND_POLICY || s.title?.toLowerCase().includes('refund'))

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
                                    <div className={styles.playButtonIcon}>
                                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <circle cx="24" cy="24" r="24" fill="white" />
                                            <path d="M31.5 24L19.5 31V17L31.5 24Z" fill="#FF6347" />
                                        </svg>
                                    </div>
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
                                        <div
                                            className={styles.programDescriptionMobile}
                                            dangerouslySetInnerHTML={{ __html: programDetails?.desc || '' }}
                                        />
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
                                            <div className={styles.playButtonIcon}>
                                                <svg width="73" height="73" viewBox="0 0 73 73" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <circle cx="36.5" cy="36.5" r="36.5" fill="white" />
                                                    <path d="M48 36.5L31 46.5V26.5L48 36.5Z" fill="#FF6636" />
                                                </svg>
                                            </div>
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
                                                <div
                                                    className={styles.programDescription}
                                                    dangerouslySetInnerHTML={{ __html: programDetails?.desc || '' }}
                                                />
                                            </div>
                                        )}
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
                {uniqueOfferingsSection && (
                    <section id="unique-offerings" className={styles.uniqueOfferingsSection} key="unique-offerings">
                        <div className={styles.uniqueOfferingsContainer}>
                            <h2 className={styles.uniqueOfferingsTitle}>{uniqueOfferingsSection.title}</h2>
                            <p className={styles.uniqueOfferingsSubtitle}>
                                With over 1,00,000 successfully certified students, the 500-Hour Yoga Teacher Training
                            </p>

                            {isMobileUniqueOfferings ? (
                                <div className={styles.uniqueOffersMobileSliderWrapper}>
                                    <div
                                        className={styles.uniqueOffersCardsSlider}
                                        ref={uniqueOfferingsScrollRef}
                                        onScroll={handleUniqueOfferingsScroll}
                                    >
                                        <div className={styles.uniqueOffersSliderTrack}>
                                            {uniqueOfferings.map((offer: { icon: string; title: string; description: string }, index: number) => (
                                                <div
                                                    key={`uo-${index}`}
                                                    className={`${styles.offeringCard} ${styles.uniqueOffersSliderCard}`}
                                                >
                                                    <div className={styles.offeringCardHeader}>
                                                        <div className={styles.offeringIconWrapper}>
                                                            <Image
                                                                src={offer.icon}
                                                                alt=""
                                                                width={40}
                                                                height={40}
                                                                className={styles.offeringIcon}
                                                                unoptimized
                                                                draggable={false}
                                                            />
                                                        </div>
                                                        <div className={styles.offeringCardTitleWrapper}>
                                                            <h3 className={styles.offeringCardTitle}>{offer.title}</h3>
                                                        </div>
                                                    </div>
                                                    <p className={styles.offeringCardDescription}>{offer.description}</p>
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
                                <div className={styles.uniqueOfferingsGrid}>
                                    {uniqueOfferings.map((offer: { icon: string; title: string; description: string }, index: number) => (
                                        <div key={index} className={styles.offeringCard}>
                                            <div className={styles.offeringCardHeader}>
                                                <div className={styles.offeringIconWrapper}>
                                                    <Image
                                                        src={offer.icon}
                                                        alt=""
                                                        width={40}
                                                        height={40}
                                                        className={styles.offeringIcon}
                                                        unoptimized
                                                    />
                                                </div>
                                                <div className={styles.offeringCardTitleWrapper}>
                                                    <h3 className={styles.offeringCardTitle}>{offer.title}</h3>
                                                </div>
                                            </div>
                                            <p className={styles.offeringCardDescription}>{offer.description}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </section>
                )}

                {/* Course Curriculum Section */}
                {curriculumSection && (
                    <section id="curriculum" className={styles.curriculumSectionOuter} key="curriculum">
                        <div className={styles.curriculumSection}>
                            <div className={styles.curriculumContainer}>
                                <div className={styles.curriculumHeader}>
                                    <div className={styles.curriculumLogo}>
                                        <span className={styles.ashtangaText}>अष्टांग</span>
                                    </div>
                                    <div className={styles.curriculumHeaderContent}>
                                        <h2 className={styles.curriculumTitle}>{curriculumSection.title}</h2>
                                        <div className={styles.curriculumSubtitleWrapper}>
                                            <p className={styles.curriculumSubtitle}>{curriculumSection.subTitle || (typeof curriculumSection.desc === 'string' ? curriculumSection.desc.replace(/<[^>]*>?/gm, '') : '')}</p>
                                            <Link href="#" className={styles.viewFullSyllabusLink}>
                                                View Full Syllabus
                                                <Image
                                                    src="/icons/arrow_tilt.svg"
                                                    alt=""
                                                    width={16}
                                                    height={16}
                                                    className={styles.arrowIcon}
                                                    unoptimized
                                                />
                                            </Link>
                                        </div>
                                    </div>
                                </div>

                                <div className={styles.curriculumModules}>
                                    {curriculumModules.slice(0, isCurriculumExpanded ? curriculumModules.length : 3).map((module: any) => (
                                        <div
                                            key={module.id}
                                            className={`${styles.curriculumModule} ${expandedModule === module.id ? styles.expanded : ''}`}
                                        >
                                            <div
                                                className={styles.moduleHeader}
                                                onClick={() => toggleModule(module.id)}
                                            >
                                                <div className={styles.moduleHeaderContent}>
                                                    <h3 className={styles.moduleTitle}>{module.title}</h3>
                                                    {module.subtitle && (
                                                        <p className={styles.moduleSubtitle}>{module.subtitle}</p>
                                                    )}
                                                    <div className={styles.moduleMeta}>
                                                        <Image
                                                            src="/icons/clock.svg"
                                                            alt=""
                                                            width={16}
                                                            height={16}
                                                            className={styles.clockIcon}
                                                            unoptimized
                                                        />
                                                        <span className={styles.moduleMetaText}>{module.meta}</span>
                                                    </div>
                                                </div>
                                                <div className={`${styles.moduleToggle} ${expandedModule === module.id ? styles.moduleToggleOpen : ''}`}>
                                                    <Image
                                                        src="/icons/course_arrow.svg"
                                                        alt=""
                                                        width={34}
                                                        height={34}
                                                        className={styles.courseArrowIcon}
                                                        unoptimized
                                                    />
                                                </div>
                                            </div>

                                            {expandedModule === module.id && module.content && (
                                                <div className={styles.moduleContent}>
                                                    {module.content.map((item: { icon: string; title: string; description: string }, index: number) => (
                                                        <div key={index} className={styles.moduleItem}>
                                                            <div className={styles.moduleItemIcon}>
                                                                <Image
                                                                    src={item.icon}
                                                                    alt=""
                                                                    width={24}
                                                                    height={24}
                                                                    className={styles.moduleIcon}
                                                                    unoptimized
                                                                />
                                                            </div>
                                                            <div className={styles.moduleItemContent}>
                                                                <h4 className={styles.moduleItemTitle}>{item.title}</h4>
                                                                <p className={styles.moduleItemDescription}>{item.description}</p>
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
                                            onClick={() => setIsCurriculumExpanded(!isCurriculumExpanded)}
                                            className={styles.viewMoreLink}
                                        >
                                            {isCurriculumExpanded ? 'View less' : 'View more'}
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </section>
                )}

                {/* Daily Schedule Section */}
                {scheduleData.length > 0 && (
                    <section className={styles.dailyScheduleOuter}>
                        <div className={styles.dailyScheduleSection}>
                            <h2 className={styles.dailyScheduleTitle}>{scheduleSection?.title || 'Daily Schedule'}</h2>
                            <p className={styles.dailyScheduleSubtitle}>
                                {scheduleSection?.subTitle || (typeof scheduleSection?.desc === 'string' ? scheduleSection.desc.replace(/<[^>]*>?/gm, '') : '') || 'Build, deepen, and master your yoga practice with confidence.'}
                            </p>

                            <div className={styles.scheduleTables}>
                                {/* Morning Schedule */}
                                <div className={styles.scheduleTable}>
                                    <div className={styles.scheduleTableHeader}>
                                        <div className={styles.scheduleHeaderCell}>Timing</div>
                                        <div className={styles.scheduleHeaderCell}>Schedule</div>
                                    </div>
                                    {morningSchedule.slice(0, isScheduleExpanded ? undefined : 6).map((item: any, index: number) => (
                                        <div
                                            key={index}
                                            className={`${styles.scheduleRow} ${index % 2 === 0 ? styles.scheduleRowWhite : styles.scheduleRowPeach}`}
                                        >
                                            <div className={styles.scheduleCell}>{item.timing}</div>
                                            <div className={styles.scheduleCell}>{item.schedule}</div>
                                        </div>
                                    ))}
                                </div>

                                {/* Afternoon Schedule - Always shown, but truncated by default */}
                                <div className={styles.scheduleTable}>
                                    <div className={styles.scheduleTableHeader}>
                                        <div className={styles.scheduleHeaderCell}>Timing</div>
                                        <div className={styles.scheduleHeaderCell}>Schedule</div>
                                    </div>
                                    {afternoonSchedule.slice(0, isScheduleExpanded ? undefined : 6).map((item: any, index: number) => (
                                        <div
                                            key={index}
                                            className={`${styles.scheduleRow} ${index % 2 === 0 ? styles.scheduleRowWhite : styles.scheduleRowPeach}`}
                                        >
                                            <div className={styles.scheduleCell}>{item.timing}</div>
                                            <div className={styles.scheduleCell}>{item.schedule}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* View More/Less Button - Show if ANY column has more than 6 items */}
                            {(morningSchedule.length > 6 || afternoonSchedule.length > 6) && (
                                <div className={styles.viewMoreContainer} style={{ marginTop: '24px' }}>
                                    <button
                                        onClick={() => setIsScheduleExpanded(!isScheduleExpanded)}
                                        className={styles.viewMoreLink}
                                    >
                                        {isScheduleExpanded ? 'View less' : 'View more'}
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
                                                                        width={32}
                                                                        height={32}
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
                                                            width={isActive ? 32 : 24}
                                                            height={isActive ? 32 : 24}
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
                            <h2 className={styles.journeyTitle}>{journeySection.title}</h2>
                            <p className={styles.journeySubtitle}>
                                {journeySection.subTitle || (typeof journeySection.desc === 'string' ? journeySection.desc.split('<h3')[0].replace(/<[^>]*>?/gm, '') : '') || 'Build, deepen, and master your yoga practice with confidence.'}
                            </p>

                            {/* Three Benefit Cards */}
                            {/* Three Benefit Cards */}
                            {isMobile ? (
                                <div className={styles.journeyMobileSliderWrapper}>
                                    <div
                                        className={styles.journeyMobileSlider}
                                        ref={journeyScrollRef}
                                        onScroll={handleJourneyScroll}
                                    >
                                        <div className={styles.journeyMobileTrack}>
                                            {journeyCardsData.map((card: { icon: string; title: string; description: string }, index: number) => (
                                                <div key={index} className={styles.journeyMobileCard}>
                                                    <div className={styles.journeyMobileCardHeader}>
                                                        <div className={styles.journeyCardIcon}>
                                                            <Image
                                                                src={card.icon}
                                                                alt={card.title}
                                                                width={32}
                                                                height={32}
                                                                className={styles.journeyIcon}
                                                                unoptimized
                                                                draggable={false}
                                                            />
                                                        </div>
                                                        <h3 className={styles.journeyCardTitle}>{card.title}</h3>
                                                    </div>
                                                    <p className={styles.journeyCardDescription}>{card.description}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className={styles.journeyPagination}>
                                        {journeyCardsData.map((_: any, index: number) => (
                                            <button
                                                key={index}
                                                className={`${styles.journeyDot} ${journeyActiveIndex === index ? styles.activeJourneyDot : ''}`}
                                                onClick={() => {
                                                    if (journeyScrollRef.current) {
                                                        const container = journeyScrollRef.current;
                                                        container.scrollTo({
                                                            left: index * container.clientWidth,
                                                            behavior: 'smooth'
                                                        });
                                                    }
                                                }}
                                                aria-label={`Go to slide ${index + 1}`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div className={styles.journeyCards}>
                                    {journeyCardsData.map((card: any, index: number) => (
                                        <div key={index} className={styles.journeyCard}>
                                            <div className={styles.journeyCardIcon}>
                                                <Image
                                                    src={card.icon}
                                                    alt={card.title}
                                                    width={32}
                                                    height={32}
                                                    className={styles.journeyIcon}
                                                    unoptimized
                                                />
                                            </div>
                                            <h3 className={styles.journeyCardTitle}>{card.title}</h3>
                                            <p className={styles.journeyCardDescription}>{card.description}</p>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* From Learning to Lifelong Mastery */}
                            <div className={styles.masterySection}>
                                <h3 className={styles.masteryTitle}>{typeof journeySection.desc === 'string' && journeySection.desc.includes('<h3') ? journeySection.desc.match(/<h3[^>]*>(.*?)<\/h3>/)?.[1] : 'From Learning to Lifelong Mastery'}</h3>
                                <div className={styles.masteryDescription} dangerouslySetInnerHTML={{ __html: (typeof journeySection.desc === 'string' ? (journeySection.desc.split('</h3>')[1] || journeySection.desc) : '') || '' }} />
                            </div>

                            {/* Image Examples */}
                            {isMobile ? (
                                <div className={styles.journeyImagesMobile}>
                                    <div className={styles.journeyImagesRowTop}>
                                        <div className={styles.journeyImageWrapperMobileMain}>
                                            <Image
                                                src={courseData.bannerImages?.[0] || "/course-detail/mobile/learning-1.svg"}
                                                alt="Yoga practice"
                                                width={400}
                                                height={300}
                                                className={styles.journeyImage}
                                                unoptimized
                                            />
                                        </div>
                                    </div>
                                    <div className={styles.journeyImagesRowBottom}>
                                        <div className={styles.journeyImageWrapperMobileSmall}>
                                            <Image
                                                src="/course-detail/mobile/learning-2.svg"
                                                alt="Yoga practice - asanas"
                                                width={400}
                                                height={300}
                                                className={styles.journeyImage}
                                                unoptimized
                                            />
                                        </div>
                                        <div className={styles.journeyImageWrapperMobileSmall}>
                                            <Image
                                                src="/course-detail/mobile/learning-3.svg"
                                                alt="Yoga practice - group meditation"
                                                width={400}
                                                height={300}
                                                className={styles.journeyImage}
                                                unoptimized
                                            />
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className={styles.journeyImages}>
                                    <div className={styles.journeyImageWrapper}>
                                        <Image
                                            src={courseData.bannerImages?.[0] || "/course-detail/learning-1.webp"}
                                            alt="Yoga practice"
                                            width={400}
                                            height={300}
                                            className={styles.journeyImage}
                                            unoptimized
                                        />
                                    </div>
                                    <div className={styles.journeyImageWrapper}>
                                        <Image
                                            src={courseData.bannerImages?.[1] || "/course-detail/learning-2.webp"}
                                            alt="Yoga practice"
                                            width={400}
                                            height={300}
                                            className={styles.journeyImage}
                                            unoptimized
                                        />
                                    </div>
                                    <div className={styles.journeyImageWrapper}>
                                        <Image
                                            src={courseData.bannerImages?.[2] || "/course-detail/learning-3.webp"}
                                            alt="Yoga practice"
                                            width={400}
                                            height={300}
                                            className={styles.journeyImage}
                                            unoptimized
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    </section>
                )}

                {/* Facilities of the Institute Section */}
                <section className={styles.facilitiesSectionOuter}>
                    <div className={styles.facilitiesLogo}>
                        <span className={styles.pratyaharaText}>प्रत्याहार</span>
                    </div>
                    <div className={styles.facilitiesSection}>
                        <div className={styles.facilitiesHeader}>
                            <div className={styles.facilitiesHeaderContent}>
                                <h2 className={styles.facilitiesTitle}>Facilities of the Institute</h2>
                                <p className={styles.facilitiesSubtitle}>
                                    Spaces designed to support learning, practice, and inner growth
                                </p>
                                <Link href="#" className={styles.exploreMoreLink}>
                                    Explore more
                                    <Image
                                        src="/icons/arrow_tilt.svg"
                                        alt=""
                                        width={16}
                                        height={16}
                                        className={styles.arrowIcon}
                                        unoptimized
                                    />
                                </Link>
                            </div>
                        </div>
                        {isMobile ? (
                            <div className={styles.facilitiesMobileSliderWrapper}>
                                <div
                                    className={styles.facilitiesMobileSlider}
                                    ref={facilitiesScrollRef}
                                    onScroll={handleFacilitiesScroll}
                                >
                                    <div className={styles.facilitiesMobileTrack}>
                                        {facilitiesData.map((facility: any, index: number) => (
                                            <div key={index} className={styles.facilitiesMobileCard}>
                                                <div className={styles.facilityImageWrapper}>
                                                    <Image
                                                        src={facility.image}
                                                        alt={facility.title}
                                                        width={300}
                                                        height={200}
                                                        className={styles.facilityImage}
                                                        unoptimized
                                                        draggable={false}
                                                    />
                                                </div>
                                                <div className={styles.facilityCardContent}>
                                                    <h3 className={styles.facilityCardTitle}>{facility.title}</h3>
                                                    <p className={styles.facilityCardDescription}>{facility.description}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className={styles.facilitiesPagination}>
                                    {facilitiesData.map((_: any, index: number) => (
                                        <button
                                            key={index}
                                            className={`${styles.paginationDot} ${facilitiesActiveIndex === index ? styles.activeDot : ''}`}
                                            onClick={() => {
                                                if (facilitiesScrollRef.current) {
                                                    const container = facilitiesScrollRef.current;
                                                    container.scrollTo({
                                                        left: index * container.clientWidth,
                                                        behavior: 'smooth'
                                                    });
                                                }
                                            }}
                                            aria-label={`Go to slide ${index + 1}`}
                                        />
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className={styles.facilitiesCardsWrapper}>
                                <div className={styles.facilitiesCards}>
                                    {facilitiesData.map((facility: any, index: number) => (
                                        <div key={index} className={styles.facilityCard}>
                                            <div className={styles.facilityImageWrapper}>
                                                <Image
                                                    src={facility.image}
                                                    alt={facility.title}
                                                    width={300}
                                                    height={200}
                                                    className={styles.facilityImage}
                                                    unoptimized
                                                />
                                            </div>
                                            <div className={styles.facilityCardContent}>
                                                <h3 className={styles.facilityCardTitle}>{facility.title}</h3>
                                                <p className={styles.facilityCardDescription}>{facility.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </section>

                {/* Meet Our Mentors Section */}
                {mentorsSection && (
                    <section id="mentors" className={styles.mentorsSectionOuter}>
                        <div className={styles.mentorsSection}>
                            <div className={styles.mentorsContainer}>
                                <h2 className={styles.mentorsTitle}>{mentorsSection.title}</h2>
                                <p className={styles.mentorsSubtitle}>
                                    {mentorsSection.subTitle || (typeof mentorsSection.desc === 'string' ? mentorsSection.desc.replace(/<[^>]*>?/gm, '') : '') || 'Learn from experienced teachers dedicated to guiding your yogic journey.'}
                                </p>

                                {/* Main Mentor Profile */}
                                <div className={styles.mainMentorProfile}>
                                    {mentors.length > 0 && selectedMentor < mentors.length && (
                                        <>
                                            <div className={styles.mainMentorImageWrapper}>
                                                <Image
                                                    src={mentors[selectedMentor].image}
                                                    alt={mentors[selectedMentor].name}
                                                    width={552}
                                                    height={346}
                                                    className={styles.mainMentorImage}
                                                    unoptimized
                                                />
                                            </div>
                                            <div className={styles.mainMentorContent}>
                                                <h3 className={styles.mainMentorName}>{mentors[selectedMentor].name}</h3>
                                                <p className={styles.mainMentorTitle}>{mentors[selectedMentor].title}</p>
                                                <p className={styles.mainMentorDescription}>
                                                    {mentors[selectedMentor].description}
                                                </p>

                                                {/* Other Mentors Thumbnails - Moved inside content container */}
                                                {isMobile ? (
                                                    <div className={styles.otherMentorsMobileSliderWrapper}>
                                                        <div
                                                            className={styles.otherMentorsMobileSlider}
                                                            ref={mentorsScrollRef}
                                                            onScroll={handleMentorsScroll}
                                                        >
                                                            <div className={styles.otherMentorsMobileTrack}>
                                                                {mentors.filter((_: any, i: number) => i !== selectedMentor).map((mentor: any, index: number, array: any[]) => {
                                                                    if (index % 2 === 0) {
                                                                        const nextMentor = array[index + 1]
                                                                        return (
                                                                            <div key={index} className={styles.otherMentorsMobileSlide}>
                                                                                <div
                                                                                    className={styles.mentorThumbnailMobile}
                                                                                    onClick={() => setSelectedMentor(mentors.indexOf(mentor))}
                                                                                >
                                                                                    <Image
                                                                                        src={mentor.image}
                                                                                        alt={mentor.name}
                                                                                        width={151}
                                                                                        height={167}
                                                                                        className={styles.mentorThumbnailImage}
                                                                                        unoptimized
                                                                                        draggable={false}
                                                                                    />
                                                                                </div>
                                                                                {nextMentor && (
                                                                                    <div
                                                                                        className={styles.mentorThumbnailMobile}
                                                                                        onClick={() => setSelectedMentor(mentors.indexOf(nextMentor))}
                                                                                    >
                                                                                        <Image
                                                                                            src={nextMentor.image}
                                                                                            alt={nextMentor.name}
                                                                                            width={151}
                                                                                            height={167}
                                                                                            className={styles.mentorThumbnailImage}
                                                                                            unoptimized
                                                                                        />
                                                                                    </div>
                                                                                )}
                                                                            </div>
                                                                        )
                                                                    }
                                                                    return null
                                                                })}
                                                            </div>
                                                        </div>
                                                        <div className={styles.journeyPagination}>
                                                            {Array.from({ length: Math.ceil((mentors.length - 1) / 2) }).map((_: any, index: number) => (
                                                                <button
                                                                    key={index}
                                                                    className={`${styles.paginationDot} ${mentorsActiveIndex === index ? styles.activeDot : ''}`}
                                                                    onClick={() => {
                                                                        if (mentorsScrollRef.current) {
                                                                            const container = mentorsScrollRef.current;
                                                                            container.scrollTo({
                                                                                left: index * container.clientWidth,
                                                                                behavior: 'smooth'
                                                                            });
                                                                        }
                                                                    }}
                                                                    aria-label={`Go to page ${index + 1}`}
                                                                />
                                                            ))}
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div className={styles.otherMentors}>
                                                        {mentors.map((mentor: any, index: number) => {
                                                            if (index === selectedMentor) return null
                                                            return (
                                                                <div
                                                                    key={index}
                                                                    className={styles.mentorThumbnail}
                                                                    onClick={() => setSelectedMentor(index)}
                                                                >
                                                                    <Image
                                                                        src={mentor.image}
                                                                        alt={mentor.name}
                                                                        fill
                                                                        className={styles.mentorThumbnailImage}
                                                                        unoptimized
                                                                    />
                                                                </div>
                                                            )
                                                        })}
                                                    </div>
                                                )}
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* Testimonials From Our Students Section */}
                <section className={styles.testimonialsSectionOuter}>
                    <div className={styles.testimonialsSection}>
                        <div className={styles.testimonialsLogo}>
                            <span className={styles.dhaaranaText}>धारणा</span>
                        </div>
                        <div className={styles.testimonialsContainer}>
                            <h2 className={styles.testimonialsTitle}>Testimonials From Our Students</h2>
                            <p className={styles.testimonialsSubtitle}>
                                Hear directly from students who experienced the transformation
                            </p>

                            {isMobile ? (
                                <div className={styles.testimonialsMobileSliderWrapper}>
                                    <div
                                        className={styles.testimonialsMobileSlider}
                                        ref={testimonialsScrollRef}
                                        onScroll={handleTestimonialsScroll}
                                    >
                                        <div className={styles.testimonialsMobileTrack}>
                                            {testimonialsData.map((testimonial: any, index: number) => (
                                                <div key={index} className={styles.testimonialsMobileCard}>
                                                    <div className={styles.testimonialMobileCardInner} style={{ border: '1px solid #FFBE9D', background: '#FDF6F1' }}>
                                                        <div className={styles.testimonialProfileWrapperMobile}>
                                                            <Image
                                                                src={testimonial.image}
                                                                alt="Student"
                                                                width={80}
                                                                height={80}
                                                                className={styles.testimonialProfileImage}
                                                                unoptimized
                                                                draggable={false}
                                                            />
                                                        </div>
                                                        <h3 className={styles.testimonialNameMobile}>{testimonial.name}</h3>
                                                        <p className={styles.testimonialTextMobile}>
                                                            {testimonial.text.length > TESTIMONIAL_CHAR_LIMIT
                                                                ? expandedTestimonials.has(index)
                                                                    ? <>{testimonial.text}{' '}<button onClick={(e) => { e.stopPropagation(); toggleTestimonial(index) }} className={styles.readMoreLink}>Read Less</button></>
                                                                    : <>{testimonial.text.slice(0, TESTIMONIAL_CHAR_LIMIT)}...{' '}<button onClick={(e) => { e.stopPropagation(); toggleTestimonial(index) }} className={styles.readMoreLink}>Read More</button></>
                                                                : testimonial.text
                                                            }
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className={styles.testimonialsPagination}>
                                        {testimonialsData.map((_: any, index: number) => (
                                            <button
                                                key={index}
                                                className={`${styles.testimonialDot} ${testimonialPage === index ? styles.activeTestimonialDot : ''}`}
                                                onClick={() => {
                                                    if (testimonialsScrollRef.current) {
                                                        const container = testimonialsScrollRef.current;
                                                        container.scrollTo({
                                                            left: index * container.clientWidth,
                                                            behavior: 'smooth'
                                                        });
                                                    }
                                                }}
                                                aria-label={`Go to testimonial ${index + 1}`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div
                                    className={styles.testimonialsCarouselContainer}
                                    onTouchStart={(e) => onTouchStart(e, 'testimonials')}
                                    onTouchMove={onTouchMove}
                                    onTouchEnd={onTouchEnd}
                                    onMouseDown={(e) => onMouseDown(e, 'testimonials')}
                                    onMouseMove={onMouseMove}
                                    onMouseUp={onMouseUp}
                                    onMouseLeave={onMouseLeave}
                                >
                                    <div
                                        className={styles.testimonialsCarousel}
                                        style={{
                                            transform: `translateX(calc(50% - ${testimonialPage * 615 + 292.5}px))`
                                        }}
                                    >
                                        {testimonialsData.map((testimonial: any, index: number) => (
                                            <div
                                                key={index}
                                                className={`${styles.testimonialCardWrapper} ${testimonialPage === index ? styles.activeTestimonialWrapper : ''}`}
                                                onClick={() => setTestimonialPage(index)}
                                                style={{ cursor: 'pointer' }}
                                            >
                                                <div className={styles.testimonialCard}>
                                                    <div className={styles.testimonialProfileWrapper}>
                                                        <Image
                                                            src={testimonial.image}
                                                            alt="Student"
                                                            width={80}
                                                            height={80}
                                                            className={styles.testimonialProfileImage}
                                                            unoptimized
                                                            draggable={false}
                                                        />
                                                    </div>
                                                    <h3 className={styles.testimonialName}>{testimonial.name}</h3>
                                                    <p className={styles.testimonialText}>
                                                        {testimonial.text.length > TESTIMONIAL_CHAR_LIMIT
                                                            ? expandedTestimonials.has(index)
                                                                ? <>{testimonial.text}{' '}<button onClick={(e) => { e.stopPropagation(); toggleTestimonial(index) }} className={styles.readMoreLink}>Read Less</button></>
                                                                : <>{testimonial.text.slice(0, TESTIMONIAL_CHAR_LIMIT)}...{' '}<button onClick={(e) => { e.stopPropagation(); toggleTestimonial(index) }} className={styles.readMoreLink}>Read More</button></>
                                                            : testimonial.text
                                                        }
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className={styles.testimonialsPagination}>
                                        {testimonialsData.map((_: any, index: number) => (
                                            <button
                                                key={index}
                                                className={`${styles.testimonialDot} ${testimonialPage === index ? styles.activeTestimonialDot : ''}`}
                                                onClick={() => setTestimonialPage(index)}
                                                aria-label={`Go to testimonial ${index + 1}`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* Globally Recognised Certification Section */}
                {certificationsSection && (
                    <section id="certification" className={styles.certificationSectionOuter}>
                        <div className={styles.certificationSection}>
                            <div className={styles.certificationContainer}>
                                <h2 className={styles.certificationTitle}>{certificationsSection.title}</h2>
                                <p className={styles.certificationSubtitle}>
                                    {certificationsSection.subTitle || (typeof certificationsSection.desc === 'string' ? certificationsSection.desc.replace(/<[^>]*>?/gm, '') : '') || 'A credential respected by yoga institutions and professionals worldwide.'}
                                </p>

                                <div className={styles.certificationContent}>
                                    {certificates.length > 0 && selectedCertificate < certificates.length && (
                                        <>
                                            {/* Left Side - Certificate Image */}
                                            <div className={styles.certificateImageWrapper}>
                                                <Image
                                                    key={certificates[selectedCertificate].image}
                                                    src={certificates[selectedCertificate].image}
                                                    alt={certificates[selectedCertificate].title}
                                                    width={600}
                                                    height={450}
                                                    className={styles.certificateImage}
                                                    unoptimized
                                                />
                                            </div>

                                            {/* Right Side - Certification Details */}
                                            <div className={styles.certificationDetails}>
                                                <h3 className={styles.certificationDetailsTitle}>
                                                    {certificates[selectedCertificate].title}
                                                </h3>

                                                <div className={styles.certificationBenefits}>
                                                    {certificates[selectedCertificate].benefits?.map((benefit: string, index: number) => (
                                                        <div key={index} className={styles.certificationBenefitItem}>
                                                            <span className={styles.certificationCheckmark}>✔</span>
                                                            <span className={styles.certificationBenefitText}>
                                                                {benefit}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>

                                                {/* Certification Logos - Moved inside details to stay on the right */}
                                                <div className={styles.certificationLogos}>
                                                    {certificates.map((cert: any, index: number) => {
                                                        if (index === selectedCertificate) return null
                                                        return (
                                                            <div
                                                                key={index}
                                                                className={`${styles.certificationLogo} ${selectedCertificate === index ? styles.activeCertificationLogo : ''}`}
                                                                onClick={() => setSelectedCertificate(index)}
                                                                style={{ cursor: 'pointer' }}
                                                            >
                                                                <Image
                                                                    src={cert.logo}
                                                                    alt={cert.agency}
                                                                    width={120}
                                                                    height={80}
                                                                    className={styles.logoImage}
                                                                    unoptimized
                                                                />
                                                            </div>
                                                        )
                                                    })}
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* FAQ Section */}
                {faqSection && (
                    <section id="faq" className={styles.faqSection}>
                        <div className={styles.faqLogo}>
                            <span className={styles.dhaaranaText}>धारणा</span>
                        </div>
                        <div className={styles.faqContainer}>
                            <div className={styles.faqHeader}>
                                <div className={styles.faqHeaderContent}>
                                    <h2 className={styles.faqTitle}>{faqSection.title}</h2>
                                    <p className={styles.faqSubtitle}>
                                        {faqSection.subTitle || (typeof faqSection.desc === 'string' ? faqSection.desc.replace(/<[^>]*>?/gm, '') : '') || 'Find answers to the most common questions about us.'}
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
                            <h2 className={styles.faqTitle}>{refundPolicySection.title}</h2>
                            <div
                                className={styles.faqAnswer}
                                style={{ display: 'block', padding: '20px 0' }}
                                dangerouslySetInnerHTML={{ __html: refundPolicySection.desc || '' }}
                            />
                        </div>
                    </section>
                )}

            </main >
            <Footer />

            {/* Upcoming Dates Modal */}
            {
                showUpcomingDatesModal && (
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
                )
            }
        </div >
    )
}

