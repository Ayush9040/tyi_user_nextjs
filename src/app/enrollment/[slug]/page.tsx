'use client'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import styles from './styles.module.scss'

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
    fees: {
        mode: string
        amount: number
        currency?: string
        label?: string
    }[]
    sections: any[]
    bannerImages: string[]
    courseCardImages: string[]
    languages: string[]
    preRequisite?: string
    duration?: string
}

interface StudentForm {
    name: string
    email: string
    countryCode: string
    mobile: string
    address: string
    gender: string
    pincode: string
}

export default function EnrollmentPage() {
    const params = useParams()
    const router = useRouter()
    const slug = params?.slug as string

    const [courseData, setCourseData] = useState<CourseData | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const [selectedFormat, setSelectedFormat] = useState(0)
    const [selectedDate, setSelectedDate] = useState(0)
    const [agreedToTerms, setAgreedToTerms] = useState(false)

    const [form, setForm] = useState<StudentForm>({
        name: '',
        email: '',
        countryCode: '+91',
        mobile: '',
        address: '',
        gender: '',
        pincode: '',
    })

    const [formErrors, setFormErrors] = useState<Partial<Record<keyof StudentForm, string>>>({})

    // Fetch course data from API
    useEffect(() => {
        const fetchCourse = async () => {
            try {
                setLoading(true)
                setError(null)
                const response = await fetch(
                    `https://tyi-test.theyogainstitute.org/cms-redis-api/v1/newCourse/course/getBySlug/${slug}`
                )
                const json = await response.json()
                if (json.success) {
                    setCourseData(json.data)
                } else {
                    setError('Course not found')
                }
            } catch (err) {
                console.error('Error fetching course:', err)
                setError('Failed to load course details')
            } finally {
                setLoading(false)
            }
        }
        if (slug) fetchCourse()
    }, [slug])

    const handleInputChange = (field: keyof StudentForm, value: string) => {
        setForm(prev => ({ ...prev, [field]: value }))
        // Clear error on change
        if (formErrors[field]) {
            setFormErrors(prev => ({ ...prev, [field]: undefined }))
        }
    }

    const validateEmail = (email: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    }

    const validateForm = (): boolean => {
        const errors: Partial<Record<keyof StudentForm, string>> = {}
        if (!form.name.trim()) errors.name = 'Name is required'
        if (!form.email.trim()) errors.email = 'Email is required'
        else if (!validateEmail(form.email)) errors.email = 'Invalid email address'
        if (!form.mobile.trim()) errors.mobile = 'Mobile number is required'
        else if (form.mobile.length < 10) errors.mobile = 'Invalid mobile number'
        if (!form.address.trim()) errors.address = 'Address is required'
        if (!form.gender) errors.gender = 'Gender is required'
        if (!form.pincode.trim()) errors.pincode = 'Pincode is required'

        setFormErrors(errors)
        return Object.keys(errors).length === 0
    }

    const handleSubmit = () => {
        if (!validateForm()) return
        if (!agreedToTerms) return
        // Enrollment submission logic would go here
        console.log('Enrollment submitted:', {
            course: courseData?.title,
            format: courseData?.fees?.[selectedFormat],
            date: courseData?.startDates?.[selectedDate],
            student: form,
        })
    }

    const formatScheduleDays = (days: string) => {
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

    const selectedFee = courseData?.fees?.[selectedFormat]
    const displayPrice = selectedFee ? `INR ${selectedFee.amount?.toLocaleString('en-IN')}` : ''

    if (loading) {
        return (
            <div className={styles.loadingContainer}>
                <div className={styles.spinner}></div>
                <p>Loading enrollment details...</p>
            </div>
        )
    }

    if (error || !courseData) {
        return (
            <div className={styles.errorContainer}>
                <p>{error || 'Course not found'}</p>
                <Link href="/courses" className={styles.backLink}>← Back to Courses</Link>
            </div>
        )
    }

    return (
        <div className={styles.enrollmentPage}>
            {/* Header Bar */}
            <header className={styles.header}>
                <Link href="/" className={styles.logo}>
                    <Image
                        src="/assets/header/logo.svg"
                        alt="The Yoga Institute"
                        width={160}
                        height={40}
                        priority
                    />
                </Link>
                <button
                    className={styles.closeBtn}
                    onClick={() => router.back()}
                    aria-label="Close enrollment"
                >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M13 1L1 13M1 1L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>Close</span>
                </button>
            </header>

            {/* Main Content */}
            <main className={styles.mainContent}>
                <div className={styles.contentGrid}>
                    {/* ===== LEFT COLUMN ===== */}
                    <div className={styles.leftColumn}>
                        {/* Course Image */}
                        <div className={styles.courseImageWrapper}>
                            <Image
                                src={courseData.bannerImages?.[0] || '/course-detail/hero_section.webp'}
                                alt={courseData.title}
                                width={500}
                                height={300}
                                className={styles.courseImage}
                                priority
                            />
                        </div>

                        {/* Student Details Card */}
                        <div className={styles.studentCard}>
                            <h3 className={styles.studentCardTitle}>Student details</h3>

                            {/* Name */}
                            <div className={styles.formGroup}>
                                <label className={styles.formLabel}>Name</label>
                                <input
                                    type="text"
                                    className={`${styles.formInput} ${formErrors.name ? styles.inputError : ''}`}
                                    placeholder="Enter your full name"
                                    value={form.name}
                                    onChange={e => handleInputChange('name', e.target.value)}
                                />
                                {formErrors.name && <span className={styles.errorText}>{formErrors.name}</span>}
                            </div>

                            {/* Email */}
                            <div className={styles.formGroup}>
                                <label className={styles.formLabel}>Email Address</label>
                                <input
                                    type="email"
                                    className={`${styles.formInput} ${formErrors.email ? styles.inputError : ''}`}
                                    placeholder="arjun@example.com"
                                    value={form.email}
                                    onChange={e => handleInputChange('email', e.target.value)}
                                />
                                {formErrors.email && <span className={styles.errorText}>{formErrors.email}</span>}
                            </div>

                            {/* Mobile */}
                            <div className={styles.formGroup}>
                                <label className={styles.formLabel}>Mobile Number</label>
                                <div className={styles.phoneInputRow}>
                                    <select
                                        className={styles.countryCodeSelect}
                                        value={form.countryCode}
                                        onChange={e => handleInputChange('countryCode', e.target.value)}
                                    >
                                        <option value="+91">+91</option>
                                        <option value="+1">+1</option>
                                        <option value="+44">+44</option>
                                        <option value="+61">+61</option>
                                        <option value="+971">+971</option>
                                    </select>
                                    <input
                                        type="tel"
                                        className={`${styles.formInput} ${styles.phoneInput} ${formErrors.mobile ? styles.inputError : ''}`}
                                        placeholder="7654567890"
                                        value={form.mobile}
                                        onChange={e => handleInputChange('mobile', e.target.value.replace(/\D/g, ''))}
                                        maxLength={10}
                                    />
                                </div>
                                {formErrors.mobile && <span className={styles.errorText}>{formErrors.mobile}</span>}
                            </div>

                            {/* Address */}
                            <div className={styles.formGroup}>
                                <label className={styles.formLabel}>Address</label>
                                <input
                                    type="text"
                                    className={`${styles.formInput} ${formErrors.address ? styles.inputError : ''}`}
                                    placeholder="25/54, Highway Delhi, New Delhi"
                                    value={form.address}
                                    onChange={e => handleInputChange('address', e.target.value)}
                                />
                                {formErrors.address && <span className={styles.errorText}>{formErrors.address}</span>}
                            </div>

                            {/* Gender & Pincode Row */}
                            <div className={styles.formRow}>
                                <div className={styles.formGroup}>
                                    <label className={styles.formLabel}>Gender</label>
                                    <select
                                        className={`${styles.formInput} ${styles.selectInput} ${formErrors.gender ? styles.inputError : ''}`}
                                        value={form.gender}
                                        onChange={e => handleInputChange('gender', e.target.value)}
                                    >
                                        <option value="">Select</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                    {formErrors.gender && <span className={styles.errorText}>{formErrors.gender}</span>}
                                </div>
                                <div className={styles.formGroup}>
                                    <label className={styles.formLabel}>Pincode</label>
                                    <input
                                        type="text"
                                        className={`${styles.formInput} ${formErrors.pincode ? styles.inputError : ''}`}
                                        placeholder="243546"
                                        value={form.pincode}
                                        onChange={e => handleInputChange('pincode', e.target.value.replace(/\D/g, ''))}
                                        maxLength={6}
                                    />
                                    {formErrors.pincode && <span className={styles.errorText}>{formErrors.pincode}</span>}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ===== RIGHT COLUMN ===== */}
                    <div className={styles.rightColumn}>
                        {/* Course Details Header */}
                        <div className={styles.courseDetailsSection}>
                            <p className={styles.courseDetailsLabel}>Your Selected Yoga Course Details</p>
                            <h2 className={styles.courseTitle}>{courseData.title}</h2>
                            <p className={styles.courseDesc}>
                                {courseData.desc?.replace(/<[^>]*>?/gm, '').slice(0, 200)}
                                {courseData.desc && courseData.desc.length > 200 ? '...' : ''}
                            </p>
                        </div>

                        {/* Course Metadata Bar */}
                        <div className={styles.metadataBar}>
                            <div className={styles.metaItem}>
                                <span className={styles.metaLabel}>Duration</span>
                                <span className={styles.metaValue}>{courseData.duration || '1 Month'}</span>
                            </div>
                            <div className={styles.metaDivider}></div>
                            <div className={styles.metaItem}>
                                <span className={styles.metaLabel}>Schedule</span>
                                <span className={styles.metaValue}>
                                    {formatScheduleDays(courseData.schedule?.days) || 'Mon-Sat'}
                                </span>
                            </div>
                            <div className={styles.metaDivider}></div>
                            <div className={styles.metaItem}>
                                <span className={styles.metaLabel}>Language</span>
                                <span className={styles.metaValue}>{courseData.languages?.[0] || 'English'}</span>
                            </div>
                        </div>

                        {/* Course Format Selection */}
                        <div className={styles.formatSection}>
                            <h3 className={styles.sectionTitle}>Select Course Format</h3>
                            <div className={styles.formatOptions}>
                                {courseData.fees?.map((fee, index) => (
                                    <button
                                        key={index}
                                        className={`${styles.formatCard} ${selectedFormat === index ? styles.formatCardActive : ''}`}
                                        onClick={() => setSelectedFormat(index)}
                                    >
                                        <span className={styles.formatName}>
                                            {fee.mode || fee.label || `Option ${index + 1}`}
                                        </span>
                                        <span className={styles.formatPrice}>
                                            - INR {fee.amount?.toLocaleString('en-IN')}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Date Selection */}
                        {courseData.startDates && courseData.startDates.length > 0 && (
                            <div className={styles.dateSection}>
                                <h3 className={styles.sectionTitle}>Select Course Date</h3>
                                <div className={styles.dateGrid}>
                                    {courseData.startDates.slice(0, 6).map((date, index) => (
                                        <button
                                            key={index}
                                            className={`${styles.dateCard} ${selectedDate === index ? styles.dateCardActive : ''}`}
                                            onClick={() => setSelectedDate(index)}
                                        >
                                            {date}
                                        </button>
                                    ))}
                                </div>
                                {courseData.startDates.length > 6 && (
                                    <button className={styles.seeAllDates}>
                                        See all upcoming dates
                                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M4.5 2.5L8 6L4.5 9.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* Sticky Footer */}
            <footer className={styles.footer}>
                <div className={styles.footerContent}>
                    <label className={styles.termsCheckbox}>
                        <input
                            type="checkbox"
                            checked={agreedToTerms}
                            onChange={e => setAgreedToTerms(e.target.checked)}
                        />
                        <span>I agree and accept the <Link href="/terms" className={styles.termsLink}>Terms and Conditions</Link></span>
                    </label>
                    <button
                        className={`${styles.payButton} ${(!agreedToTerms) ? styles.payButtonDisabled : ''}`}
                        onClick={handleSubmit}
                        disabled={!agreedToTerms}
                    >
                        Pay &amp; Confirm Enrollment - {displayPrice}
                    </button>
                </div>
            </footer>
        </div>
    )
}
