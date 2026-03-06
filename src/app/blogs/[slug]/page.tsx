import React from 'react';
import type { CMSBlogResponse } from '@/types';
import BlogDetailClient from './BlogDetailClient';

const cmsBaseDomain = process.env.NEXT_PUBLIC_CMS_BASE_DOMAIN || 'https://tyi-test.theyogainstitute.org/cms-api/v1';

interface BlogDetailPageProps { params: { slug: string }; }

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
    const { slug } = params;

    const res = await fetch(`${cmsBaseDomain}/post/${encodeURIComponent(slug)}`, {
        method: 'GET',
        headers: { accept: 'application/json' },
        cache: 'no-store',
    });
    if (!res.ok) {
        return <div>Failed to load</div>;
    }

    const json = (await res.json()) as CMSBlogResponse;
    const blog = json?.data;

    return <BlogDetailClient blog={blog} slug={slug} />;
}
