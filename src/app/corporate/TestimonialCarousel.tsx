"use client";
import React, { useRef, useState } from 'react';
import styles from './styles.module.scss';

interface Testimonial {
    name: string;
    role: string;
    image: string;
    quote: string;
}

const testimonials: Testimonial[] = [
    {
        name: 'Elizabeth Thomas',
        role: 'HR Executive',
        image: '/corporate/card1.png',
        quote: 'Yogurts can be high in protein, calcium, vitamins, and live culture, or probiotics, which can enhance the gut microbiota.'
    },
    {
        name: 'Chris William',
        role: 'Growth Manager',
        image: '/corporate/card2.png',
        quote: 'Low-fat yogurt can be a useful source of protein on a weight-loss diet. Probiotics may boost the immune system.'
    },
    {
        name: 'Chris William',
        role: 'Growth Manager',
        image: '/corporate/card3.png',
        quote: 'Low-fat yogurt can be a useful source of protein on a weight-loss diet. Probiotics may boost the immune system.'
    }
];

export const TestimonialCarousel = ({ styles: passedStyles }: { styles?: Record<string, string> }) => {
    const activeStyles = passedStyles || styles;
    const testimonialGridRef = useRef<HTMLDivElement>(null);
    const [activeSlide, setActiveSlide] = useState(0);

    const handleScroll = () => {
        if (testimonialGridRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = testimonialGridRef.current;

            // Calculate progress through the scrollable area
            const maxScroll = scrollWidth - clientWidth;
            if (maxScroll <= 0) return;

            const progress = scrollLeft / maxScroll;
            const newIndex = Math.round(progress * (testimonials.length - 1));

            if (newIndex !== activeSlide) {
                setActiveSlide(newIndex);
            }
        }
    };

    if (!activeStyles) {
        return null;
    }

    return (
        <>
            <div
                className={activeStyles.testimonialGrid}
                ref={testimonialGridRef}
                onScroll={handleScroll}
            >
                {testimonials.map((t, i) => (
                    <div key={i} className={activeStyles.testimonialCard}>
                        <div className={activeStyles.imageContainer}>
                            {/* Layer 1: Green Ring (Behind Subject) */}
                            <svg className={activeStyles.greenRingSvg} viewBox="0 0 470 470">
                                <defs>
                                    <mask id={`face-mask-${i}`}>
                                        <rect x="0" y="0" width="470" height="470" fill="white" />
                                        {/* Hide the top-center part where the face is */}
                                        <rect x="160" y="0" width="150" height="180" fill="black" />
                                    </mask>
                                </defs>
                                <circle
                                    cx="235"
                                    cy="235"
                                    r="234"
                                    fill="none"
                                    stroke="#2E9A2A"
                                    strokeWidth="1"
                                    strokeOpacity="0.3"
                                    mask={`url(#face-mask-${i})`}
                                />
                            </svg>

                            {/* Layer 2: Subject Image (Mid-ground) */}
                            <img src={t.image} alt={t.name} className={activeStyles.testimonialImage} />

                            {/* Layer 3: Orange Arc (Foreground) */}
                            <svg className={activeStyles.orangeArcSvg} viewBox="0 0 470 470" style={{ overflow: 'visible' }}>
                                <path
                                    d="M 11 300 A 234 234 0 0 0 459 300"
                                    fill="none"
                                    stroke="#FF6347"
                                    strokeWidth="9"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </div>
                        <div className={activeStyles.testimonialInfo}>
                            <h3 className={activeStyles.testimonialName}>{t.name}</h3>
                            <p className={activeStyles.testimonialRole}>{t.role}</p>
                            <p className={activeStyles.testimonialQuote}>{t.quote}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className={activeStyles.slideIndicators}>
                {testimonials.map((_, idx) => (
                    <div
                        key={idx}
                        className={`${activeStyles.dotIndicator} ${activeSlide === idx ? activeStyles.active : ''}`}
                    ></div>
                ))}
            </div>
        </>
    );
};
