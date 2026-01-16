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
    cards?: any[]
    chapters?: any[]
    mentors?: any[]
    certificates?: any[]
    questions?: any[]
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
}

export default function CourseDetailPage() {
    const params = useParams()
    const slug = params?.slug as string
    const [courseData, setCourseData] = useState<CourseData | null>(null)
    const [loading, setLoading] = useState(true)

    const [activeTab, setActiveTab] = useState('Overview')
    const [expandedModule, setExpandedModule] = useState<number | null>(0)
    const [showDailySchedule, setShowDailySchedule] = useState(false)
    const [testimonialPage, setTestimonialPage] = useState(1)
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
    const [showAfternoonSchedule, setShowAfternoonSchedule] = useState(false)
    const [uniqueOfferingsActiveIndex, setUniqueOfferingsActiveIndex] = useState(0)
    const [journeyActiveIndex, setJourneyActiveIndex] = useState(0)
    const [summaryActiveIndex, setSummaryActiveIndex] = useState(0)
    const [facilitiesActiveIndex, setFacilitiesActiveIndex] = useState(0)
    const [mentorsActiveIndex, setMentorsActiveIndex] = useState(0)
    const uniqueOfferingsScrollRef = useRef<HTMLDivElement | null>(null)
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

    const tabs = ['Overview', 'Unique Offerings', 'Curriculum', 'Certification', 'Refund Policy']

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

    const curriculumSection = getSection(3)
    const curriculumModules = curriculumSection?.chapters?.map((chapter: any, index: number) => ({
        id: index,
        title: chapter.title,
        status: chapter.desc.replace(/<[^>]*>?/gm, ''), // Remove HTML tags
        milestone: '', // No direct mapping in API? 
        content: chapter.subChapters?.map((sub: any) => ({
            icon: (sub as any).icon || '/icons/bhavas-of-buddhi.svg',
            title: (sub as any).title,
            description: (sub as any).desc.replace(/<[^>]*>?/gm, '')
        }))
    })) || []

    const mentorsSection = getSection(7)
    const mentors = mentorsSection?.mentors?.map((m: any) => ({
        name: m.name,
        title: m.career,
        image: m.image,
        description: m.desc.replace(/<[^>]*>?/gm, '')
    })) || []

    const certificationsSection = getSection(8)
    const certificates = certificationsSection?.certificates?.map((c: any) => ({
        title: c.name,
        image: c.imageURL,
        benefits: c.points?.map((p: any) => `${p.title} - ${p.desc}`),
        logo: c.imageURL, // Or use a specific logo if available
        agency: '' // Data not directly available?
    })) || []

    const benefitsSection = getSection(5)
    const benefits = benefitsSection?.cards?.map((card: any) => ({
        title: card.title,
        description: card.desc.replace(/<[^>]*>?/gm, ''),
        icon: card.icon || '/icons/bhavas-of-buddhi.svg'
    })) || []

    const journeySection = getSection(6)
    const journeyCardsData = journeySection?.cards?.map((card: any) => ({
        title: card.title,
        description: card.desc.replace(/<[^>]*>?/gm, ''),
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

    const [selectedBenefit, setSelectedBenefit] = useState(0)
    const toggleModule = (id: number) => {
        setExpandedModule(expandedModule === id ? null : id)
    }

    const minSwipeDistance = 50

    const onTouchStart = (e: React.TouchEvent) => {
        setTouchEnd(null)
        setTouchStart(e.targetTouches[0].clientX)
    }

    const onTouchMove = (e: React.TouchEvent) => {
        setTouchEnd(e.targetTouches[0].clientX)
    }

    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return
        const distance = touchStart - touchEnd
        const isLeftSwipe = distance > minSwipeDistance
        const isRightSwipe = distance < -minSwipeDistance

        if (isLeftSwipe && testimonialPage < 2) {
            setTestimonialPage(testimonialPage + 1)
        }
        if (isRightSwipe && testimonialPage > 0) {
            setTestimonialPage(testimonialPage - 1)
        }
        setTouchStart(null)
        setTouchEnd(null)
    }

    const onMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true)
        setDragStart(e.clientX)
    }

    const onMouseMove = (e: React.MouseEvent) => {
        if (!isDragging || dragStart === null) return
        setTouchEnd(e.clientX)
    }

    const onMouseUp = () => {
        if (!isDragging || !dragStart || touchEnd === null) {
            setIsDragging(false)
            return
        }
        const distance = dragStart - touchEnd
        const isLeftSwipe = distance > minSwipeDistance
        const isRightSwipe = distance < -minSwipeDistance

        if (isLeftSwipe && testimonialPage < 2) {
            setTestimonialPage(testimonialPage + 1)
        }
        if (isRightSwipe && testimonialPage > 0) {
            setTestimonialPage(testimonialPage - 1)
        }
        setIsDragging(false)
        setDragStart(null)
        setTouchEnd(null)
    }

    const onMouseLeave = () => {
        setIsDragging(false)
        setDragStart(null)
        setTouchEnd(null)
    }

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
        const container = uniqueOfferingsScrollRef.current
        if (!container) return
        let timeoutId: number | undefined
        const handleScroll = () => {
            if (timeoutId) window.clearTimeout(timeoutId)
            timeoutId = window.setTimeout(() => {
                const cards = uniqueOfferingsCardRefs.current
                if (!cards || cards.length === 0) return
                const containerCenter = container.scrollLeft + container.clientWidth / 2
                let closestIndex = 0
                let smallestDiff = Infinity
                for (let i = 0; i < cards.length; i++) {
                    const card = cards[i]
                    if (!card) continue
                    const cardCenter = card.offsetLeft + card.clientWidth / 2
                    const diff = Math.abs(containerCenter - cardCenter)
                    if (diff < smallestDiff) {
                        smallestDiff = diff
                        closestIndex = i
                    }
                }
                setUniqueOfferingsActiveIndex(closestIndex)
            }, 120)
        }
        container.addEventListener('scroll', handleScroll, { passive: true } as any)
        return () => {
            container.removeEventListener('scroll', handleScroll)
            if (timeoutId) window.clearTimeout(timeoutId)
        }
    }, [])

    const uniqueOfferingsSection = getSection(2)
    const uniqueOfferings = uniqueOfferingsSection?.cards?.map((card: any) => ({
        icon: card.icon || '/icons/one-on-one-guidence.svg',
        title: card.title,
        description: card.desc.replace(/<[^>]*>?/gm, '')
    })) || []

    const faqSection = getSection(9)
    const faqData = faqSection?.questions || []

    if (loading) {
        return <div className={styles.loading}>Loading course details...</div>
    }

    if (!courseData) {
        return <div className={styles.error}>Course not found.</div>
    }

    const programDetails = getSection(1)
    const mainBanner = courseData.bannerImages?.[0] || '/course-detail/hero_section.webp'
    const nextBatchDate = courseData.startDates?.[0] || 'TBA'
    const minFees = courseData.fees?.[0]?.amount || '0'
    const teachingMethod = courseData.fees?.[0]?.mode || 'Offline'
    const mainLanguage = courseData.languages?.[0] || 'English'

    const scheduleSection = getSection(4)
    const scheduleData = scheduleSection?.cards || []
    const morningSchedule = scheduleData.slice(0, 6)
    const afternoonSchedule = scheduleData.slice(6)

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
                                    <div className={styles.summaryBoxMobileSlider}>
                                        <div
                                            className={styles.summaryBoxMobileTrack}
                                            style={{ transform: `translateX(-${summaryActiveIndex * 50}%)` }}
                                        >
                                            {/* Page 1 (Duration & Teaching Method) */}
                                            <div className={styles.summaryBoxMobilePage}>
                                                <div className={styles.summaryItemMobile}>
                                                    <div className={styles.summaryLabelMobile}>Duration</div>
                                                    <div className={styles.summaryValueMobile}>1 Month</div>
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
                                            <div
                                                key={dot}
                                                className={`${styles.summaryPaginationDot} ${summaryActiveIndex === dot ? styles.summaryPaginationDotActive : ''}`}
                                                onClick={() => setSummaryActiveIndex(dot)}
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
                                <div id="overview" className={styles.programDetailsMobile}>
                                    <h2 className={styles.programDetailsTitleMobile}>{programDetails?.title || 'Program Details'}</h2>
                                    <div
                                        className={styles.programDescriptionMobile}
                                        dangerouslySetInnerHTML={{ __html: programDetails?.desc || '' }}
                                    />
                                </div>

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
                                                    <span>Schedule: {courseData.schedule?.days} ({courseData.schedule?.timings})</span>
                                                </div>
                                                <div className={styles.stickyCardItem}>
                                                    <span className={styles.checkmark}>✔</span>
                                                    <span>Prerequisites: None</span>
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
                                                            <span>{fee.mode}: {fee.currency} {fee.amount}/-</span>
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
                                {/* Left Column */}
                                <div className={styles.leftColumn}>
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
                                        <span className={styles.nextBatchSeparator}></span>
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

                                    {/* Enroll Now Button */}
                                    <button className={styles.enrollButton}>
                                        Enroll Now
                                    </button>

                                    {/* Course Overview Box */}
                                    <div className={styles.summaryBox}>
                                        <div className={styles.summaryItem}>
                                            <div className={styles.summaryLabel}>Duration</div>
                                            <div className={styles.summaryValue}>1 Month</div>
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

                                    <div id="overview" className={styles.programDetails}>
                                        <h2 className={styles.programDetailsTitle}>{programDetails?.title || 'Program Details'}</h2>
                                        <div
                                            className={styles.programDescription}
                                            dangerouslySetInnerHTML={{ __html: programDetails?.desc || '' }}
                                        />
                                    </div>
                                </div>

                                {/* Right Column */}
                                <div className={styles.rightColumn}>
                                    {/* Main Image/Video Player */}
                                    <div className={styles.videoPlayer}>
                                        <Image
                                            src={mainBanner}
                                            alt={courseData.title}
                                            fill
                                            className={styles.videoImage}
                                            priority
                                        />
                                    </div>

                                    {/* Sticky Summary Card */}
                                    <div className={styles.stickyCard}>
                                        <div className={styles.stickyCardContent}>
                                            <h2 className={styles.stickyCardTitle}>
                                                200 hrs Yoga TTC Batch 1 - 1 Month TTC Online & On Campus - English
                                            </h2>

                                            <div className={styles.stickyCardSection}>
                                                <h3 className={styles.stickyCardSectionTitle}>Course Details:</h3>
                                                <div className={styles.stickyCardDetails}>
                                                    <div className={styles.stickyCardItem}>
                                                        <span className={styles.checkmark}>✔</span>
                                                        <span>Schedule: Mon - Sat (10:00 am - 6:00 pm)</span>
                                                    </div>
                                                    <div className={styles.stickyCardItem}>
                                                        <span className={styles.checkmark}>✔</span>
                                                        <span>Prerequisites: None</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className={styles.stickyCardSection}>
                                                <h3 className={styles.stickyCardSectionTitle}>Fees Details:</h3>
                                                <div className={styles.feesDetails}>
                                                    <div className={styles.feeItem}>
                                                        <span className={styles.checkmark}>✔</span>
                                                        <span>Online: Rs. 27,500/-</span>
                                                    </div>
                                                    <div className={styles.feeItem}>
                                                        <span className={styles.checkmark}>✔</span>
                                                        <div className={styles.feeItemContent}>
                                                            <span>Non-Residential: Rs. 33,000/-</span>
                                                            <span className={styles.feeItemSubtext}>(Includes lunch and snacks)</span>
                                                        </div>
                                                    </div>
                                                    <div className={styles.feeItem}>
                                                        <span className={styles.checkmark}>✔</span>
                                                        <div className={styles.feeItemContent}>
                                                            <span>Residential: Rs. 60,000/-</span>
                                                            <span className={styles.feeItemSubtext}>(Includes accommodation and 4 meals a day)</span>
                                                        </div>
                                                    </div>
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
                            </>
                        )}
                    </div>
                </section>

                {/* Our Unique Offerings Section */}
                <section id="unique-offerings" className={styles.uniqueOfferingsSection} key="unique-offerings">
                    <div className={styles.uniqueOfferingsContainer}>
                        <h2 className={styles.uniqueOfferingsTitle}>Our Unique Offerings</h2>
                        <p className={styles.uniqueOfferingsSubtitle}>
                            With over 1,00,000 successfully certified students, the 500-Hour Yoga Teacher Training
                        </p>

                        {isMobileUniqueOfferings ? (
                            <div className={styles.uniqueOffersMobileSliderWrapper}>
                                <div ref={uniqueOfferingsScrollRef} className={styles.uniqueOffersCardsSlider}>
                                    <div className={styles.uniqueOffersSliderTrack}>
                                        {uniqueOfferings.map((offer: { icon: string; title: string; description: string }, index: number) => (
                                            <div
                                                key={`uo-${index}`}
                                                className={`${styles.offeringCard} ${styles.uniqueOffersSliderCard}`}
                                                ref={(el) => {
                                                    if (el) uniqueOfferingsCardRefs.current[index] = el as HTMLDivElement
                                                }}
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
                                                const container = uniqueOfferingsScrollRef.current
                                                const card = uniqueOfferingsCardRefs.current[index]
                                                if (container && card) {
                                                    container.scrollTo({ left: card.offsetLeft - 8, behavior: 'smooth' })
                                                }
                                                setUniqueOfferingsActiveIndex(index)
                                            }}
                                            aria-label={`Slide ${index + 1}`}
                                            aria-current={uniqueOfferingsActiveIndex === index ? 'true' : 'false'}
                                        />
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className={styles.uniqueOfferingsGrid}>
                                {/* Card 1 - One-on-One Guidance */}
                                <div className={styles.offeringCard}>
                                    <div className={styles.offeringCardHeader}>
                                        <div className={styles.offeringIconWrapper}>
                                            <Image
                                                src="/icons/one-on-one-guidence.svg"
                                                alt="One-on-One Guidance"
                                                width={40}
                                                height={40}
                                                className={styles.offeringIcon}
                                                unoptimized
                                            />
                                        </div>
                                        <div className={styles.offeringCardTitleWrapper}>
                                            <h3 className={styles.offeringCardTitle}>One-on-One Guidance from the Source</h3>
                                        </div>
                                    </div>
                                    <p className={styles.offeringCardDescription}>
                                        You will have an opportunity to directly interact with our Guru Dr. Hansaji Yogendra. She is always available to attend to your queries and give counsel.
                                    </p>
                                </div>

                                {/* Card 2 - Training Led by Masters */}
                                <div className={styles.offeringCard}>
                                    <div className={styles.offeringCardHeader}>
                                        <div className={styles.offeringIconWrapper}>
                                            <Image
                                                src="/icons/training-led-by-experience.svg"
                                                alt="Training Led by Experienced Masters"
                                                width={40}
                                                height={40}
                                                className={styles.offeringIcon}
                                                unoptimized
                                            />
                                        </div>
                                        <div className={styles.offeringCardTitleWrapper}>
                                            <h3 className={styles.offeringCardTitle}>Training Led by Experienced Masters</h3>
                                        </div>
                                    </div>
                                    <p className={styles.offeringCardDescription}>
                                        Our expert trainers, over 40 in number, have mastered the yogic way of life and are proficient is passing on their learnings in a simple and practical way.
                                    </p>
                                </div>

                                {/* Card 3 - Training Led by Masters */}
                                <div className={styles.offeringCard}>
                                    <div className={styles.offeringCardHeader}>
                                        <div className={styles.offeringIconWrapper}>
                                            <Image
                                                src="/icons/training-led-by-experience.svg"
                                                alt="Training Led by Experienced Masters"
                                                width={40}
                                                height={40}
                                                className={styles.offeringIcon}
                                                unoptimized
                                            />
                                        </div>
                                        <div className={styles.offeringCardTitleWrapper}>
                                            <h3 className={styles.offeringCardTitle}>Training Led by Experienced Masters</h3>
                                        </div>
                                    </div>
                                    <p className={styles.offeringCardDescription}>
                                        Our expert trainers, over 40 in number, have mastered the yogic way of life and are proficient is passing on their learnings in a simple and practical way.
                                    </p>
                                </div>

                                {/* Card 4 - One-on-One Guidance */}
                                <div className={styles.offeringCard}>
                                    <div className={styles.offeringCardHeader}>
                                        <div className={styles.offeringIconWrapper}>
                                            <Image
                                                src="/icons/one-on-one-guidence.svg"
                                                alt="One-on-One Guidance"
                                                width={40}
                                                height={40}
                                                className={styles.offeringIcon}
                                                unoptimized
                                            />
                                        </div>
                                        <div className={styles.offeringCardTitleWrapper}>
                                            <h3 className={styles.offeringCardTitle}>One-on-One Guidance from the Source</h3>
                                        </div>
                                    </div>
                                    <p className={styles.offeringCardDescription}>
                                        You will have an opportunity to directly interact with our Guru Dr. Hansaji Yogendra. She is always available to attend to your queries and give counsel.
                                    </p>
                                </div>

                                {/* Card 5 - Training Led by Masters */}
                                <div className={styles.offeringCard}>
                                    <div className={styles.offeringCardHeader}>
                                        <div className={styles.offeringIconWrapper}>
                                            <Image
                                                src="/icons/training-led-by-experience.svg"
                                                alt="Training Led by Experienced Masters"
                                                width={40}
                                                height={40}
                                                className={styles.offeringIcon}
                                                unoptimized
                                            />
                                        </div>
                                        <div className={styles.offeringCardTitleWrapper}>
                                            <h3 className={styles.offeringCardTitle}>Training Led by Experienced Masters</h3>
                                        </div>
                                    </div>
                                    <p className={styles.offeringCardDescription}>
                                        Our expert trainers, over 40 in number, have mastered the yogic way of life and are proficient is passing on their learnings in a simple and practical way.
                                    </p>
                                </div>

                                {/* Card 6 - Training Led by Masters */}
                                <div className={styles.offeringCard}>
                                    <div className={styles.offeringCardHeader}>
                                        <div className={styles.offeringIconWrapper}>
                                            <Image
                                                src="/icons/training-led-by-experience.svg"
                                                alt="Training Led by Experienced Masters"
                                                width={40}
                                                height={40}
                                                className={styles.offeringIcon}
                                                unoptimized
                                            />
                                        </div>
                                        <div className={styles.offeringCardTitleWrapper}>
                                            <h3 className={styles.offeringCardTitle}>Training Led by Experienced Masters</h3>
                                        </div>
                                    </div>
                                    <p className={styles.offeringCardDescription}>
                                        Our expert trainers, over 40 in number, have mastered the yogic way of life and are proficient is passing on their learnings in a simple and practical way.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </section>

                {/* Course Curriculum Section */}
                <section id="curriculum" className={styles.curriculumSectionOuter} key="curriculum">
                    <div className={styles.curriculumSection}>
                        <div className={styles.curriculumContainer}>
                            <div className={styles.curriculumHeader}>
                                <div className={styles.curriculumLogo}>
                                    <span className={styles.ashtangaText}>अष्टांग</span>
                                </div>
                                <div className={styles.curriculumHeaderContent}>
                                    <h2 className={styles.curriculumTitle}>Course Curriculum</h2>
                                    <div className={styles.curriculumSubtitleWrapper}>
                                        <p className={styles.curriculumSubtitle}>200 hrs Yoga TTC Batch 1</p>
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
                                {curriculumModules.map((module: any) => (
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
                                                <div className={styles.moduleMeta}>
                                                    <Image
                                                        src="/icons/clock.svg"
                                                        alt=""
                                                        width={16}
                                                        height={16}
                                                        className={styles.clockIcon}
                                                        unoptimized
                                                    />
                                                    <span className={styles.moduleStatus}>{module.status}</span>
                                                    <span className={styles.moduleSeparator}>•</span>
                                                    <span className={styles.moduleMilestone}>{module.milestone}</span>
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
                            <div className={styles.viewMoreContainer}>
                                <button
                                    onClick={() => setShowDailySchedule(true)}
                                    className={styles.viewMoreLink}
                                    style={{ display: showDailySchedule ? 'none' : 'inline-block' }}
                                >
                                    View more
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Daily Schedule Section */}
                {showDailySchedule && (
                    <section className={styles.dailyScheduleOuter}>
                        <div className={styles.dailyScheduleSection}>
                            <h2 className={styles.dailyScheduleTitle}>Daily Schedule</h2>
                            <p className={styles.dailyScheduleSubtitle}>
                                Build, deepen, and master your yoga practice with confidence.
                            </p>

                            <div className={styles.scheduleTables}>
                                {/* Morning Schedule */}
                                <div className={styles.scheduleTable}>
                                    <div className={styles.scheduleTableHeader}>
                                        <div className={styles.scheduleHeaderCell}>Timing</div>
                                        <div className={styles.scheduleHeaderCell}>Schedule</div>
                                    </div>
                                    {morningSchedule.map((item: any, index: number) => (
                                        <div
                                            key={index}
                                            className={`${styles.scheduleRow} ${index % 2 === 0 ? styles.scheduleRowWhite : styles.scheduleRowPeach}`}
                                        >
                                            <div className={styles.scheduleCell}>{item.timing}</div>
                                            <div className={styles.scheduleCell}>{item.schedule}</div>
                                        </div>
                                    ))}
                                </div>

                                {/* View More Button (Mobile Only) */}
                                {isMobile && !showAfternoonSchedule && (
                                    <div className={styles.viewMoreContainer} style={{ margin: '24px 0', display: 'flex', justifyContent: 'center' }}>
                                        <button
                                            onClick={() => setShowAfternoonSchedule(true)}
                                            className={styles.viewMoreLink}
                                        >
                                            View more
                                        </button>
                                    </div>
                                )}

                                {/* Afternoon Schedule */}
                                {(!isMobile || showAfternoonSchedule) && (
                                    <div className={styles.scheduleTable}>
                                        <div className={styles.scheduleTableHeader}>
                                            <div className={styles.scheduleHeaderCell}>Timing</div>
                                            <div className={styles.scheduleHeaderCell}>Schedule</div>
                                        </div>
                                        {afternoonSchedule.map((item: any, index: number) => (
                                            <div
                                                key={index}
                                                className={`${styles.scheduleRow} ${index % 2 === 0 ? styles.scheduleRowWhite : styles.scheduleRowPeach}`}
                                            >
                                                <div className={styles.scheduleCell}>{item.timing}</div>
                                                <div className={styles.scheduleCell}>{item.schedule}</div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className={styles.viewLessContainer}>
                                <button
                                    onClick={() => setShowDailySchedule(false)}
                                    className={styles.viewLessLink}
                                >
                                    View less
                                </button>
                            </div>
                        </div>
                    </section>
                )}

                {/* Benefits Beyond the Mat Section */}
                <section className={styles.benefitsSectionOuter}>
                    <div className={styles.benefitsSection}>
                        <div className={styles.benefitsLogo}>
                            <span className={styles.ashtangaText}>अष्टांग</span>
                        </div>

                        <h2 className={styles.benefitsTitle}>Benefits Beyond the Mat</h2>
                        <p className={styles.benefitsSubtitle}>
                            Build, deepen, and master your yoga practice with confidence.
                        </p>

                        {isMobile ? (
                            <div className={styles.benefitsMobileLayout}>
                                <div className={styles.highlightedBenefitUnit}>
                                    <div className={styles.benefitsImageWrapperMobile}>
                                        <Image
                                            src="/course-detail/mobile/benefits_beyond.svg"
                                            alt="Meditation"
                                            width={600}
                                            height={800}
                                            className={styles.benefitsImage}
                                            unoptimized
                                        />
                                    </div>

                                    <div className={styles.benefitCardHighlighted}>
                                        <div className={styles.benefitIconWrapper}>
                                            <Image
                                                src={benefits[selectedBenefit].icon}
                                                alt={benefits[selectedBenefit].title}
                                                width={32}
                                                height={32}
                                                className={styles.benefitIcon}
                                                unoptimized
                                            />
                                        </div>
                                        <div className={styles.benefitContentWrapper}>
                                            <h3 className={styles.benefitCardTitle}>{benefits[selectedBenefit].title}</h3>
                                            <p className={styles.benefitCardDescription}>
                                                {benefits[selectedBenefit].description}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className={styles.benefitsMobileList}>
                                    {benefits.map((benefit: any, index: number) => {
                                        const isActive = index === selectedBenefit
                                        if (isActive) return null

                                        return (
                                            <div
                                                key={index}
                                                className={styles.benefitItem}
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
                                                <span className={styles.benefitText}>{benefit.title}</span>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        ) : (
                            <div className={styles.benefitsContent}>
                                <div className={styles.benefitsImageWrapper}>
                                    <Image
                                        src="/course-detail/benefits_beyond.webp"
                                        alt="Meditation"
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


                {/* Your Journey Beyond Certification Section */}
                <section className={styles.journeySectionOuter}>
                    <div className={styles.journeySection}>
                        <h2 className={styles.journeyTitle}>Your Journey Beyond Certification</h2>
                        <p className={styles.journeySubtitle}>
                            Build, deepen, and master your yoga practice with confidence.
                        </p>

                        {/* Three Benefit Cards */}
                        {/* Three Benefit Cards */}
                        {isMobile ? (
                            <div className={styles.journeyMobileSliderWrapper}>
                                <div className={styles.journeyMobileSlider}>
                                    <div
                                        className={styles.journeyMobileTrack}
                                        style={{ transform: `translateX(-${journeyActiveIndex * 100}%)` }}
                                    >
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
                                            onClick={() => setJourneyActiveIndex(index)}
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
                            <h3 className={styles.masteryTitle}>From Learning to Lifelong Mastery</h3>
                            <p className={styles.masteryDescription}>
                                Completing the 200-Hour Basic Yoga Teacher Training is just the beginning. With a strong foundation in asana, pranayama, kriyas, and yogic philosophy, you gain the clarity and confidence to deepen your personal practice and begin teaching with authenticity. Yoga is a journey of continuous learning. This training gives you the grounding to walk that path with purpose, discipline, and depth.
                            </p>
                        </div>

                        {/* Image Examples */}
                        {isMobile ? (
                            <div className={styles.journeyImagesMobile}>
                                <div className={styles.journeyImagesRowTop}>
                                    <div className={styles.journeyImageWrapperMobileMain}>
                                        <Image
                                            src="/course-detail/mobile/learning-1.svg"
                                            alt="Yoga practice - meditation"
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
                                        src="/course-detail/learning-1.webp"
                                        alt="Yoga practice - meditation"
                                        width={400}
                                        height={300}
                                        className={styles.journeyImage}
                                        unoptimized
                                    />
                                </div>
                                <div className={styles.journeyImageWrapper}>
                                    <Image
                                        src="/course-detail/learning-2.webp"
                                        alt="Yoga practice - asanas"
                                        width={400}
                                        height={300}
                                        className={styles.journeyImage}
                                        unoptimized
                                    />
                                </div>
                                <div className={styles.journeyImageWrapper}>
                                    <Image
                                        src="/course-detail/learning-3.webp"
                                        alt="Yoga practice - group meditation"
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
                                <div className={styles.facilitiesMobileSlider}>
                                    <div
                                        className={styles.facilitiesMobileTrack}
                                        style={{ transform: `translateX(-${facilitiesActiveIndex * 100}%)` }}
                                    >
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
                                            onClick={() => setFacilitiesActiveIndex(index)}
                                            aria-label={`Go to slide ${index + 1}`}
                                        />
                                    ))}
                                </div>
                            </div>
                        ) : (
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
                        )}

                        {/* Pagination Dots */}

                    </div>
                </section>

                {/* Meet Our Mentors Section */}
                <section className={styles.mentorsSectionOuter}>
                    <div className={styles.mentorsSection}>
                        <div className={styles.mentorsContainer}>
                            <h2 className={styles.mentorsTitle}>Meet Our Mentors</h2>
                            <p className={styles.mentorsSubtitle}>
                                Learn from experienced teachers dedicated to guiding your yogic journey.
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
                                                    <div className={styles.otherMentorsMobileSlider}>
                                                        <div
                                                            className={styles.otherMentorsMobileTrack}
                                                            style={{ transform: `translateX(-${mentorsActiveIndex * 100}%)` }}
                                                        >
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
                                                                onClick={() => setMentorsActiveIndex(index)}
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
                                                                    width={151}
                                                                    height={167}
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

                {/* Testimonials From Our Students Section */}
                <section className={styles.testimonialsSectionOuter}>
                    <div className={styles.testimonialsSection}>
                        <div className={styles.testimonialsContainer}>
                            <h2 className={styles.testimonialsTitle}>Testimonials From Our Students</h2>
                            <p className={styles.testimonialsSubtitle}>
                                Hear directly from students who experienced the transformation
                            </p>

                            {isMobile ? (
                                <div className={styles.testimonialsMobileSliderWrapper}>
                                    <div className={styles.testimonialsMobileSlider}>
                                        <div
                                            className={styles.testimonialsMobileTrack}
                                            style={{ transform: `translateX(-${testimonialPage * 100}%)` }}
                                        >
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
                                                            />
                                                        </div>
                                                        <h3 className={styles.testimonialNameMobile}>{testimonial.name}</h3>
                                                        <p className={styles.testimonialTextMobile}>
                                                            {testimonial.text} <Link href="#" className={styles.readMoreLink}>Read More</Link>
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
                                                onClick={() => setTestimonialPage(index)}
                                                aria-label={`Go to testimonial ${index + 1}`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div
                                    className={styles.testimonialsCarouselContainer}
                                    onTouchStart={onTouchStart}
                                    onTouchMove={onTouchMove}
                                    onTouchEnd={onTouchEnd}
                                    onMouseDown={onMouseDown}
                                    onMouseMove={onMouseMove}
                                    onMouseUp={onMouseUp}
                                    onMouseLeave={onMouseLeave}
                                    onWheel={onWheel}
                                >
                                    <div
                                        className={styles.testimonialsCarousel}
                                        style={{
                                            transform: `translateX(calc(50% - ${typeof window !== 'undefined' && window.innerWidth <= 1024
                                                ? testimonialPage * 440 + 210
                                                : testimonialPage * 615 + 292.5}px))`
                                        }}
                                    >
                                        {testimonialsData.map((testimonial: any, index: number) => (
                                            <div
                                                key={index}
                                                className={`${styles.testimonialCardWrapper} ${testimonialPage === index ? styles.activeTestimonialWrapper : ''}`}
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
                                                        />
                                                    </div>
                                                    <h3 className={styles.testimonialName}>{testimonial.name}</h3>
                                                    <p className={styles.testimonialText}>
                                                        {testimonial.text} <Link href="#" className={styles.readMoreLink}>Read More</Link>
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

                            {/* Pagination Dots */}

                        </div>
                    </div>
                </section>

                {/* Globally Recognised Certification Section */}
                <section id="certification" className={styles.certificationSectionOuter}>
                    <div className={styles.certificationSection}>
                        <div className={styles.certificationContainer}>
                            <h2 className={styles.certificationTitle}>Globally Recognised Certification</h2>
                            <p className={styles.certificationSubtitle}>
                                A credential respected by yoga institutions and professionals worldwide.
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
                                                {certificates[selectedCertificate].benefits.map((benefit: string, index: number) => (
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
                                                {isMobile
                                                    ? certificates.slice(1).map((cert: any, index: number) => (
                                                        <div
                                                            key={index}
                                                            className={`${styles.certificationLogo} ${selectedCertificate === index + 1 ? styles.activeCertificationLogo : ''}`}
                                                            onClick={() => setSelectedCertificate(index + 1)}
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
                                                    ))
                                                    : certificates.map((cert: any, index: number) => {
                                                        if (index === selectedCertificate) return null
                                                        return (
                                                            <div
                                                                key={index}
                                                                className={styles.certificationLogo}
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

                {/* FAQ Section */}
                <section className={styles.faqSection}>
                    <div className={styles.faqLogo}>
                        <span className={styles.dhaaranaText}>धारणा</span>
                    </div>
                    <div className={styles.faqContainer}>
                        <div className={styles.faqHeader}>
                            <div className={styles.faqHeaderContent}>
                                <h2 className={styles.faqTitle}>FAQ (Frequently asked question)</h2>
                                <p className={styles.faqSubtitle}>
                                    Find answers to the most common questions about us.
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

                {/* Refund Policy Section */}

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

