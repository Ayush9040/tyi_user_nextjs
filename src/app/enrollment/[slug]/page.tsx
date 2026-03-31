'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { useAppSelector } from '@/Redux/hooks'
import styles from './styles.module.scss'

// Extend Window interface for Razorpay
declare global {
  interface Window {
    Razorpay: any;
  }
}

const NextImage = Image as any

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

    // Redux Auth State
    const { isLoggedIn, isLoading: isAuthLoading, user, isInitialized } = useAppSelector((state: any) => state.auth)

    const [courseData, setCourseData] = useState<CourseData | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const [selectedFormat, setSelectedFormat] = useState(0)
    const [selectedDate, setSelectedDate] = useState(0)
    const [agreedToTerms, setAgreedToTerms] = useState(false)
    const [showEditModal, setShowEditModal] = useState(false)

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

    // Auth Guard: Redirect if not logged in
    useEffect(() => {
        if (isInitialized && !isAuthLoading && !isLoggedIn) {
            router.push(`/sign-in?redirect=${encodeURIComponent(`/enrollment/${slug}`)}`)
        }
    }, [isLoggedIn, isAuthLoading, isInitialized, router, slug])

    // Hydrate student details from Redux user state
    useEffect(() => {
        const hydrate = (userData: any) => {
            if (!userData || Object.keys(userData).length === 0) return false

            const normalizeGender = (g: string) => {
                if (!g) return ''
                const lower = g.toLowerCase()
                return lower.charAt(0).toUpperCase() + lower.slice(1)
            }

            setForm({
                name: `${userData.firstName || ''} ${userData.lastName || ''}`.trim(),
                email: userData.email || '',
                countryCode: userData.dialCode ? `+${userData.dialCode}` : '+91',
                mobile: userData.phoneNumber || '',
                address: `${userData.addressLine1 || ''} ${userData.addressLine2 || ''}`.trim(),
                gender: normalizeGender(userData.gender || ''),
                pincode: userData.pincode || '',
            })
            return true
        }

        if (isLoggedIn && user) {
            // DEBUG ALERT - Show what's in Redux
            if (Object.keys(user).length > 0) {
                // alert(`Redux User Data Found:\n${JSON.stringify(user, null, 2)}`);
                hydrate(user)
            } else {
                // Try fallback to localStorage if Redux is empty but logged in
                const savedUser = typeof window !== 'undefined' ? localStorage.getItem('userData') : null
                if (savedUser) {
                    try {
                        const parsed = JSON.parse(savedUser)
                        // alert(`Redux Empty, using localStorage:\n${JSON.stringify(parsed, null, 2)}`);
                        hydrate(parsed)
                    } catch (e) { }
                } else {
                    // alert('Both Redux and localStorage are empty/missing user data');
                }
            }
        }
    }, [isLoggedIn, user])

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

    // Razorpay script is loaded globally from layout.tsx

    const handleInputChange = (field: keyof StudentForm, value: string) => {
        setForm(prev => ({ ...prev, [field]: value }))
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

    const handlePayment = async () => {
        if (!validateForm()) return
        if (!agreedToTerms) {
            alert('Please agree to the terms and conditions.');
            return
        }

        if (!selectedFee || !selectedFee.amount) {
            alert('Please select a valid course format.');
            return
        }

        const isRazorpayLoaded = await new Promise((resolve) => {
            if (window.Razorpay) {
                resolve(true);
            } else {
                alert('Payment gateway is still loading. Please try again.');
                resolve(false);
            }
        });

        if (!isRazorpayLoaded) return

        const amountInPaise = selectedFee.amount * 100; // Convert to paise

        const options = {
            key: 'rzp_test_hWMewRlYQKgJIk', // Replace with your Razorpay key
            amount: amountInPaise,
            currency: selectedFee.currency || 'INR',
            name: 'The Yoga Institute',
            description: courseData?.title || 'Yoga Course',
            image: '/assets/header/logo.svg',
            handler: async function (response: any) {
                if (response.razorpay_payment_id) {
                    console.log('Payment successful:', response);
                    alert(`Payment successful! Payment ID: ${response.razorpay_payment_id}`);
                    // Add logic to update the backend with payment details
                } else {
                    console.error('Payment response is invalid:', response);
                    alert('Payment failed. Please try again.');
                }
            },
            prefill: {
                name: form.name,
                email: form.email,
                contact: `${form.countryCode}${form.mobile}`,
            },
            notes: {
                address: form.address,
            },
            theme: {
                color: '#F37254',
            },
        };

        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', ((response: any) => {
            console.error('Payment failed:', response);
            alert(`Payment failed. Reason: ${response.error.description || 'Unknown error'}`);
        }) as any);

        rzp.open()
    }

    const handleSubmit = () => {
        handlePayment()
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

    if (loading || isAuthLoading || !isInitialized) {
        return (
            <div className={styles.loadingContainer}>
                <div className={styles.spinner}></div>
                <p>{(!isInitialized || isAuthLoading) ? 'Authenticating...' : 'Loading enrollment details...'}</p>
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
                    <NextImage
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
                {/* ===== TOP SECTION: Image + Course Details ===== */}
                <div className={styles.topSection}>
                    {/* Course Image */}
                    <div className={styles.courseImageWrapper}>
                        <NextImage
                            src={courseData.bannerImages?.[0] || '/course-detail/hero_section.webp'}
                            alt={courseData.title}
                            width={500}
                            height={300}
                            className={styles.courseImage}
                            priority
                        />
                    </div>

                    {/* Course Details */}
                    <div className={styles.courseDetailsSection}>
                        <h2 className={styles.courseDetailsHeading}>Your Selected Yoga Course Details</h2>
                        <h3 className={styles.courseTitle}>{courseData.title}</h3>
                        <p className={styles.courseDesc}>
                            {courseData.desc?.replace(/<[^>]*>?/gm, '').slice(0, 250)}
                            {courseData.desc && courseData.desc.length > 250 ? '...' : ''}
                        </p>

                        {/* Metadata Row - inline text style */}
                        <div className={styles.metadataRow}>
                            <div className={styles.metaItem}>
                                <span className={styles.metaLabel}>Duration:</span>
                                <span className={styles.metaValue}>{courseData.duration || '1 Month'}</span>
                            </div>
                            <div className={styles.metaDivider}></div>
                            <div className={styles.metaItem}>
                                <span className={styles.metaLabel}>{formatScheduleDays(courseData.schedule?.days) || 'Mon to Sat'}:</span>
                                <span className={styles.metaValue}>{courseData.schedule?.timings || '10.00 am - 06.00 pm (IST)'}</span>
                            </div>
                            <div className={styles.metaDivider}></div>
                            <div className={styles.metaItem}>
                                <span className={styles.metaLabel}>Language:</span>
                                <span className={styles.metaValue}>{courseData.languages?.[0] || 'English'}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ===== BOTTOM SECTION: Student Details + Format/Date ===== */}
                <div className={styles.bottomSection}>
                    {/* Student Details Card — Always Read-Only */}
                    <div className={styles.studentCard}>
                        <div className={styles.studentCardHeader}>
                            <h3 className={styles.studentCardTitle}>Student details</h3>
                            <button
                                className={styles.editBtn}
                                onClick={() => setShowEditModal(true)}
                                aria-label="Edit student details"
                            >
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M11.333 2.00004C11.5081 1.82494 11.716 1.68605 11.9447 1.59129C12.1735 1.49653 12.4187 1.44775 12.6663 1.44775C12.914 1.44775 13.1592 1.49653 13.388 1.59129C13.6167 1.68605 13.8246 1.82494 13.9997 2.00004C14.1748 2.17513 14.3137 2.383 14.4084 2.61178C14.5032 2.84055 14.552 3.08575 14.552 3.33337C14.552 3.581 14.5032 3.82619 14.4084 4.05497C14.3137 4.28374 14.1748 4.49161 13.9997 4.66671L4.99967 13.6667L1.33301 14.6667L2.33301 11L11.333 2.00004Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                        </div>

                        {/* Read-only label-value table */}
                        <div className={styles.studentReadOnly}>
                            <div className={styles.detailRow}>
                                <span className={styles.detailLabel}>Name</span>
                                <span className={styles.detailValue}>{form.name || '—'}</span>
                            </div>
                            <div className={styles.detailRow}>
                                <span className={styles.detailLabel}>Email Address</span>
                                <span className={styles.detailValue}>{form.email || '—'}</span>
                            </div>
                            <div className={styles.detailRow}>
                                <span className={styles.detailLabel}>Mobile Number</span>
                                <span className={styles.detailValue}>{form.mobile ? `${form.countryCode} ${form.mobile}` : '—'}</span>
                            </div>
                            <div className={styles.detailRow}>
                                <span className={styles.detailLabel}>Address</span>
                                <span className={`${styles.detailValue} ${styles.detailValueSingleLine}`}>{form.address || '—'}</span>
                            </div>
                            <div className={styles.detailRow}>
                                <span className={styles.detailLabel}>Gender</span>
                                <span className={styles.detailValue}>{form.gender || '—'}</span>
                            </div>
                            <div className={styles.detailRow}>
                                <span className={styles.detailLabel}>Pincode</span>
                                <span className={styles.detailValue}>{form.pincode || '—'}</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Format + Date Selection */}
                    <div className={styles.rightOptions}>
                        {/* Course Format Selection */}
                        <div className={styles.formatSection}>
                            <h3 className={styles.sectionTitle}>Select Course Format</h3>
                            <div className={styles.formatOptions}>
                                {courseData.fees?.map((fee, index) => (
                                    <button
                                        key={index}
                                        className={`${styles.formatPill} ${selectedFormat === index ? styles.formatPillActive : ''}`}
                                        onClick={() => setSelectedFormat(index)}
                                    >
                                        <span className={styles.formatName}>
                                            {fee.mode || fee.label || `Option ${index + 1}`}
                                        </span>
                                        <span className={styles.formatPrice}>
                                            {' '}- INR {fee.amount?.toLocaleString('en-IN')}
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
                                            className={`${styles.datePill} ${selectedDate === index ? styles.datePillActive : ''}`}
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

                        {/* Terms & Pay - inside right column per Figma */}
                        <div className={styles.termsAndPay}>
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
                                Pay & Confirm Enrollment - {displayPrice}
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            {/* Edit Student Details Modal */}
            {showEditModal && (
                <div className={styles.modalOverlay} onClick={() => setShowEditModal(false)}>
                    <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
                        <div className={styles.modalHeader}>
                            <h3 className={styles.modalTitle}>Edit Student Details</h3>
                            <button
                                className={styles.modalCloseBtn}
                                onClick={() => setShowEditModal(false)}
                                aria-label="Close modal"
                            >
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M13 1L1 13M1 1L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                        </div>

                        <div className={styles.modalBody}>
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

                            <div className={styles.formGroup}>
                                <label className={styles.formLabel}>Email Address</label>
                                <input
                                    type="email"
                                    className={`${styles.formInput} ${formErrors.email ? styles.inputError : ''}`}
                                    placeholder="arjun.k@example.com"
                                    value={form.email}
                                    onChange={e => handleInputChange('email', e.target.value)}
                                />
                                {formErrors.email && <span className={styles.errorText}>{formErrors.email}</span>}
                            </div>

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

                        <div className={styles.modalFooter}>
                            <button
                                className={styles.modalCancelBtn}
                                onClick={() => setShowEditModal(false)}
                            >
                                Cancel
                            </button>
                            <button
                                className={styles.modalSaveBtn}
                                onClick={() => setShowEditModal(false)}
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
