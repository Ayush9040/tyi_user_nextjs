const cmsBase = process.env.NEXT_PUBLIC_cmsBaseDomain || 'https://cms-prod-be.theyogainstitute.org/v1';
export const BASE_URL_LOGO = 'https://theyogainstitute.org/'
export const BASE_URL_BOOK_BUTTON = 'https://dev2.theyogainstitute.org/'
export const domains = [
  'https://tyi-test.theyogainstitute.org/cms-api/v1',
  'https://tyi-test.theyogainstitute.org',
  'https://cms-prod-be.theyogainstitute.org/v1'
];

export const endpoints = {
  blogBySlug: (slug: string) => `${cmsBase}/post/${encodeURIComponent(slug)}`,
};

export default endpoints;

