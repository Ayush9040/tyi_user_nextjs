'use client';

import { useEffect, useState } from 'react';
import TrainingCourse from '../training/TrainingCourse';
import TrainingCourseReversed from '../trainingcourse-reversed/TrainingCourse';
import TransformationCard from '../transformation/TransformationCard';
import EventsCard from '../events';
import {
    ApiCourseListResponse,
    CourseBlock,
    TransformationSection,
    TrainingSection,
    EventsSection
} from '../../types';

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
            if (res?.data) {
                // Sort by order
                const sorted = [...res.data].sort((a, b) => a.order - b.order);
                setBlocks(sorted);
            }
        })();
    }, []);

    if (!blocks.length) return null;

    let trainingIndex = 0; // To track alternation for Type 2

    return (
        <>
            {blocks.map((block) => {
                // Type 1: Trending / Transformation
                if (block.type === 1) {
                    return <TransformationCard key={block._id} data={block as TransformationSection} />;
                }

                // Type 3: Events
                if (block.type === 3) {
                    return <EventsCard key={block._id} data={block as EventsSection} />;
                }

                // Type 2: Normal Training Courses
                if (block.type === 2) {
                    const isNormal = trainingIndex % 2 === 0;
                    trainingIndex++; // Increment specific to Type 2

                    return isNormal ? (
                        <TrainingCourse key={block._id} block={block as TrainingSection} />
                    ) : (
                        <TrainingCourseReversed key={block._id} block={block as TrainingSection} />
                    );
                }

                return null;
            })}
        </>
    );
}
