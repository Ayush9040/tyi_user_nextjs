'use client';

import React from 'react';
import styles from './styles.module.scss';

interface CourseDetailsButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children?: React.ReactNode;
}

const CourseDetailsButton: React.FC<CourseDetailsButtonProps> = ({
    children = 'View Course Details',
    className,
    ...rest
}) => {
    const buttonClassName = className
        ? `${styles.ctaButton} ${className}`
        : styles.ctaButton;

    return (
        <button className={buttonClassName} {...rest}>
            {children}
        </button>
    );
};

export default CourseDetailsButton;
