'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

/**
 * Enrollment index page — redirects to courses page since
 * enrollment requires a course slug: /enrollment/[slug]
 */
export default function EnrollmentRedirect() {
    const router = useRouter()

    useEffect(() => {
        router.replace('/courses')
    }, [router])

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            fontFamily: 'var(--font-inter), sans-serif',
            color: '#555',
            background: '#FFF8F0'
        }}>
            <p>Redirecting to courses...</p>
        </div>
    )
}
