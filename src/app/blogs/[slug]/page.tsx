import React from 'react';
import type { CMSBlogResponse } from '@/types';
import endpoints from '@/lib/endPoints';
import BlogDetailClient from './BlogDetailClient';

interface BlogDetailPageProps { params: Promise<{ slug: string }>; }

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
    const { slug } = await params;

    const res = await fetch(endpoints.blogBySlug(slug), {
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
