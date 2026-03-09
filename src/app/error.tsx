'use client'

import { useEffect } from 'react'
import Link from 'next/link'

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error('Root Error Boundary caught:', error)
    }, [error])

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100vh',
            textAlign: 'center',
            padding: '24px',
            fontFamily: 'sans-serif'
        }}>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '16px' }}>Something went wrong!</h2>
            <p style={{ color: '#666', marginBottom: '24px', maxWidth: '400px' }}>
                A system error occurred. This is often caused by build cache conflicts on Windows.
            </p>
            <div style={{ display: 'flex', gap: '16px' }}>
                <button
                    onClick={() => reset()}
                    style={{
                        padding: '12px 24px',
                        backgroundColor: '#000',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer'
                    }}
                >
                    Try again
                </button>
                <Link
                    href="/"
                    style={{
                        padding: '12px 24px',
                        border: '1px solid #ccc',
                        color: '#000',
                        textDecoration: 'none',
                        borderRadius: '6px'
                    }}
                >
                    Go to Home
                </Link>
            </div>
            <div style={{ marginTop: '40px', fontSize: '12px', color: '#999' }}>
                <p>Technical suggestion: Stop the server and delete the <code>.next</code> folder manually.</p>
            </div>
        </div>
    )
}
