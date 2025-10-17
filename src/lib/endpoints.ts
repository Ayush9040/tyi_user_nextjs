const cmsBase = process.env.NEXT_PUBLIC_cmsBaseDomain || 'https://cms-prod-be.theyogainstitute.org/v1';

export const endpoints = {
  blogBySlug: (slug: string) => `${cmsBase}/post/${encodeURIComponent(slug)}`,
};

export default endpoints;

