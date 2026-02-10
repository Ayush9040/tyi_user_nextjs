import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './styles.module.scss';

export default function CorporatePage() {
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
                        <div
                            className={styles.heroImage}
                            aria-label="Women meditating together in a park"
                        />
                    </div>
                </section>

                <section className={styles.trustedSection}>
                    <div className={styles.trustedTitleWrapper}>
                        <h2 className={styles.trustedTitle}>Trusted by the best</h2>
                    </div>
                    <div className={styles.logoRow}>
                        {[...Array(2)].map((_, listIdx) => (
                            <React.Fragment key={listIdx}>
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                                    <div key={`${listIdx}-${i}`} className={styles.logoContainer}>
                                        <img
                                            src={`/corporate/company${i}.webp`}
                                            alt={`Company ${i}`}
                                            className={styles.companyLogo}
                                        />
                                    </div>
                                ))}
                            </React.Fragment>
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
                                    icon: 'inbox.svg',
                                    title: 'Share team inboxes',
                                    desc: 'Whether you have a team of 2 or 200, our shared team inboxes keep everyone on the same page and in the loop.'
                                },
                                {
                                    icon: 'instantanswer.svg',
                                    title: 'Deliver instant answers',
                                    desc: 'An all-in-one customer service platform that helps you balance everything your customers need to be happy.'
                                },
                                {
                                    icon: 'teamreports.svg',
                                    title: 'Manage your team with reports',
                                    desc: "Measure what matters with Untitled's easy-to-use reports. You can filter, export, and drilldown on the data in a couple clicks."
                                },
                                {
                                    icon: 'chat.svg',
                                    title: 'Connect with customers',
                                    desc: 'Solve a problem or close a sale in real-time with chat. If no one is available, customers are seamlessly routed to email without confusion.'
                                },
                                {
                                    icon: 'connecttools.svg',
                                    title: 'Connect the tools you already use',
                                    desc: 'Explore 100+ integrations that make your day-to-day workflow more efficient and familiar. Plus, our extensive developer tools.'
                                },
                                {
                                    icon: 'connectpeople.svg',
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
                    <div className={styles.offerGrid}>
                        {[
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
                        ].map((offer, idx) => (
                            <div key={idx} className={`${styles.offerCard} ${offer.theme}`}>
                                <img src={offer.icon} alt="" className={styles.cardBgImage} />
                                <div className={styles.cardContent}>
                                    <div className={styles.cardTop}>
                                        <h3 className={styles.cardTitle}>{offer.title}</h3>
                                    </div>
                                    <div className={styles.cardBottom}>
                                        <p className={styles.cardText}>{offer.text}</p>
                                        <a href="/corporate/brochure.pdf" download className={styles.ctaLink}>
                                            Download Brochure
                                        </a>
                                    </div>
                                </div>
                            </div>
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
                        <a href="/corporate/details" className={styles.exploreLink}>
                            Explore in detail <span>&gt;&gt;</span>
                        </a>
                    </div>
                    <div className={styles.testimonialGrid}>
                        {[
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
                        ].map((t, i) => (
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
                </section>

                <section className={styles.contactSection}>
                    <div className={styles.contactOverlay} />
                    <div className={styles.contactContainer}>
                        <div className={styles.contactLogo}>
                            <img
                                src="/corporate/icons/tyiwhitelogo.svg"
                                alt="The Yoga Institute"
                                className={styles.footerLogoImage}
                            />
                        </div>
                        <div className={styles.contactFormContainer}>
                            <div className={styles.contactHeader}>
                                <h3 className={styles.contactTitle}>Get in touch</h3>
                                <p className={styles.contactSubtitle}>We are here for you! How can we help?</p>
                            </div>
                            <form className={styles.contactForm}>
                                <div className={styles.formGroup}>
                                    <label>Name</label>
                                    <input type="text" className={styles.formInput} />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Email</label>
                                    <input type="email" className={styles.formInput} />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Message</label>
                                    <textarea className={`${styles.formInput} ${styles.formTextarea}`} />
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
}
