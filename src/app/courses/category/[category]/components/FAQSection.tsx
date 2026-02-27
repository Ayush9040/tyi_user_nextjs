'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import styles from './FAQSection.module.scss';

const faqs = [
    {
        question: "How can I join in this 21 days Program?",
        answer: "You can join our 21-day program by registering through our website or visiting our center. The program is designed for all levels and focuses on foundational yoga practices."
    },
    {
        question: "In which language this program is available",
        answer: "Our programs are primarily available in English and Hindi to accommodate a diverse range of practitioners."
    },
    {
        question: "Is this program available both on campus and online",
        answer: "Yes, we offer both on-campus sessions for personal interaction and online sessions for the convenience of global students."
    },
    {
        question: "How can I join in this 21 days Program?",
        answer: "You can join our 21-day program by registering through our website or visiting our center. The program is designed for all levels and focuses on foundational yoga practices."
    },
    {
        question: "In which language this program is available",
        answer: "Our programs are primarily available in English and Hindi to accommodate a diverse range of practitioners."
    },
    {
        question: "Is this program available both on campus and online",
        answer: "Yes, we offer both on-campus sessions for personal interaction and online sessions for the convenience of global students."
    }
];

export default function FAQSection() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggleAccordion = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className={styles.faqSection}>
            <div className={styles.hindiDecor}>
                <Image
                    src="/assets/courses/Dharna.webp"
                    alt="Dharna"
                    width={260}
                    height={60}
                    priority
                />
            </div>
            <div className={styles.container}>
                <header className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>FAQ (Frequently asked question)</h2>
                    <p className={styles.sectionSubtitle}>
                        Find answers to the most common questions about us.
                    </p>
                </header>

                <div className={styles.faqList}>
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`${styles.faqItem} ${activeIndex === index ? styles.active : ''}`}
                            onClick={() => toggleAccordion(index)}
                        >
                            <div className={styles.itemHeader}>
                                <h3>{faq.question}</h3>
                                <div className={styles.toggleIcon}>
                                    <svg
                                        width="14"
                                        height="8"
                                        viewBox="0 0 14 8"
                                        fill="none"
                                        className={styles.chevron}
                                    >
                                        <path d="M1 1L7 7L13 1" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                            <div className={styles.itemContent}>
                                <p>{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
