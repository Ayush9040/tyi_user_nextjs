'use client';

import React from 'react';
import Link from 'next/link';
import styles from './styles.module.scss';

interface CourseDetailsButtonProps {
    children?: React.ReactNode;
    className?: string;
    href?: string;
}

const CourseDetailsButton: React.FC<CourseDetailsButtonProps> = ({
    children = 'View Course Details',
    className,
    href = '#',
    ...rest
}) => {
    const buttonClassName = className
        ? `${styles.ctaButton} ${className}`
        : styles.ctaButton;

    return (
        <Link href={href} className={buttonClassName} {...rest}>
            {children}
        </Link>
    );
};

export default CourseDetailsButton;
