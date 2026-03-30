export type CourseSectionType = 1 | 2 | 3;

export interface BaseCourseSection {
    _id: string;
    title: string;
    subTitle?: string;
    order: number;
    type: CourseSectionType;
}

// Type 1: Transformation / Trending
export interface TransformationSection extends BaseCourseSection {
    type: 1;
    trendingPoints?: any[];
    primaryPages: TransformationPage[];
}

export interface TransformationPage {
    _id: string;
    title: string;
    description: string;
    image: string;
    url?: string;
    trendingPoints: string[];
    courseId?: any;
    masterIcon?: any;
}

// Type 2: Normal Training Courses
export interface TrainingSection extends BaseCourseSection {
    type: 2;
    primaryPages?: PrimaryPage[];
    secondaryPages?: SecondaryPage[];
}

export interface PrimaryPage {
    _id: string;
    title?: string;
    description?: string;
    image?: string;
    url?: string;
    courseId?: CourseId;
    masterIcon?: {
        _id: string;
        title: string;
        image: string;
    } | any;
}

export interface SecondaryPage {
    _id: string;
    description?: string;
    courseId?: CourseId;
}

export interface CourseId {
    _id: string;
    title?: string;
    courseSlug?: string;
    desc?: string;
    courseTag?: string;
    bannerImages?: string[];
    courseCardImages?: string[];
    startDates?: string[];
    languages?: string[];
    courseType?: string;
    category?: string | any; 
    subcategory?: string | any;
    fees?: any[];
    sections?: any[];
    schedule?: {
        days?: string;
        timings?: string;
    };
}

// Type 3: Events
export interface EventsSection extends BaseCourseSection {
    type: 3;
    secondaryPages?: SecondaryPage[];
}

export type CourseBlock = TransformationSection | TrainingSection | EventsSection;

export type ApiCourseListResponse = {
    fromCache: boolean;
    page: number;
    limit: number;
    count: number;
    totalPages: number;
    data: CourseBlock[];
};
