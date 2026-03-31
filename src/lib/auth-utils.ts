/**
 * Utility to handle authentication redirects.
 * Ensures users are sent back to their original page after successful login.
 */

/**
 * Generates a sign-in URL with the current page as a redirect parameter.
 * @param currentPath - The current pathname (e.g., /courses/slug)
 * @returns The sign-in URL with encoded redirect parameter
 */
export const getSignInUrl = (currentPath: string): string => {
  const loginBase = '/sign-in';
  if (!currentPath || currentPath === '/' || currentPath === loginBase) {
    return loginBase;
  }
  
  // URL encode the path to ensure special characters in dynamic routes are handled
  return `${loginBase}?redirect=${encodeURIComponent(currentPath)}`;
};

/**
 * Extracts the redirect path from query parameters.
 * Falls back to '/' if no redirect is found.
 * @param searchParams - The current URLSearchParams object
 * @returns The path to redirect to after successful login
 */
export const getPostLoginRedirectPath = (searchParams: URLSearchParams): string => {
  // Priority: redirect > returnUrl > location
  const redirect = searchParams.get('redirect');
  if (redirect) return redirect;

  const returnUrl = searchParams.get('returnUrl');
  if (returnUrl) return returnUrl;

  const location = searchParams.get('location');
  // Handle legacy 'location' param cases (like course slugs)
  if (location) {
    if (location === 'shop') return '/shop';
    if (location === 'cart') return '/shop/checkout';
    if (location === 'blog_comment') return '/blogs';
    // If it's a slug, it might be an enrollment redirect
    if (!location.includes('/')) return `/enrollment/${location}`;
    return location;
  }

  return '/';
};
