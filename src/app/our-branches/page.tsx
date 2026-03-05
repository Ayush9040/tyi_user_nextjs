'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './styles.module.scss';

const countries = ['India', 'Costa Rica', 'France', 'Hong Kong', 'UAE'];

const branchesData = {
    India: [
        { city: 'New Delhi', address: 'W-1 (Lower Ground Floor) Greater Kailash Part-1, New Delhi-110048', phone: '011-35009463, +91-9599904455', email: 'tyidelhi@theyogainstitute.org' },
        { city: 'New Delhi', address: 'W-1 (Lower Ground Floor) Greater Kailash Part-1, New Delhi-110048', phone: '011-35009463, +91-9599904455', email: 'tyidelhi@theyogainstitute.org' },
        { city: 'New Delhi', address: 'W-1 (Lower Ground Floor) Greater Kailash Part-1, New Delhi-110048', phone: '011-35009463, +91-9599904455', email: 'tyidelhi@theyogainstitute.org' },
        { city: 'New Delhi', address: 'W-1 (Lower Ground Floor) Greater Kailash Part-1, New Delhi-110048', phone: '011-35009463, +91-9599904455', email: 'tyidelhi@theyogainstitute.org' },
        { city: 'New Delhi', address: 'W-1 (Lower Ground Floor) Greater Kailash Part-1, New Delhi-110048', phone: '011-35009463, +91-9599904455', email: 'tyidelhi@theyogainstitute.org' },
        { city: 'New Delhi', address: 'W-1 (Lower Ground Floor) Greater Kailash Part-1, New Delhi-110048', phone: '011-35009463, +91-9599904455', email: 'tyidelhi@theyogainstitute.org' },
        { city: 'New Delhi', address: 'W-1 (Lower Ground Floor) Greater Kailash Part-1, New Delhi-110048', phone: '011-35009463, +91-9599904455', email: 'tyidelhi@theyogainstitute.org' },
        { city: 'New Delhi', address: 'W-1 (Lower Ground Floor) Greater Kailash Part-1, New Delhi-110048', phone: '011-35009463, +91-9599904455', email: 'tyidelhi@theyogainstitute.org' },
        { city: 'New Delhi', address: 'W-1 (Lower Ground Floor) Greater Kailash Part-1, New Delhi-110048', phone: '011-35009463, +91-9599904455', email: 'tyidelhi@theyogainstitute.org' },
        { city: 'New Delhi', address: 'W-1 (Lower Ground Floor) Greater Kailash Part-1, New Delhi-110048', phone: '011-35009463, +91-9599904455', email: 'tyidelhi@theyogainstitute.org' },
        { city: 'New Delhi', address: 'W-1 (Lower Ground Floor) Greater Kailash Part-1, New Delhi-110048', phone: '011-35009463, +91-9599904455', email: 'tyidelhi@theyogainstitute.org' },
        { city: 'New Delhi', address: 'W-1 (Lower Ground Floor) Greater Kailash Part-1, New Delhi-110048', phone: '011-35009463, +91-9599904455', email: 'tyidelhi@theyogainstitute.org' },
    ],
    'Costa Rica': [
        { city: 'San José', address: 'Barrio Escalante, San José, Costa Rica', phone: '+506-2222-1111', email: 'costarica@theyogainstitute.org' },
    ],
    France: [
        { city: 'Paris', address: '123 Rue de Yoga, Paris, France', phone: '+33-1-23456789', email: 'france@theyogainstitute.org' },
    ],
    'Hong Kong': [
        { city: 'Central', address: 'Hollywood Road, Central, Hong Kong', phone: '+852-2345-6789', email: 'hk@theyogainstitute.org' },
    ],
    UAE: [
        { city: 'Dubai', address: 'Sheikh Zayed Road, Dubai, UAE', phone: '+971-4-1234567', email: 'uae@theyogainstitute.org' },
    ]
};

