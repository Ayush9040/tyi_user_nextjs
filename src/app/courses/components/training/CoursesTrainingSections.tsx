'use client';

import TrainingCourse from '../training/TrainingCourse';
import TrainingCourseReversed from '../trainingcourse-reversed/TrainingCourse';
import TransformationCard from '../transformation/TransformationCard';
import EventsCard from '../events';
import {
    CourseBlock,
    TransformationSection,
    TrainingSection,
    EventsSection
} from '../../types';

export default function CoursesTrainingSections({ blocks }: { blocks: CourseBlock[] }) {
    if (!blocks?.length) return null;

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
                    const isFirstTrainingCourse = isNormal && trainingIndex === 0;
                    trainingIndex++; // Increment specific to Type 2

                    return isNormal ? (
                        <TrainingCourse key={block._id} block={block as TrainingSection} isFirstTrainingCourse={isFirstTrainingCourse} />
                    ) : (
                        <TrainingCourseReversed key={block._id} block={block as TrainingSection} />
                    );
                }

                return null;
            })}
        </>
    );
}
