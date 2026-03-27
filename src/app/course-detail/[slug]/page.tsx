'use client'

import React, { useState, useEffect, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import styles from './styles.module.scss'

interface CourseSection {
    type: number
    title: string
    subTitle?: string
    desc: string
    cards?: any[]
    chapters?: any[]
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
    languages: string[]
    preRequisite?: string
    duration?: string
}

enum CourseSectionType {
    OVERVIEW = 1,
    UNIQUE_OFFERINGS = 2,
    COURSE_CURRICULUM = 3,
    SCHEDULE = 4,
    BENEFITS = 5,
    CERTIFICATE = 8,
    REFUND_POLICY = 10
}

export default function CourseDetailPage() {
    const params = useParams()
    const slug = params?.slug as string
    const [courseData, setCourseData] = useState<CourseData | null>(null)
    const [loading, setLoading] = useState(true)
    const [activeTab, setActiveTab] = useState('Overview')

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

    const tabs = useMemo(() => {
        if (!courseData?.sections) return ['Overview']
        const availableTabs = ['Overview']
        const sectionTitles = {
            [CourseSectionType.UNIQUE_OFFERINGS]: 'Unique Offerings',
            [CourseSectionType.COURSE_CURRICULUM]: 'Curriculum',
            [CourseSectionType.CERTIFICATE]: 'Certification',
            [CourseSectionType.REFUND_POLICY]: 'Refund Policy'
        }
        
        courseData.sections.forEach(section => {
            const title = sectionTitles[section.type as keyof typeof sectionTitles]
            if (title && !availableTabs.includes(title)) {
                availableTabs.push(title)
            }
        })
        return availableTabs
    }, [courseData])

    if (loading) return <div className={styles.loading}>Loading course details...</div>
    if (!courseData) return <div className={styles.error}>Course not found.</div>

    const nextBatchDate = courseData.startDates?.[0] || 'TBA'
    const mainBanner = courseData.bannerImages?.[0] || '/course-detail/hero_section.webp'
    const minFees = courseData.fees?.[0]?.amount || '0'
    const teachingMethod = courseData.fees?.[0]?.mode || 'Offline'
    const mainLanguage = courseData.languages?.[0] || 'English'
    const courseDuration = courseData.duration || '1 Month'

    return (
        <div className={styles.pageContainer}>
            <Header />
            <main className={styles.main}>
                <section className={styles.heroSection}>
                    <div className={styles.contentWrapper}>
                        {/* Hero Top Row */}
                        <div className={styles.heroContentRow}>
                            <div className={styles.heroTopLeft}>
                                <nav className={styles.breadcrumbs}>
                                    <Link href="/courses">Courses</Link>
                                    <span className={styles.breadcrumbSeparator}>/</span>
                                    <Link href="/courses/yoga">Yoga Courses</Link>
                                    <span className={styles.breadcrumbSeparator}>/</span>
                                    <span className={styles.active}>Course Details</span>
                                </nav>

                                <div className={styles.courseTitleSection}>
                                    <h1 className={styles.courseTitle}>{courseData.title}</h1>
                                    <p className={styles.shortDescription}>{courseData.desc}</p>
                                </div>

                                <div className={styles.nextBatch}>
                                    <span>Next Batch: {nextBatchDate}</span>
                                    <button className={styles.viewAllLink}>
                                        View all
                                        <Image src="/icons/arrow_tilt.svg" alt="" width={16} height={16} unoptimized />
                                    </button>
                                </div>

                                <button className={styles.enrollButton}>Enroll Now</button>
                            </div>

                            <div className={styles.heroTopRight}>
                                <Image src={mainBanner} alt={courseData.title} fill className={styles.videoImage} priority />
                                <div className={styles.playButtonIcon}>
                                    <svg width="73" height="73" viewBox="0 0 73 73" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <circle cx="36.5" cy="36.5" r="36.5" fill="white" />
                                        <path d="M48 36.5L31 46.5V26.5L48 36.5Z" fill="#FF6636" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {/* Hero Bottom Row */}
                        <div className={styles.heroBottomRow}>
                            <div className={styles.heroBottomLeft}>
                                <div className={styles.summaryBox}>
                                    <div className={styles.summaryItem}>
                                        <span className={styles.summaryLabel}>Duration</span>
                                        <span className={styles.summaryValue}>{courseDuration}</span>
                                    </div>
                                    <div className={styles.summaryItem}>
                                        <span className={styles.summaryLabel}>Teaching Method</span>
                                        <span className={styles.summaryValue}>{teachingMethod}</span>
                                    </div>
                                    <div className={styles.summaryItem}>
                                        <span className={styles.summaryLabel}>Language</span>
                                        <span className={styles.summaryValue}>{mainLanguage}</span>
                                    </div>
                                    <div className={styles.summaryItem}>
                                        <span className={styles.summaryLabel}>Starts from</span>
                                        <span className={styles.summaryValue}>₹{minFees}</span>
                                    </div>
                                </div>

                                <div className={styles.tabsContainer}>
                                    {tabs.map(tab => (
                                        <button
                                            key={tab}
                                            className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ''}`}
                                            onClick={() => setActiveTab(tab)}
                                        >
                                            {tab}
                                        </button>
                                    ))}
                                </div>

                                <div className={styles.programDetailsContainer}>
                                    <h2 className={styles.programDetailsTitle}>Program Details</h2>
                                    <div className={styles.programDetailsGrid}>
                                        <div className={`${styles.detailCard} ${styles.highlight}`}>
                                            <div className={styles.cardHeader}>
                                                <div className={styles.iconCircle}>
                                                   <Image src="/icons/instructors.svg" alt="" width={18} height={18} unoptimized />
                                                </div>
                                                <h3 className={styles.cardTitle}>Experienced Instructors</h3>
                                            </div>
                                            <p className={styles.cardText}>
                                                Every class is guided by certified teachers, helping you master alignment, and flow confidently.
                                            </p>
                                        </div>
                                        <div className={styles.detailCard}>
                                            <div className={styles.cardHeader}>
                                                <div className={styles.iconCircle}>
                                                   <Image src="/icons/flexible.svg" alt="" width={18} height={18} unoptimized />
                                                </div>
                                                <h3 className={styles.cardTitle}>Flexible learning Optionsz</h3>
                                            </div>
                                            <p className={styles.cardText}>
                                                Every class is guided by certified teachers, helping you master alignment, and flow confidently.
                                            </p>
                                        </div>
                                        <div className={styles.detailCard}>
                                            <div className={styles.cardHeader}>
                                                <div className={styles.iconCircle}>
                                                   <Image src="/icons/certified.svg" alt="" width={18} height={18} unoptimized />
                                                </div>
                                                <h3 className={styles.cardTitle}>Recognized Certification</h3>
                                            </div>
                                            <p className={styles.cardText}>
                                                Every class is guided by certified teachers, helping you master alignment, and flow confidently.
                                            </p>
                                        </div>
                                        <div className={styles.detailCard}>
                                            <div className={styles.cardHeader}>
                                                <div className={styles.iconCircle}>
                                                   <Image src="/icons/stay.svg" alt="" width={18} height={18} unoptimized />
                                                </div>
                                                <h3 className={styles.cardTitle}>Comfortable Stay</h3>
                                            </div>
                                            <p className={styles.cardText}>
                                                Every class is guided by certified teachers, helping you master alignment, and flow confidently.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.heroBottomRight}>
                                <div className={styles.stickyCard}>
                                    <div className={styles.stickySection}>
                                        <h2 className={styles.stickyTitle}>{courseData.title}</h2>
                                        
                                        <div className={styles.courseDetailsWrapper}>
                                            <h3 className={styles.detailsLabel}>Course Details:</h3>
                                            <div className={styles.detailsList}>
                                                <div className={styles.detailItem}>
                                                    <span className={styles.checkmark}>✔️</span>
                                                    <span>Schedule: Mon - Sat (10:00 am - 6:00 pm)</span>
                                                </div>
                                                <div className={styles.detailItem}>
                                                    <span className={styles.checkmark}>✔️</span>
                                                    <span>Prerequisites: {courseData.preRequisite || 'None'}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className={styles.feeSection}>
                                            <h3 className={styles.detailsLabel}>Fees Details:</h3>
                                            <div className={styles.feeDropdown}>
                                                <span>Online: Rs. 27,500/-</span>
                                                <Image src="/icons/dropdown_arrow.svg" alt="" width={18} height={18} unoptimized />
                                            </div>
                                            <div className={styles.detailsList}>
                                                <div className={styles.detailItem}>
                                                    <span className={styles.checkmark}>✔️</span>
                                                    <div>
                                                        <span>Non-Residential: Rs. 33,000/-</span>
                                                        <br />
                                                        <small>(Includes lunch and snacks)</small>
                                                    </div>
                                                </div>
                                                <div className={styles.detailItem}>
                                                    <span className={styles.checkmark}>✔️</span>
                                                    <div>
                                                        <span>Residential: Rs. 60,000/-</span>
                                                        <br />
                                                        <small>(Includes accommodation and 4 meals a day)</small>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <button className={styles.enrolNowBtn}>
                                        Enrol Now
                                        <Image src="/icons/arrow-right-white.svg" alt="" width={20} height={20} unoptimized />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    )
}