export default function LocateUs() {
    const [activeTab, setActiveTab] = useState('India');
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const handleNewsletterSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isSubmitting) return;

        const trimmedEmail = email.trim();

        if (!trimmedEmail) {
            setError('Please enter your email address.');
            setSuccessMessage('');
            return;
        }

        if (!emailPattern.test(trimmedEmail)) {
            setError('Your email address is not correct.');
            setSuccessMessage('');
            return;
        }

        setError('');
        setSuccessMessage('');
        setIsSubmitting(true);

        try {
            const response = await fetch(
                'https://tyi-test.theyogainstitute.org/auth-api/v2/ali/newslettermail',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ email: trimmedEmail }),
                }
            );

            if (!response.ok) {
                throw new Error('Request failed');
            }

            setEmail('');
            setSuccessMessage('Thanks for subscribing!');
        } catch (err) {
            setError('Something went wrong. Please try again.');
            setSuccessMessage('');
        } finally {
            setIsSubmitting(false);
        }
    };



    const handleMapSearch = (address: string) => {
        window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`, '_blank');
    };

    return (
        <div className={styles.pageWrapper}>
            <Header />
            <main className={styles.locateUsSection}>
                <div className={styles.container}>
                    <div className={styles.headerContent}>
                        <div className={styles.headingWrapper}>
                            <h1 className={styles.mainHeading}>Locate Us</h1>
                        </div>

                        <div className={styles.descriptionContainer}>
                            <div className={styles.descriptionWrapper}>
                                <p className={styles.description}>
                                    Established in 1918 by Shri Yogendraji, The Yoga Institute is the world&apos;s oldest government recognised Yoga Centre.
                                    The founder&apos;s vision was to make Yoga accessible globally, enriching lives through its practice.
                                    With over 100 years of legacy, The Yoga Institute educates on Yogic concepts, asanas, pranayama, and kriyas,
                                    enabling self-transformation and a holistic life change. Operating in India and globally, it aims to bring
                                    balance and harmony to individuals. Discover yourself with The Yoga Institute.
                                </p>
                            </div>

                            <p className={styles.visitingHours}>
                                Visiting Hours: <span>Mon - Fri | 8:00 AM - 06:00 PM</span>
                            </p>

                            <a
                                href="https://www.google.com/maps/dir/?api=1&destination=The+Yoga+Institute+Santacruz+East+Mumbai"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.ctaButton}
                            >
                                <div className={styles.buttonContentWrapper}>
                                    <div className={styles.buttonIcon}>
                                        <Image
                                            src="/locate-us/icon/location.svg"
                                            alt="Directions"
                                            width={18}
                                            height={18}
                                            className={styles.whiteIcon}
                                        />
                                    </div>
                                    <div className={styles.ctaTextWrapper}>
                                        <span className={styles.ctaText}>Get Directions</span>
                                    </div>
                                </div>
                            </a>
                        </div>
                    </div>

                    <div className={styles.detailsSection}>
                        <div className={styles.detailsContainer}>
                            <div className={styles.imageWrapper}>
                                <Image
                                    src="/locate-us/hero.webp"
                                    alt="The Yoga Institute Campus"
                                    width={624}
                                    height={336}
                                    className={styles.desktopHero}
                                    priority
                                />
                                <Image
                                    src="/locate-us/mobile/heromobile.webp"
                                    alt="The Yoga Institute Campus"
                                    width={343}
                                    height={220}
                                    className={styles.mobileHero}
                                    priority
                                />
                            </div>

                            <div className={styles.infoCard}>
                                <div className={styles.infoContent}>
                                    <h2 className={styles.infoHeading}>Global Headquarters</h2>

                                    <div className={styles.contactInfoWrapper}>
                                        <div className={styles.institutionNameWrapper}>
                                            <h3 className={styles.institutionName}>The Yoga Institute</h3>
                                        </div>

                                        <div className={styles.addressDetailWrapper}>
                                            <div className={`${styles.hqInfoRow} ${styles.interactiveHeader}`} onClick={() => handleMapSearch('The Yoga Institute Santacruz East Mumbai')}>
                                                <div className={styles.hqIconFrame}>
                                                    <Image
                                                        src="/locate-us/icon/navigationarrow.svg"
                                                        alt="Location"
                                                        width={24}
                                                        height={24}
                                                    />
                                                </div>
                                                <div className={styles.hqInfoTextContainer}>
                                                    <p className={styles.addressText}>
                                                        Shri Yogendra Marg Prabhat Colony, Santacruz East Mumbai, Maharashtra 400055
                                                    </p>
                                                </div>
                                            </div>

                                            <div className={styles.hqInfoRow}>
                                                <div className={styles.hqIconFrame}>
                                                    <Image
                                                        src="/locate-us/icon/phone.svg"
                                                        alt="Phone"
                                                        width={24}
                                                        height={24}
                                                    />
                                                </div>
                                                <div className={styles.hqInfoTextContainer}>
                                                    <div className={styles.phoneText}>
                                                        <a href="tel:011-35009463">011-35009463</a>, <a href="tel:+91-9599904455">+91-9599904455</a>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className={styles.hqInfoRow}>
                                                <div className={styles.hqIconFrame}>
                                                    <Image
                                                        src="/locate-us/icon/envelope.svg"
                                                        alt="Email"
                                                        width={24}
                                                        height={24}
                                                    />
                                                </div>
                                                <div className={styles.hqInfoTextContainer}>
                                                    <div className={styles.emailText}>
                                                        <a href="mailto:hello@theyogainstitute.org">hello@theyogainstitute.org</a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.branchesSection}>
                    <div className={styles.branchesTopArea}>
                        <div className={styles.branchesHeaderContainer}>
                            <div className={styles.branchesHeadingFrame}>
                                <h2 className={styles.branchesHeadingTitle}>Branches</h2>
                            </div>
                            <div className={styles.branchesDescriptionFrame}>
                                <div className={styles.branchesDescriptionWrapper}>
                                    <p className={styles.branchesDescriptionText}>
                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dictum aliquet accumsan porta lectus ridiculus in mattis. Netus sodales in volutpat ullamcorper amet adipiscing fermentum.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className={styles.tabsSectionFrame}>
                            <div className={styles.tabList}>
                                <div className={styles.tabItemsContainer}>
                                    {countries.map((country) => (
                                        <div
                                            key={country}
                                            className={`${styles.tabItem} ${activeTab === country ? styles.active : ''}`}
                                            onClick={() => setActiveTab(country)}
                                        >
                                            <span className={styles.tabItemText}>{country}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={styles.officeGridFrame}>
                        <div className={styles.officeGridWrapper}>
                            {branchesData[activeTab as keyof typeof branchesData]?.map((branch, index) => (
                                <div key={index} className={styles.officeCard} onClick={() => handleMapSearch(`${branch.city} ${branch.address}`)}>
                                    <div className={styles.cardHeadingFrame}>
                                        <h3 className={styles.cardCityName}>{branch.city}</h3>
                                        <div className={styles.hoverArrowIcon}>
                                            <Image
                                                src="/locate-us/icon/arrowupright.svg"
                                                alt="Arrow"
                                                width={28}
                                                height={28}
                                            />
                                        </div>
                                    </div>

                                    <div className={styles.cardInfoRow}>
                                        <div className={styles.cardIconFrame}>
                                            <Image
                                                src="/locate-us/icon/navigationarrow.svg"
                                                alt="Location"
                                                width={24}
                                                height={24}
                                            />
                                        </div>
                                        <div className={styles.cardInfoTextContainer}>
                                            <p className={styles.cardAddressText}>{branch.address}</p>
                                        </div>
                                    </div>

                                    <div className={styles.cardInfoRow}>
                                        <div className={styles.cardIconFrame}>
                                            <Image
                                                src="/locate-us/icon/phone.svg"
                                                alt="Phone"
                                                width={24}
                                                height={24}
                                            />
                                        </div>
                                        <div className={styles.cardInfoTextContainer}>
                                            <div className={styles.cardPhoneText} onClick={(e) => e.stopPropagation()}>
                                                {branch.phone.split(',').map((phone, idx) => (
                                                    <React.Fragment key={idx}>
                                                        <a href={`tel:${phone.trim()}`} className={styles.phoneLink}>{phone.trim()}</a>
                                                        {idx < branch.phone.split(',').length - 1 && ', '}
                                                    </React.Fragment>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <div className={styles.cardInfoRow}>
                                        <div className={styles.cardIconFrame}>
                                            <Image
                                                src="/locate-us/icon/envelope.svg"
                                                alt="Email"
                                                width={24}
                                                height={24}
                                            />
                                        </div>
                                        <div className={styles.cardInfoTextContainer}>
                                            <a
                                                href={`mailto:${branch.email}`}
                                                className={styles.cardEmailLink}
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                {branch.email}
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

            </main>
            <div className={styles.newsletterSection}>
                <div className={styles.newsletterContainer}>
                    <div className={styles.newsletterContent}>
                        <div className={styles.formContent}>
                            <h2 className={styles.newsletterTitle}>Subscribe to our Free Monthly e-newsletter</h2>
                            <p className={styles.newsletterSubtext}>Sign up today Writing copy is time-consuming and difficult. Headlime&apos;s artificial intelligence can take your thoughts.</p>
                            <form onSubmit={handleNewsletterSubmit} className={styles.formGroup}>
                                <div className={styles.inputWrapper}>
                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        className={styles.emailInput}
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        aria-label="Email address"
                                    />
                                    {error && (
                                        <p className={styles.errorMessage} style={{ color: '#FF6347', fontSize: '12px', marginTop: '4px' }}>
                                            {error}
                                        </p>
                                    )}
                                    {successMessage && (
                                        <p className={styles.successMessage} style={{ color: '#28a745', fontSize: '12px', marginTop: '4px' }}>
                                            {successMessage}
                                        </p>
                                    )}
                                    <p className={styles.formDescription}>Weekly newsletter only. No spam, unsubscribe at any time.</p>
                                </div>
                                <button
                                    type="submit"
                                    className={styles.subscribeBtn}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? 'Subscribing...' : 'Subscribe Now'}
                                </button>
                            </form>
                        </div>
                        <div className={styles.newsletterImageWrapper}>
                            <Image
                                src="/locate-us/e-newsletter.webp"
                                alt="Newsletter"
                                width={295}
                                height={317}
                                className={styles.newsletterImageSingle}
                            />
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}
