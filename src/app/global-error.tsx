'use client'

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    return (
        <html>
            <body>
                <div style={{
                    padding: '40px',
                    textAlign: 'center',
                    fontFamily: 'sans-serif'
                }}>
                    <h2>Something went wrong!</h2>
                    <p>A global framework error occurred. This is likely due to a corrupted build cache.</p>
                    <button onClick={() => reset()}>Try again</button>
                </div>
            </body>
        </html>
    )
}
