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

    const handleGetDirections = () => {
        window.open('https://www.google.com/maps/dir/?api=1&destination=The+Yoga+Institute+Santacruz+East+Mumbai', '_blank');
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

                            <button className={styles.ctaButton} onClick={handleGetDirections}>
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
                            </button>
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
                                            <div className={styles.hqInfoRow}>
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
                                                    <p className={styles.phoneText}>
                                                        011-35009463, +91-9599904455
                                                    </p>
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
                                                    <a href="mailto:hello@theyogainstitute.org" className={styles.emailText}>
                                                        hello@theyogainstitute.org
                                                    </a>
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

                    <div className={styles.tabsMainContainer}>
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

                        <div className={styles.officeGridFrame}>
                            <div className={styles.officeGridWrapper}>
                                {branchesData[activeTab as keyof typeof branchesData]?.map((branch, index) => (
                                    <div key={index} className={styles.officeCard}>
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
                                                <p className={styles.cardPhoneText}>{branch.phone}</p>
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
                                                <a href={`mailto:${branch.email}`} className={styles.cardEmailLink}>{branch.email}</a>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className={styles.newsletterSection}>
                        <div className={styles.newsletterContainer}>
                            <div className={styles.newsletterContent}>
                                <div className={styles.newsletterText}>
                                    <h2 className={styles.newsletterHeading}>Subscribe to our Free Monthly e-newsletter</h2>
                                    <p className={styles.newsletterDescription}>Sign up today Writing copy is time-consuming and difficult. Headlime&apos;s artificial intelligence can take your thoughts.</p>
                                </div>
                                <div className={styles.newsletterForm}>
                                    <div className={styles.inputGroup}>
                                        <input type="email" placeholder="Enter your email" className={styles.emailInput} />
                                        <p className={styles.formHint}>Weekly newsletter only. No spam, unsubscribe at any time.</p>
                                    </div>
                                    <button className={styles.subscribeButton}>Subscribe Now</button>
                                </div>
                            </div>
                            <div className={styles.newsletterImageWrapper}>
                                <Image
                                    src="/locate-us/e-newsletter.webp"
                                    alt="Newsletter"
                                    width={295}
                                    height={317}
                                    className={styles.newsletterImageSingle}
                                />
                                <div className={styles.magazineStack}>
                                    <Image
                                        src="/locate-us/e-news1.webp"
                                        alt="Magazine 1"
                                        width={233}
                                        height={282}
                                        className={styles.magazineImg1}
                                    />
                                    <Image
                                        src="/locate-us/e-news2.webp"
                                        alt="Magazine 2"
                                        width={234}
                                        height={280}
                                        className={styles.magazineImg2}
                                    />
                                    <Image
                                        src="/locate-us/e-news3.webp"
                                        alt="Magazine 3"
                                        width={232}
                                        height={276}
                                        className={styles.magazineImg3}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
