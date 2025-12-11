"use client";

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import styles from './styles.module.scss';

type Action = {
    type: 'video' | 'letter' | string;
    label: string;
    url?: string;
};

type Testimonial = {
    name: string;
    role: string;
    quote: string;
    image: string;
    actions?: Action[];
};

type Props = {
    testimonials: Testimonial[];
};

export default function TestimonialClient({ testimonials }: Props) {
    const [activePage, setActivePage] = useState(1);

    // Video modal state
    const [isVideoOpen, setIsVideoOpen] = useState(false);
    const [isPlayingVideo, setIsPlayingVideo] = useState(false);
    const videoRef = useRef<HTMLVideoElement | null>(null);

    const itemsPerPage = 5;

    const totalPages = Math.ceil(testimonials.length / itemsPerPage);
    const indexOfLastItem = activePage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentTestimonials = testimonials.slice(
        indexOfFirstItem,
        indexOfLastItem
    );

    // ✅ Scroll whenever page changes (works for 1/2 + prev/next)
    useEffect(() => {
        const section = document.getElementById('testimonials');
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, [activePage]);

    const handlePageChange = (pageNumber: number) => {
        setActivePage(pageNumber);
    };

    const openVideoModal = () => {
        setIsVideoOpen(true);
        setIsPlayingVideo(false);
    };

    const closeVideoModal = () => {
        setIsVideoOpen(false);
        setIsPlayingVideo(false);
    };

    return (
        <>
            {/* TESTIMONIAL CARDS */}
            <div className={styles.testimonialList}>
                {currentTestimonials.map((item, index) => (
                    <article
                        key={index}
                        className={styles.testimonialCard}
                        aria-label={`Testimonial from ${item.name}`}
                    >
                        <div className={styles.testimonialCardContent}>
                            {/* Left column */}
                            <div className={styles.cardTextColumn}>
                                <div className={styles.cardTextScroll}>
                                    <h3 className={styles.cardName}>{item.name}</h3>
                                    <p className={styles.cardRole}>{item.role}</p>
                                    <p className={styles.cardQuote}>{item.quote}</p>
                                </div>

                                <div className={styles.cardActions}>
                                    {item.actions?.map((action, i) => {
                                        const isVideo = action.type === 'video';

                                        if (isVideo) {
                                            return (
                                                <button
                                                    key={i}
                                                    type="button"
                                                    className={styles.cardActionLink}
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        openVideoModal();
                                                    }}
                                                >
                                                    <Image
                                                        src="/assets/testimonial/watch-video.svg"
                                                        alt=""
                                                        aria-hidden="true"
                                                        width={20}
                                                        height={20}
                                                        className={styles.cardActionIcon}
                                                    />
                                                    <span className={styles.cardActionText}>
                                                        {action.label}
                                                    </span>
                                                </button>
                                            );
                                        }

                                        const isLetter = action.type === 'letter';

                                        return (
                                            <a
                                                key={i}
                                                href={action.url}
                                                className={styles.cardActionLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                {isLetter && (
                                                    <Image
                                                        src="/assets/testimonial/view-letter.svg"
                                                        alt=""
                                                        aria-hidden="true"
                                                        width={20}
                                                        height={20}
                                                        className={styles.cardActionIcon}
                                                    />
                                                )}
                                                <span className={styles.cardActionText}>
                                                    {action.label}
                                                </span>
                                            </a>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Right column */}
                            <div className={styles.cardImageColumn}>
                                <div className={styles.cardImageWrapper}>
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        width={260}
                                        height={260}
                                        className={styles.cardImage}
                                        priority={activePage === 1 && index === 0}
                                        loading={activePage === 1 && index === 0 ? 'eager' : 'lazy'}
                                        fetchPriority={activePage === 1 && index === 0 ? 'high' : 'auto'}
                                        sizes="(max-width: 768px) 220px, 260px"
                                    />
                                </div>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            {/* SIMPLE PAGINATION CONTROLS (no library) */}
            {totalPages > 1 && (
                <nav
                    className={styles.paginationWrapper}
                    aria-label="Testimonials pagination"
                >
                    <ul className={styles.paginationList}>
                        {/* PREV */}
                        <li className={styles.pageItem}>
                            {(() => {
                                const isPrevDisabled = activePage === 1;
                                return (
                                    <button
                                        type="button"
                                        className={`${styles.pageSquare} ${isPrevDisabled ? styles.disabled : ''
                                            }`}
                                        onClick={() =>
                                            !isPrevDisabled && handlePageChange(activePage - 1)
                                        }
                                        disabled={isPrevDisabled}
                                    >
                                        <Image
                                            src="/images/Arrow_Left.svg"
                                            alt="Previous"
                                            width={18}
                                            height={18}
                                            className={styles.arrowIcon}
                                        />
                                    </button>
                                );
                            })()}
                        </li>

                        {/* PAGE NUMBERS */}
                        {Array.from({ length: totalPages }).map((_, i) => {
                            const page = i + 1;
                            const isActive = page === activePage;

                            return (
                                <li key={page} className={styles.pageItem}>
                                    <button
                                        type="button"
                                        className={`${styles.pageSquare} ${isActive ? styles.active : ''
                                            }`}
                                        onClick={() => handlePageChange(page)}
                                    >
                                        {page}
                                    </button>
                                </li>
                            );
                        })}

                        {/* NEXT */}
                        <li className={styles.pageItem}>
                            {(() => {
                                const isNextDisabled = activePage === totalPages;
                                return (
                                    <button
                                        type="button"
                                        className={`${styles.pageSquare} ${isNextDisabled ? styles.disabled : ''
                                            }`}
                                        onClick={() =>
                                            !isNextDisabled && handlePageChange(activePage + 1)
                                        }
                                        disabled={isNextDisabled}
                                    >
                                        <Image
                                            src="/images/Arrow_Right.svg"
                                            alt="Next"
                                            width={18}
                                            height={18}
                                            className={styles.arrowIcon}
                                        />
                                    </button>
                                );
                            })()}
                        </li>
                    </ul>
                </nav>
            )}

            {/* VIDEO MODAL */}
            {isVideoOpen && (
                <div
                    className={styles.videoModalOverlay}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Video player"
                    onClick={closeVideoModal}
                >
                    <div
                        className={styles.videoModal}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            className={styles.videoModalClose}
                            onClick={closeVideoModal}
                        >
                            Close
                        </button>

                        <div className={styles.videoWrapper}>
                            <video
                                id="customVideo"
                                className={styles.customVideo}
                                src="https://nispand.s3.ap-south-1.amazonaws.com/Website+Video+-+4.7+MB.mp4"
                                playsInline
                                // preload="none"
                                ref={(el) => {
                                    videoRef.current = el;
                                    if (el) {
                                        if (isPlayingVideo) el.play();
                                        else el.pause();
                                    }
                                }}
                            />

                            <button
                                className={styles.playPauseButton}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    const vid = videoRef.current;
                                    if (!vid) return;

                                    if (vid.paused) {
                                        vid.play();
                                        setIsPlayingVideo(true);
                                    } else {
                                        vid.pause();
                                        setIsPlayingVideo(false);
                                    }
                                }}
                            >
                                <svg
                                    viewBox="0 0 26 26"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className={styles.playIcon}
                                >
                                    {isPlayingVideo ? (
                                        <g>
                                            <rect x="8" y="6" width="3" height="14" fill="white" />
                                            <rect x="15" y="6" width="3" height="14" fill="white" />
                                        </g>
                                    ) : (
                                        <path
                                            d="M9.98 7.3L19.72 13L9.98 18.7V7.3Z"
                                            fill="white"
                                        />
                                    )}
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
