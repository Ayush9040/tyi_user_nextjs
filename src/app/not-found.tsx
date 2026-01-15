import Link from 'next/link';

export default function NotFound() {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100vh',
            width: '100vw',
            backgroundColor: '#FFE7D1',
            color: '#000',
            fontFamily: 'system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"',
            position: 'fixed',
            top: 0,
            left: 0,
            zIndex: 9999,
            overflow: 'hidden',
            margin: 0,
            padding: 0
        }}>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px'
            }}>
                <h1 style={{
                    fontSize: '24px',
                    fontWeight: 500,
                    margin: 0,
                    padding: '10px 0',
                    borderRight: '1px solid rgba(0, 0, 0, 0.3)',
                    paddingRight: '20px'
                }}>
                    404
                </h1>
                <p style={{
                    fontSize: '14px',
                    fontWeight: 400,
                    margin: 0
                }}>
                    This page could not be found.
                </p>
            </div>
            <Link
                href="/"
                style={{
                    marginTop: '20px',
                    textDecoration: 'underline',
                    fontSize: '14px',
                    color: '#000'
                }}
            >
                Go back home
            </Link>
        </div>
    );
}
