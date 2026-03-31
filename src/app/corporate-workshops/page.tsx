"use client";
import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './styles.module.scss';
import { TestimonialCarousel } from './TestimonialCarousel';

const offers = [
    {
        title: 'Personalised Wellness Plans',
        theme: styles.cardWellness,
        icon: '/corporate/yellow.svg',
        text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s."
    },
    {
        title: 'Lifestyle and Disease Management',
        theme: styles.cardLifestyle,
        icon: '/corporate/purple.svg',
        text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s."
    },
    {
        title: 'Yoga and Meditation Sessions',
        theme: styles.cardYoga,
        icon: '/corporate/green.svg',
        text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s."
    },
    {
        title: 'Health and Nutrition Workshops',
        theme: styles.cardNutrition,
        icon: '/corporate/pink.svg',
        text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s."
    }
];

const CorporatePage = () => {
    const offerGridRef = useRef<HTMLDivElement>(null);
    const [activeOffer, setActiveOffer] = useState(0);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulation of API call
        console.log('Form submitted:', formData);
        alert('Your message has been sent successfully!');
        setFormData({ name: '', email: '', message: '' });
    };

    const handleOfferScroll = () => {
        if (offerGridRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = offerGridRef.current;
            const maxScroll = scrollWidth - clientWidth;
            if (maxScroll <= 0) return;

            const progress = scrollLeft / maxScroll;
            const newIndex = Math.round(progress * (offers.length - 1));

            if (newIndex !== activeOffer) {
                setActiveOffer(newIndex);
            }
        }
    };

    return (
        <div className={styles.pageWrapper}>
            <Header />
            <main>
                <section className={styles.section}>
                    <div className={styles.containerMain}>
                        <div className={styles.textContainer}>
                            <div className={styles.headingWrapper}>
                                <h1 className={styles.heading}>
                                    Holistic workspace <br /> Wellness Programs
                                </h1>
                            </div>
                            <div className={styles.describeWrapper}>
                                <div className={styles.describeInner}>
                                    <p className={styles.description}>
                                        Every course has been designed to deliver organic and holistic results by incorporating 103 years of legacy, research, and knowledge. Choose now from our innumerable courses to get started on your journey of transformation!
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className={styles.heroImageWrapper}>
                            <Image
                                src="/corporate/heroimage.webp"
                                alt="Women meditating together in a park"
                                fill
                                priority
                                className={styles.heroImage}
                            />
                        </div>
                    </div>
                </section>

                <section className={styles.trustedSection}>
                    <div className={styles.trustedTitleWrapper}>
                        <h2 className={styles.trustedTitle}>Trusted by the best</h2>
                    </div>
                    <div className={styles.logoRow}>
                        {[...Array(4)].map((_, listIdx) => (
                            <div key={listIdx} className={styles.logoGroup}>
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                                    <div key={`${listIdx}-${i}`} className={styles.logoContainer}>
                                        <img
                                            src={`/corporate/company${i}.webp`}
                                            alt={`Company ${i}`}
                                            className={styles.companyLogo}
                                            loading="lazy"
                                        />
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </section>

                <section className={styles.featuresSection}>
                    <div className={styles.featuresHeader}>
                        <div className={styles.featuresHeaderContent}>
                            <h2 className={styles.featuresTitle}>What makes us unique?</h2>
                            <p className={styles.featuresDescription}>
                                Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.
                            </p>
                        </div>
                    </div>
                    <div className={styles.featuresGridContainer}>
                        <div className={styles.featuresGrid}>
                            {[
                                {
                                    icon: 'mail.svg',
                                    title: 'Share team inboxes',
                                    desc: 'Whether you have a team of 2 or 200, our shared team inboxes keep everyone on the same page and in the loop.'
                                },
                                {
                                    icon: 'zap.svg',
                                    title: 'Deliver instant answers',
                                    desc: 'An all-in-one customer service platform that helps you balance everything your customers need to be happy.'
                                },
                                {
                                    icon: 'bar-chart-2.svg',
                                    title: 'Manage your team with reports',
                                    desc: "Measure what matters with Untitled's easy-to-use reports. You can filter, export, and drilldown on the data in a couple clicks."
                                },
                                {
                                    icon: 'smile.svg',
                                    title: 'Connect with customers',
                                    desc: 'Solve a problem or close a sale in real-time with chat. If no one is available, customers are seamlessly routed to email without confusion.'
                                },
                                {
                                    icon: 'command.svg',
                                    title: 'Connect the tools you already use',
                                    desc: 'Explore 100+ integrations that make your day-to-day workflow more efficient and familiar. Plus, our extensive developer tools.'
                                },
                                {
                                    icon: 'message-circle.svg',
                                    title: 'Our people make the difference',
                                    desc: "We're an extension of your customer service team, and all of our resources are free. Chat to our friendly team 24/7 when you need help."
                                }
                            ].map((feature, idx) => (
                                <div key={idx} className={styles.featureItem}>
                                    <div className={styles.featureIconWrapper}>
                                        <img
                                            src={`/corporate/icons/${feature.icon}`}
                                            alt={feature.title}
                                            className={styles.featureIcon}
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className={styles.featureTextWrapper}>
                                        <h3 className={styles.featureTitle}>{feature.title}</h3>
                                        <p className={styles.featureDescription}>{feature.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className={styles.offerSection}>
                    <div className={styles.offerHeader}>
                        <h2 className={styles.offerTitle}>What do we offer to you?</h2>
                        <p className={styles.offerDescription}>
                            Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.
                        </p>
                    </div>
                    <div
                        className={styles.offerGrid}
                        ref={offerGridRef}
                        onScroll={handleOfferScroll}
                    >
                        {offers.map((offer, idx) => (
                            <div key={idx} className={`${styles.offerCard} ${offer.theme}`}>
                                <img src={offer.icon} alt="" className={styles.cardBgImage} loading="lazy" />
                                <div className={styles.cardContent}>
                                    <div className={styles.cardTop}>
                                        <h3 className={styles.cardTitle}>{offer.title}</h3>
                                    </div>
                                    <div className={styles.cardBottom}>
                                        <p className={styles.cardText}>{offer.text}</p>
                                        <a href="#" download className={styles.ctaLink}>
                                            Download Brochure
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className={styles.offerIndicators}>
                        {offers.map((_, idx) => (
                            <div
                                key={idx}
                                className={`${styles.dotIndicator} ${activeOffer === idx ? styles.active : ''}`}
                            ></div>
                        ))}
                    </div>
                </section>

                <section className={styles.statsSection}>
                    <div className={styles.statsContainer}>
                        <div className={styles.statsLeft}>
                            <h2 className={styles.statsHeading}>Numbers don’t lie</h2>
                            <p className={styles.statsDescription}>
                                Recognizing noteworthy milestones and achievements within our journey, showcasing success and perseverance.
                            </p>
                        </div>
                        <div className={styles.statsRight}>
                            <div className={`${styles.statItem} ${styles.statItem1}`}>
                                <div className={styles.statContent}>
                                    <h1 className={styles.statNumber}>80%</h1>
                                    <p className={styles.statLabel}>Decrease in Stress levels</p>
                                </div>
                            </div>
                            <div className={`${styles.statItem} ${styles.statItem2}`}>
                                <div className={styles.statContent}>
                                    <h1 className={styles.statNumber}>82%</h1>
                                    <p className={styles.statLabel}>Improvement in Physical Stamina</p>
                                </div>
                            </div>
                            <div className={`${styles.statItem} ${styles.statItem3}`}>
                                <div className={styles.statContent}>
                                    <h1 className={styles.statNumber}>75%</h1>
                                    <p className={styles.statLabel}>Higher employee satisfaction</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.experienceSection}>
                    <div className={styles.experienceHeader}>
                        <h2 className={styles.experienceTitle}>The Yoga Institute Experience</h2>
                        <p className={styles.experienceDescription}>
                            These initiatives nurture mindfulness and harmony, inspiring positive change within and beyond your community. Join the experience today!
                        </p>
                        <a href="#" className={styles.exploreLink}>
                            Explore more <span><Image src="/icons/arrow_tilt.svg" alt="" width={16} height={16} />
                            </span>
                        </a>
                    </div>
                    <TestimonialCarousel styles={styles} />
                </section>

                <section className={styles.contactSection}>
                    <div className={styles.contactOverlay} />
                    <div className={styles.contactContainer}>
                        <div className={styles.contactLogo}>
                            <img
                                src="/corporate/icons/tyiwhitelogo.svg"
                                alt="The Yoga Institute"
                                className={styles.footerLogoImage}
                                loading="lazy"
                            />
                        </div>
                        <div className={styles.contactFormContainer}>
                            <div className={styles.contactHeader}>
                                <h3 className={styles.contactTitle}>Get in touch</h3>
                                <p className={styles.contactSubtitle}>We are here for you! How can we help?</p>
                            </div>
                            <form className={styles.contactForm} onSubmit={handleFormSubmit}>
                                <div className={styles.formGroup}>
                                    <label htmlFor="name">Name</label>
                                    <input 
                                        type="text" 
                                        id="name"
                                        name="name"
                                        className={styles.formInput} 
                                        value={formData.name}
                                        onChange={handleFormChange}
                                        required
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label htmlFor="email">Email</label>
                                    <input 
                                        type="email" 
                                        id="email"
                                        name="email"
                                        className={styles.formInput} 
                                        value={formData.email}
                                        onChange={handleFormChange}
                                        required
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label htmlFor="message">Message</label>
                                    <textarea 
                                        id="message"
                                        name="message"
                                        className={`${styles.formInput} ${styles.formTextarea}`} 
                                        value={formData.message}
                                        onChange={handleFormChange}
                                        required
                                    />
                                </div>
                                <button type="submit" className={styles.submitButton}>Submit</button>
                            </form>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default CorporatePage;
