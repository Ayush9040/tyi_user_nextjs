"use client";
import React from 'react';
import ImageOriginal from 'next/image';
const Image = ImageOriginal as any;
import styles from './research.module.scss';

const YogaResearch = () => {
    const milestones = [
        {
            title: 'Therapeutic Yoga',
            desc: 'Evidence-based protocols for managing chronic conditions and promoting holistic health.',
            img: '/publications/research1.webp'
        },
        {
            title: 'Yoga Indology',
            desc: 'Preserving and interpreting ancient yogic texts for contemporary understanding and practice.',
            img: '/publications/research2.webp'
        },
        {
            title: 'Yoga Education',
            desc: 'Developing effective teaching methodologies and curriculum for yoga education worldwide.',
            img: '/publications/research3.webp'
        },
        {
            title: 'Lifestyle & Mind Research',
            desc: "Exploring yoga's impact on daily living, mental well-being, and sustainable lifestyle choices.",
            img: '/publications/research4.webp'
        }
    ];

    return (
        <div className={styles.researchContainer}>
            {/* 1. Hero Section */}
            <section className={styles.hero}>
                <span className={styles.label}>OUR RESEARCH</span>
                <h1 className={styles.title}>Research in Yoga</h1>
                <p className={styles.description}>
                    With over 94 years of dedicated research, we seamlessly blend ancient yogic traditions with modern scientific methodologies—creating a strong foundation of knowledge that is both timeless and evidence-based.
                </p>
            </section>


            {/* 3. Alternating Sections - All with Desc Left, Img Right as per latest request */}
            
            {/* Research on Therapeutic Yoga - Image Left, Text Right */}
            <section className={styles.researchSection}>
                <div className={styles.inner}>
                    <div className={styles.imageWrapper}>
                        <Image 
                            src="/publications/therapeuticyoga.webp" 
                            alt="Therapeutic Yoga" 
                            width={620} 
                            height={430} 
                            style={{ borderRadius: '20px', objectFit: 'cover' }}
                        />
                    </div>
                    <div className={styles.textContent}>
                        <h3>Research on Therapeutic Yoga</h3>
                        <ul className={styles.researchList}>
                            <li><strong>1951</strong>- Harvard Scientists and UNESCO experts came to the Institute for research on the effects of Yoni Mudra. Harvard scientists and UNESCO experts, Dr. Theresa Browne and Dr. J. B. Milovanovich at The Yoga Institute</li>
                            <li><strong>1988</strong>- Data from health camps like Yoga for Asthma and Bronchitis, Yoga for Diabetes and Yoga for Orthopaedic conditions were collected. Analysis and results were later published into books.</li>
                            <li><strong>1993</strong>- Data from health camps for management of stress, psychosomatic and psychogenic diseases published in &lsquo;Cyclopaedia Yoga Vol. III&rsquo;.</li>
                            <li><strong>2012</strong>- Research on &ldquo;Stress Management in Mothers of Students Appearing for Competitive Examinations through Yoga.&rdquo;</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Research on Yoga Indology - Text Left, Image Right */}
            <section className={styles.researchSection}>
                <div className={styles.inner}>
                    <div className={styles.textContent}>
                        <h3>Research on Yoga Indology</h3>
                        <ul className={styles.researchList}>
                            <li><strong>1987</strong>- Cyclopaedia Yoga Vol. I based on research on Asanas from old texts and 70 years experience. Cyclopaedia Yoga (Volume 1)</li>
                            <li><strong>2006</strong>- Cyclopaedia Yoga Vol. IV released with special information demystifying Yoga and Mysticism.</li>
                            <li><strong>2009</strong>- Ph.D thesis on &lsquo;Yoga as Mentioned in the Ancient Upanisads&rsquo; by Dr. Patanjali J. Yogendra.</li>
                        </ul>
                    </div>
                    <div className={styles.imageWrapper}>
                        <Image 
                            src="/publications/indology.webp" 
                            alt="Yoga Indology" 
                            width={620} 
                            height={430} 
                            style={{ borderRadius: '20px', objectFit: 'cover' }}
                        />
                    </div>
                </div>
            </section>

            {/* Research on Yoga Education - Image Left, Text Right */}
            <section className={styles.researchSection}>
                <div className={styles.inner}>
                    <div className={styles.imageWrapper}>
                        <Image 
                            src="/publications/yogaeducation.webp" 
                            alt="Yoga Education" 
                            width={620} 
                            height={430} 
                            style={{ borderRadius: '20px', objectFit: 'cover' }}
                        />
                    </div>
                    <div className={styles.textContent}>
                        <h3>Research on Yoga Education</h3>
                        <p>
                            Developing effective teaching methodologies is a cornerstone of our research. We conduct studies on the impact of yoga education in schools, colleges, and corporate environments. Our goal is to standardize yoga training and evaluate the effectiveness of different instructional models for varied age groups and backgrounds.
                        </p>
                        <p>
                            Developing effective teaching methodologies is a cornerstone of our research. We conduct studies on the impact of yoga education in schools, colleges, and corporate environments. Our goal is to standardize yoga training and evaluate the effectiveness of different instructional models for varied age groups and backgrounds.
                        </p>
                    </div>
                </div>
            </section>

            {/* 4. Milestones Section */}
            <section className={styles.milestonesSection}>
                <div className={styles.header}>
                    <h2>Research Milestones</h2>
                    <p>Key moments in our 94+ year journey of scientific exploration</p>
                </div>
                <div className={styles.milestonesGrid}>
                    {milestones.map((ms, idx) => (
                        <div key={idx} className={styles.milestoneCard}>
                            <div className={styles.imageWrapper}>
                                <Image src={ms.img} alt={ms.title} width={297} height={173} />
                            </div>
                            <div className={styles.content}>
                                <h4>{ms.title}</h4>
                                <p>{ms.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 5. Info Banner */}
            <section className={styles.infoBanner}>
                <div className={styles.inner}>
                    <div className={styles.bannerImage}>
                        <Image 
                            src="/publications/yogaconvention.webp" 
                            alt="Event" 
                            width={261} 
                            height={160} 
                            style={{ borderRadius: '10px', objectFit: 'cover' }}
                        />
                    </div>
                    <div className={styles.bannerContent}>
                        <p className={styles.primaryText}>
                            Find out more on the about the nine decades of research work in Yoga conducted at The Yoga Institute at the World Householders’ Yoga Convention.
                        </p>
                        <p className={styles.secondaryText}>
                            Join us on 25th and 26th December 2012 to celebrate the 94th Foundation Day of the Yoga Institute!
                        </p>
                        <a href="https://www.theyogainstitute.org/events" target="_blank" className={styles.bannerLink}>
                            www.theyogainstitute.org/events
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default YogaResearch;
