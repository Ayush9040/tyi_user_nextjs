import Cookies from 'js-cookie';

/**
 * Save auth tokens to both localStorage and cookies.
 * Cookie domain is set dynamically for cross-subdomain support.
 */
export function saveAuthTokens(accessToken: string, refreshToken: string) {
    // localStorage
    localStorage.setItem('authorizationToken', accessToken);
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);

    // cookies
    const isLocalhost = window.location.hostname === 'localhost';
    const hostname = window.location.hostname;

    let cookieDomain: string | undefined;
    if (isLocalhost) {
        cookieDomain = undefined;
    } else if (hostname.endsWith('.theyogainstitute.org')) {
        cookieDomain = '.theyogainstitute.org';
    } else {
        cookieDomain = hostname;
    }

    Cookies.set('authorizationToken', accessToken, {
        path: '/',
        domain: cookieDomain,
        secure: !isLocalhost,
        sameSite: 'Lax',
        expires: 7,
    });

    Cookies.set('refreshToken', refreshToken, {
        path: '/',
        domain: cookieDomain,
        secure: !isLocalhost,
        sameSite: 'Lax',
        expires: 7,
    });

    console.log('[tokenUtils] cookies set for domain:', cookieDomain);
}
