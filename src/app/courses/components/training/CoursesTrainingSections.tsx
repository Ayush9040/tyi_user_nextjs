'use client';

import { useEffect, useState } from 'react';
import TrainingCourse from '../training/TrainingCourse';
import TrainingCourseReversed from '../trainingcourse-reversed/TrainingCourse';

type ApiCourseListResponse = {
    fromCache: boolean;
    page: number;
    limit: number;
    count: number;
    totalPages: number;
    data: CourseBlock[];
};

export type CourseBlock = {
    _id: string;
    title: string;
    subTitle?: string;
    primaryPages?: PrimaryPage[];
    secondaryPages?: SecondaryPage[];
};

export type PrimaryPage = {
    _id: string;
    title?: string;
    description?: string;
    image?: string;
    url?: string;
    courseId?: CourseId;
};

export type SecondaryPage = {
    _id: string;
    description?: string;
    courseId?: CourseId;
};

export type CourseId = {
    _id: string;
    title?: string;
    courseSlug?: string;
    desc?: string;
    bannerImages?: string[];
    courseCardImages?: string[];
    startDates?: string[];
    languages?: string[];
    courseType?: string;
    schedule?: {
        days?: string;
        timings?: string;
    };
};

const fetchCourses = async (): Promise<ApiCourseListResponse | undefined> => {
    try {
        const response = await fetch(
            'https://tyi-test.theyogainstitute.org/cms-redis-api/v1/courseList/user/courses',
            { cache: 'no-store' }
        );
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching courses:', error);
    }
};

export default function CoursesTrainingSections() {
    const [blocks, setBlocks] = useState<CourseBlock[]>([]);

    useEffect(() => {
        (async () => {
            const res = await fetchCourses();
            setBlocks(res?.data ?? []);
        })();
    }, []);

    if (!blocks.length) return null;

    return (
        <>
            {blocks.map((block, idx) => {
                // ✅ Alternating sequence: 0,1,0,1...
                const isNormal = idx % 2 === 0;

                return isNormal ? (
                    <TrainingCourse key={block._id} block={block} />
                ) : (
                    <TrainingCourseReversed key={block._id} block={block} />
                );
            })}
        </>
    );
}
