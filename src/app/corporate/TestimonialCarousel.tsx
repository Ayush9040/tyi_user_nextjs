"use client";
import React, { useRef, useState } from 'react';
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
        image: '/corporate/testimonialcard1.webp',
        quote: 'Yogurts can be high in protein, calcium, vitamins, and live culture, or probiotics, which can enhance the gut microbiota.'
    },
    {
        name: 'Chris William',
        role: 'Growth Manager',
        image: '/corporate/testimonialcard2.webp',
        quote: 'Low-fat yogurt can be a useful source of protein on a weight-loss diet. Probiotics may boost the immune system.'
    },
    {
        name: 'Chris William',
        role: 'Growth Manager',
        image: '/corporate/testimonialcard3.webp',
        quote: 'Low-fat yogurt can be a useful source of protein on a weight-loss diet. Probiotics may boost the immune system.'
    }
];

interface TestimonialCarouselProps {
    styles: Record<string, string>;
}

export const TestimonialCarousel = ({ styles }: TestimonialCarouselProps) => {
    const testimonialGridRef = useRef<HTMLDivElement>(null);
    const [activeSlide, setActiveSlide] = useState(0);

    const handleScroll = () => {
        if (testimonialGridRef.current) {
            const { scrollLeft } = testimonialGridRef.current;
            // Card width (343px) + gap (16px) = 359px
            const cardWidth = 343 + 16;
            const newIndex = Math.round(scrollLeft / cardWidth);
            setActiveSlide(newIndex);
        }
    };

    return (
        <>
            <div
                className={styles.testimonialGrid}
                ref={testimonialGridRef}
                onScroll={handleScroll}
            >
                {testimonials.map((t, i) => (
                    <div key={i} className={styles.testimonialCard}>
                        <div className={styles.imageContainer}>
                            <div className={styles.greenCircle} />
                            <div className={styles.orangeArc} />
                            <img src={t.image} alt={t.name} className={styles.testimonialImage} />
                        </div>
                        <div className={styles.testimonialInfo}>
                            <h3 className={styles.testimonialName}>{t.name}</h3>
                            <p className={styles.testimonialRole}>{t.role}</p>
                            <p className={styles.testimonialQuote}>{t.quote}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className={styles.slideIndicators}>
                {testimonials.map((_, idx) => (
                    <div
                        key={idx}
                        className={`${styles.dotIndicator} ${activeSlide === idx ? styles.active : ''}`}
                    ></div>
                ))}
            </div>
        </>
    );
};
