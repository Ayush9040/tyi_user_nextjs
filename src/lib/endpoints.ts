const cmsBase = process.env.NEXT_PUBLIC_cmsBaseDomain || 'https://cms-prod-be.theyogainstitute.org/v1';
export const BASE_URL_LOGO = 'https://tyi-test.theyogainstitute.org/'
export const BASE_URL_BOOK_BUTTON = 'https://tyi-test.theyogainstitute.org/'

export const endpoints = {
  blogBySlug: (slug: string) => `${cmsBase}/post/${encodeURIComponent(slug)}`,
};

export default endpoints;

