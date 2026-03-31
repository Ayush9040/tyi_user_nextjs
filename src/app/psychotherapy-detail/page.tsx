'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Footer from '@/components/Footer'
import './styles.scss'
import Link from 'next/link'



export default function PsychotherapyDetail() {
    const [activeTab, setActiveTab] = useState('basic');
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isDesktop, setIsDesktop] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDateIndex, setSelectedDateIndex] = useState(3);
    const [isMobile, setIsMobile] = useState(false);
    const [selectedModuleUrl, setSelectedModuleUrl] = useState('');

    
const BASE_URL_BOOK_BUTTON = 'https://tyi-test.theyogainstitute.org/';
const BASE_URL_LOGO = 'https://tyi-test.theyogainstitute.org/';

    useEffect(() => {
        const handleResize = () => {
            setIsDesktop(window.innerWidth > 768);
            setIsMobile(window.innerWidth <= 480);
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleTabClick = (tab: string) => {
        setActiveTab(tab);
    };

    const handleSlideChange = (slideIndex: number) => {
        setCurrentSlide(slideIndex);
    };



    // Ensure curriculum tabs start from the left position
    useEffect(() => {
        const curriculumTabs = document.querySelector('.curriculum-tabs');
        if (curriculumTabs) {
            curriculumTabs.scrollLeft = 0;
        }
    }, []);

    // Handle Book Now button click
    const handleBookNow = () => {
        const currentModule = moduleData[activeTab as keyof typeof moduleData];
        if (currentModule && currentModule.url) {
            window.open(currentModule.url, '_blank');
        }
    };

    // Navigate to enrollment page for Basic Module
    const navigateToBasicEnrollment = () => {
        window.open('https://tyi-test.theyogainstitute.org/enrollment/swadhyaya-and-emo-energy-reset-basic', '_blank');
    };

    // Navigate to enrollment page for Higher Diploma
    const navigateToDiplomaEnrollment = () => {
        window.open('https://tyi-test.theyogainstitute.org/enrollment/higher-diploma-in-yoga-psychotherapy-Counselling', '_blank');
    };

    // Navigate to enrollment page for Advanced Module
    const navigateToAdvancedEnrollment = () => {
        window.open('https://tyi-test.theyogainstitute.org/enrollment/integral-chakra-psychology-advanced-module', '_blank');
    };

    // Navigate to enrollment page for Combined Modules
    const navigateToCombinedEnrollment = () => {
        window.open('https://tyi-test.theyogainstitute.org/enrollment/combined-basic-module-advanced-module', '_blank');
    };

    // Navigate to enrollment page for Level 1 and Level 2 Combined
    const navigateToLevelsCombinedEnrollment = () => {
        window.open('https://tyi-test.theyogainstitute.org/enrollment/level-1-and-level-2-combined', '_blank');
    };

    useEffect(() => {
        const indicator = document.querySelector('.tab-indicator') as HTMLElement;
        if (indicator) {
            indicator.className = `tab-indicator ${activeTab}`;
        }
    }, [activeTab]);

    // Auto-scroll to programs section if hash is present in URL
    useEffect(() => {
        const hash = window.location.hash;
        if (hash === '#programs-section') {
            setTimeout(() => {
                const element = document.getElementById('programs-section');
                if (element) {
                    element.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }, 100); // Small delay to ensure page is loaded
        }
    }, []);

    const moduleData = {
        basic: {
            title: "Swadhyaya & Emo-Energy Reset",
            subtitle: "Recoding the Subconscious for Emotional Rebalancing",
            tag: "Basic Module",
            duration: "3 weeks Workshop + 1-week Practicum",
            sessions: "Flexible scheduling available",
            format: "Workshop + Hands-on Practicum",
            description: [
                "SWADHYAY is the first step towards being in charge of our Destiny, which is possible only when we are Aware and In-charge of our Thoughts. Emotions and Energies.",
                "This 3-week basic module is aimed at training ourselves to be aware of our thought processes, control them, and thereby harness our own latent potentials. If Awareness is about looking at yourself in the mirror, then Swadhyay is a training towards decoding what the mirror is showing us."
            ],
            syllabus: [
                { title: "Owning Responsibility", desc: "Understanding your role in healing" },
                { title: "Understanding Scope & Limitations", desc: "Boundaries of therapeutic practice" },
                { title: "Introduction to Koshas, Prana, Nadi & Chakra", desc: "Foundational yogic concepts" },
                { title: "Creating Stability", desc: "Physical, Psychological & Neuro-Anatomical Perspectives" },
                { title: "Physical Stability & Energy Conservation", desc: "Body-based approaches" },
                { title: "Emotional Stability", desc: "Emotional regulation techniques" },
                { title: "Understanding Behavior", desc: "Purpose, Formation & Constituents" },
                { title: "Understanding Anxiety & Conflicts", desc: "Root causes and patterns" },
                { title: "Concept of Potentials", desc: "Working at the thought level" },
                { title: "Defense Mechanisms & Blind Spots", desc: "Uncovering hidden patterns" },
                { title: "Truths Vs Beliefs", desc: "Determining scope of change" },
                { title: "Learning Introspection", desc: "Superficial vs Deeper Problems" },
                { title: "Practicing Samyama", desc: "The master technique for successful creations" }
            ],
            price: "₹19,000 (Basic Module Charges)",
            url: "swadhyaya-and-emo-energy-reset-basic"
        },
        advanced: {
            title: "Advanced Psychotherapy Techniques",
            subtitle: "Mastering Complex Therapeutic Interventions",
            tag: "Advanced Module",
            duration: "4 weeks Intensive + 2-week Practicum",
            sessions: "Structured learning schedule",
            format: "Intensive Workshop + Clinical Practicum",
            description: [
                "This advanced module builds upon the foundational knowledge from the basic module, focusing on complex therapeutic interventions and advanced techniques.",
                "Students will learn to work with deeper psychological patterns, trauma resolution, and advanced yogic therapeutic approaches for comprehensive healing."
            ],
            syllabus: [
                { title: "Advanced Trauma Resolution", desc: "Working with complex trauma patterns" },
                { title: "Transpersonal Psychology", desc: "Beyond the individual self" },
                { title: "Advanced Chakra Therapy", desc: "Energy healing techniques" },
                { title: "Group Therapy Dynamics", desc: "Facilitating group healing" },
                { title: "Crisis Intervention", desc: "Emergency therapeutic responses" },
                { title: "Advanced Meditation Techniques", desc: "Deep meditative practices" },
                { title: "Therapeutic Relationship Mastery", desc: "Advanced client-therapist dynamics" },
                { title: "Ethics in Advanced Practice", desc: "Professional boundaries and ethics" },
                { title: "Research in Yoga Therapy", desc: "Evidence-based practice" },
                { title: "Supervision and Mentoring", desc: "Guiding other practitioners" }
            ],
            price: "₹30,000 (Advanced Module Charges)",
            url: "integral-chakra-psychology-advanced-module"
        },
        diploma: {
            title: "Higher Diploma in Yoga Psychotherapy",
            subtitle: "Comprehensive Professional Certification",
            tag: "Higher Diploma",
            duration: "6 months Comprehensive Program",
            sessions: "Flexible online + in-person sessions",
            format: "Blended Learning + Clinical Internship",
            description: [
                "The Higher Diploma program is a comprehensive certification that combines all aspects of yoga psychotherapy into a professional qualification.",
                "This program prepares students to become certified yoga psychotherapists with the knowledge and skills to work independently in clinical settings."
            ],
            syllabus: [
                { title: "Complete Basic & Advanced Modules", desc: "All foundational and advanced content" },
                { title: "Clinical Internship", desc: "Supervised clinical practice" },
                { title: "Case Study Development", desc: "Documenting therapeutic work" },
                { title: "Professional Portfolio", desc: "Building your practice" },
                { title: "Business Development", desc: "Setting up your practice" },
                { title: "Continuing Education", desc: "Lifelong learning commitment" },
                { title: "Professional Networking", desc: "Building professional relationships" },
                { title: "Certification Process", desc: "Final assessment and certification" }
            ],
            price: "₹45,000 (Complete Diploma Program)",
            url: "higher-diploma-in-yoga-psychotherapy-Counselling"
        }
    };

    const sliderData = [
        {
            id: 1,
            title: "Self-Inquiry",
            description: "The process begins with deep self-reflection to identify subconscious patterns and emotional blocks, helping you understand how thoughts, emotions, and energy shape your life.",
            image: "https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-1+(1).webp"
        },
        {
            id: 2,
            title: "Recode Behaviour",
            description: "Through Integral Chakra Psychology, we explore how energy centers influence emotions and behaviour - unlocking hidden potentials and nurturing emotional intelligence.",
            image: "https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-5.webp"
        },
        {
            id: 3,
            title: "Self & Professional Development",
            description: "Participants learn practical tools for continuous growth - cultivating balance, empathy, and clarity to enhance both personal well-being and professional effectiveness.",
            image: "https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-3.webp"
        },
        // {
        //     id: 4,
        //     title: "Integration & Maintenance",
        //     description: "Learn practical techniques and strategies to maintain your progress and integrate your healing into daily life. Develop sustainable practices that support your continued growth and emotional well-being beyond the therapy sessions.",
        //     image: "https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-1+(1).webp"
        // },
        // {
        //     id: 5,
        //     title: "Mindfulness & Meditation",
        //     description: "Develop mindfulness practices and meditation techniques that help you stay present and aware. These tools provide a foundation for emotional regulation and stress management in your daily life.",
        //   image: "https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-5.webp"
        // },
        // {
        //     id: 6,
        //     title: "Breathing Techniques",
        //     description: "Master various breathing exercises and pranayama techniques that can be used to manage anxiety, stress, and emotional overwhelm. These practices offer immediate relief and long-term benefits.",
        //    image: "https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-3.webp"
        // },
        // {
        //     id: 7,
        //     title: "Body Awareness & Movement",
        //     description: "Learn to connect with your body through gentle movement, yoga postures, and body awareness exercises. This somatic approach helps release stored tension and trauma.",
        //      image: "https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-1+(1).webp"
        // },
        // {
        //     id: 8,
        //     title: "Cognitive Restructuring",
        //     description: "Work on identifying and changing negative thought patterns that contribute to emotional distress. Learn to reframe limiting beliefs and develop healthier perspectives.",
        //     image: "https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-5.webp"
        // },
        // {
        //     id: 9,
        //     title: "Emotional Regulation",
        //     description: "Develop skills to recognize, understand, and manage your emotions effectively. Learn healthy coping strategies and emotional expression techniques.",
        //   image: "https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-3.webp"
        // },
        // {
        //     id: 10,
        //     title: "Life Integration & Growth",
        //     description: "Apply all learned techniques to create lasting positive changes in your relationships, work, and personal life. Develop a sustainable practice for continued growth and well-being.",
        //     image: "https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-1+(1).webp"
        // }
    ];


    const slidesToShow = isMobile ? 1.2 : 2.5;
    const slideWidth = 100 / slidesToShow; // 40% per slide on desktop, 100% on mobile
    const slidesToMove = isMobile ? 1 : 2; // Move 1 slide on mobile, 2 on desktop
    const maxSlides = Math.ceil(sliderData.length / slidesToMove);

    const currentModule = moduleData[activeTab as keyof typeof moduleData];

    const moduleDates: Record<string, any[]> = {
        'enrollment/swadhyaya-and-emo-energy-reset-basic-online': [
            { date: "Jun 15th to Jul 3rd 2026", mode: "Online", active: true },
            { date: "Aug 3rd to Aug 21st 2026", mode: "Online", active: false },
            { date: "Sep 21st to Oct 9th 2026", mode: "Online", active: false },
        ],
        'enrollment/swadhyaya-and-emo-energy-reset-basic-offline': [
            { date: "May 2nd to May 8th 2026", mode: "Offline", active: true },
        ],
        'enrollment/integral-chakra-psychology-advanced-module': [
            { date: "Mar 23rd to Apr 24th 2026", mode: "Online & OnCampus", active: true },
            { date: "Nov 16th to Dec 18th 2026", mode: "Online & OnCampus", active: false },
        ],
        'enrollment/higher-diploma-in-yoga-psychotherapy-Counselling': [
            { date: "Jun 13th to Jun 14th 2026", mode: "Online & OnCampus", active: true },
            { date: "Jun 13th to Aug 2nd 2026", mode: "Online & OnCampus", active: false },
            { date: "Jun 20th to Jun 21st 2026", mode: "Online & OnCampus", active: false },
            { date: "Jun 27th to Jun 28th 2026", mode: "Online & OnCampus", active: false },
            { date: "Jul 4th to Jul 5th 2026", mode: "Online & OnCampus", active: false },
            { date: "Jul 11th to Jul 12th 2026", mode: "Online & OnCampus", active: false },
            { date: "Jul 18th to Jul 19th 2026", mode: "Online & OnCampus", active: false },
            { date: "Jul 25th to Jul 26th 2026", mode: "Online & OnCampus", active: false },
            { date: "Aug 1st to Aug 2nd 2026", mode: "Online & OnCampus", active: false },
        ],
        'default': [
            { date: "20th Apr to 13th Jun 2026", mode: "Online & OnCampus", active: false },
            { date: "22nd Jun to 15th Aug 2026", mode: "Online & OnCampus", active: false },
            { date: "17th Aug to 10th Oct 2026", mode: "Online & OnCampus", active: false },
            { date: "12th Oct to 5th Dec 2026", mode: "Online & OnCampus", active: true },
            { date: "7th Dec to 30th Jan 2027", mode: "Online & OnCampus", active: false },
        ]
    };



    const upcomingDates = moduleDates[selectedModuleUrl] || moduleDates['default'];



    return (
        <div className="psychotherapy-detail-page">
            <main className="psychotherapy-detail-container">
                <div className='logo_wrapper_lotus'>
                    <a href={BASE_URL_LOGO}><svg fill="#CA4625" xmlns="http://www.w3.org/2000/svg" width="80px" height="80px" id="Layer_1" data-name="Layer 1" viewBox="0 0 50 50"><path d="M42.63,30.24a14.29,14.29,0,0,0-6.48.42,2.13,2.13,0,0,0-1.06.69,12.52,12.52,0,0,1-2.53,2.17.36.36,0,0,0-.17.49A29.15,29.15,0,0,1,33.07,37c.12.57,0,.72-.55.68a10.92,10.92,0,0,1-5.8-1.85A8.07,8.07,0,0,1,25,33.91a8.11,8.11,0,0,1-5.84,3.49,17.85,17.85,0,0,1-1.93.24c-.32,0-.42-.12-.37-.41a20.55,20.55,0,0,1,.69-3.11c.1-.29.09-.5-.19-.67a6.72,6.72,0,0,1-1.93-1.62,4.7,4.7,0,0,0-3-1.53,18.22,18.22,0,0,0-4-.22,6.18,6.18,0,0,0-.85.11c-.3,0-.2.22-.11.38a18.91,18.91,0,0,0,1.69,2.5,18.31,18.31,0,0,0,5.3,4.33,1.25,1.25,0,0,1,.24.16l.18.15a6.14,6.14,0,0,1-2.16.24A15.83,15.83,0,0,1,6,37,12.85,12.85,0,0,1,.17,32.92a.46.46,0,0,1,.06-.76,13.77,13.77,0,0,1,4.63-2.67c.36-.13.43-.3.29-.63a18.51,18.51,0,0,1-1.28-5.07c-.07-.6-.06-1.19-.09-1.78,0-.26,0-.4.35-.44a18.45,18.45,0,0,1,3.86,0,15.08,15.08,0,0,1,2.75.48c.28.07.37-.06.37-.34q0-1.05,0-2.1A36.26,36.26,0,0,1,11.7,15c0-.21.13-.36.49-.29A18.31,18.31,0,0,1,18,16.82c.07,0,.15.13.28.06a18.25,18.25,0,0,1,1.09-4.38c.19-.48.4-.58.9-.36a17.15,17.15,0,0,1,4.5,2.7c.2.17.28.05.42-.06a17.72,17.72,0,0,1,4.73-2.73c.25-.09.37-.14.51.19a15.79,15.79,0,0,1,1.16,4.16,3.26,3.26,0,0,0,.16.51,16.77,16.77,0,0,1,2.83-1.37,33.35,33.35,0,0,1,3.29-.92c.24-.06.31.05.35.3a34,34,0,0,1,.6,5.24c0,.47,0,.94,0,1.41s0,.54.51.41a20.88,20.88,0,0,1,6-.51c.26,0,.51.12.79.13s.2.34.18.51a23.88,23.88,0,0,1-.73,4.68A15.25,15.25,0,0,1,44.75,29c-.11.22-.13.4.21.5a14.84,14.84,0,0,1,4.91,2.84c.24.2.09.34,0,.46a12.28,12.28,0,0,1-3.27,3,15.85,15.85,0,0,1-6.09,2.14,12.12,12.12,0,0,1-3.85,0,5.87,5.87,0,0,0-1.11,0c-.17,0-.37-.07-.4-.16s.14-.24.28-.32a18.4,18.4,0,0,0,4.72-3.61A16.92,16.92,0,0,0,42.63,30.24ZM23.44,28.78A4,4,0,0,0,21.35,30a11.59,11.59,0,0,0-2.83,5.64c-.12.49,0,.49.38.39a12.32,12.32,0,0,0,2.44-.76,4.52,4.52,0,0,0,2.9-4.1c0-.59.27-.91.75-.89s.63.41.66.88a4.25,4.25,0,0,0,1.5,3.14A8.17,8.17,0,0,0,31,36c.43.09.48,0,.39-.35A14.17,14.17,0,0,0,30,31.91a6.69,6.69,0,0,0-3.11-3,1,1,0,0,0-.84,0,2.11,2.11,0,0,1-1.43.18A7.3,7.3,0,0,0,23.44,28.78ZM19,27.41A3.82,3.82,0,0,0,19,27a20.68,20.68,0,0,1-.89-5.63c0-.77,0-1.55,0-2.32a.74.74,0,0,0-.38-.7,13.69,13.69,0,0,0-3.53-1.7c-.39-.13-.86-.42-1.18-.31s-.22.73-.29,1.12a19.57,19.57,0,0,0-.3,4.18c0,.36-.13.91.36,1.1A16.57,16.57,0,0,1,19,27.41Zm11.84-.05c.42-.15.52-.54.77-.8A15.71,15.71,0,0,1,37,22.75a.65.65,0,0,0,.47-.64,30.8,30.8,0,0,0-.36-5.51c0-.24-.13-.36-.47-.27a15.82,15.82,0,0,0-4,1.66c-.87.52-.88.5-.76,1.49,0,.12,0,.24,0,.35a23.33,23.33,0,0,1-.13,2.36,16.73,16.73,0,0,1-.28,2.44C31.37,25.55,31.08,26.43,30.87,27.36ZM20.68,28.81a4.43,4.43,0,0,1,1.51-1c.27-.13.19-.27.09-.46a3.25,3.25,0,0,1,0-3A2.93,2.93,0,0,1,26.52,23a3.5,3.5,0,0,1,1.19,4.26c-.07.15-.33.33,0,.47.58.29,1.08.69,1.68,1.05a18.28,18.28,0,0,0-.29-3.58,16.18,16.18,0,0,0-1.22-4,14.71,14.71,0,0,0-2.62-4c-.19-.22-.34-.26-.55,0a16.48,16.48,0,0,0-2.9,4.76A15.84,15.84,0,0,0,20.68,28.81ZM13.05,29c-.06-.15-.1-.26-.15-.36a13.11,13.11,0,0,1-1.56-4.79c0-.25-.2-.27-.39-.34a15.17,15.17,0,0,0-5.14-.69c-.56,0-.71.18-.64.68a25.73,25.73,0,0,0,1.28,4.95c.17.49.47.48.83.41a13.33,13.33,0,0,1,3.89-.13C11.78,28.83,12.4,29,13.05,29Zm31.69-6.14a16.57,16.57,0,0,0-5.52.53.79.79,0,0,0-.66.71,14.33,14.33,0,0,1-1.73,4.92l2-.29a12.88,12.88,0,0,1,3.67.09c.76.11.84.1,1.09-.59A17.75,17.75,0,0,0,44.74,22.89ZM39.33,36.61c.76-.12,1.53-.2,2.28-.38A12.85,12.85,0,0,0,47.8,33c.21-.21.32-.35,0-.56a17.13,17.13,0,0,0-3.12-1.63c-.54-.2-.78-.05-1,.43A19.93,19.93,0,0,1,39.33,36.61Zm-28.66,0a1.73,1.73,0,0,0-.24-.28,17.18,17.18,0,0,1-4.36-5.41c-.14-.26-.29-.29-.55-.2a14.5,14.5,0,0,0-3.35,1.71c-.33.22-.34.32-.06.59A12.57,12.57,0,0,0,6.2,35.58,16.49,16.49,0,0,0,10.67,36.6Zm7.47-4.24a16,16,0,0,1,1-1.74.57.57,0,0,0,0-.77,17.81,17.81,0,0,0-3.63-4,11.25,11.25,0,0,0-2.7-1.64A12.67,12.67,0,0,0,18.14,32.36Zm19-8.06c-.09,0-.14,0-.17,0l-.89.5A15.75,15.75,0,0,0,30.75,30a.35.35,0,0,0,0,.46c.3.5.59,1,.85,1.55.13.26.29.27.48.12a20,20,0,0,0,1.78-1.54,13,13,0,0,0,2.55-3.83A9.62,9.62,0,0,0,37.16,24.3Zm-6.94-.49a27.29,27.29,0,0,0,.31-4.6c0-.37-.11-.72-.13-1.08a15.36,15.36,0,0,0-.73-4c-.11-.33-.22-.43-.56-.25a24.21,24.21,0,0,0-2.9,1.81c-.28.2-.12.32,0,.49a15.61,15.61,0,0,1,2.54,3.65A18.65,18.65,0,0,1,30.22,23.81Zm-10.54-.15a25.32,25.32,0,0,1,1.25-3.35,16.44,16.44,0,0,1,2.74-4.12c.19-.22.19-.33,0-.49a15.21,15.21,0,0,0-3-1.85c-.19-.08-.28-.08-.36.17a24.11,24.11,0,0,0-.92,6c-.05.67.18,1.33.12,2S19.67,23.08,19.68,23.66Zm3.63,2.2c0,.95.82,1.92,1.63,1.88A1.93,1.93,0,0,0,25,23.91,1.87,1.87,0,0,0,23.31,25.86Z"></path></svg></a>
                </div>
                <section className="hero-section">
                    <div className="hero-content">
                        <div className="hero-text">
                            <h1 className="hero-main-title">Transform your Life with</h1>
                            <h2 className="hero-highlight-title">Yoga Psychotherapy</h2>
                            <p className="hero-description">
                                Decode your blind spots and understand yourself beyond diagnostic labels. Work on deeper reasons for problems to find relief in multiple external symptoms.
                            </p>
                            <button className="cta-button"
                                onClick={() => {
                                    const element = document.getElementById('programs-section');
                                    if (element) {
                                        element.scrollIntoView({
                                            behavior: 'smooth',
                                            block: 'start'
                                        });
                                    }
                                }}>View Programs</button>
                        </div>
                        <div className="hero-image">
                            <div className="image-card">
                                <Image
                                    src="/psychotherapy-counselling/hero-bg.png"
                                    alt="Mountain sunset background"
                                    className="hero-bg-img"
                                    width={480}
                                    height={466}
                                    style={{ position: 'absolute' }}
                                />
                                <Image
                                    src="/psychotherapy-counselling/images/psychotherapy-hero.webp"
                                    alt="People meditating on mountain during sunset"
                                    className="hero-img"
                                    width={480}
                                    height={466}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Yoga Psychotherapy Programs Section */}
                <section id="programs-section" className="programs-section ">
                    <div className="programs-header">
                        <h2 className="programs-title">Yoga Psychotherapy Programs</h2>
                        <p className="programs-subtitle">
                            Yogic Counselling offers a unique, holistic approach that integrates ancient wisdom with modern therapeutic techniques.
                        </p>
                    </div>

                    <div className="program-cards-grid" id="programs-section">
                        <div className="program-card-slide">
                            {/* Level 1 Card */}
                            <div className="program-card level-1">
                                <div className="card-header">
                                    <div className="header-top">
                                        <span className="level-tag">Level 1</span>
                                        <div className="price-info">
                                            <span className="current-price">₹41,000</span>
                                            <span className="original-price">₹49000</span>
                                        </div>
                                    </div>
                                    <h3 className="program-title">Certificate Program in Yoga  Psychotherapy</h3>
                                    <p className="program-subtitle">Foundation in Self-Healing & Transformation</p>

                                </div>

                                <div className="modules-list">
                                    <div className="module-item">
                                        <div className="module-details">
                                            <span className="checkmark-icon">
                                                <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M20.7288 9.50865C21.1631 11.6398 20.8536 13.8555 19.852 15.7861C18.8503 17.7167 17.2171 19.2456 15.2247 20.1178C13.2323 20.99 11.001 21.1528 8.90311 20.579C6.80517 20.0053 4.96735 18.7296 3.69611 16.9648C2.42488 15.2 1.79708 13.0528 1.9174 10.8811C2.03773 8.70948 2.89891 6.64471 4.35733 5.03116C5.81575 3.41761 7.78325 2.3528 9.93173 2.01431C12.0802 1.67582 14.2798 2.08411 16.1637 3.17109" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M8.55713 10.4608L11.4097 13.3134L20.9185 3.80469" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span>
                                            <div className="text-content">
                                                <h4 className="module-title">Basic Module <span style={{ color: '#CC4625', fontWeight: '700' }}>(Online)</span> <span className="view-dates-link" onClick={() => { setSelectedModuleUrl('enrollment/swadhyaya-and-emo-energy-reset-basic-online'); setIsModalOpen(true); setSelectedDateIndex(0); }}>View Dates</span></h4>
                                                <p className="module-name">Swadhyaya & Emo-Energy Reset</p>
                                                <p className="module-description">Recoding the Subconscious for Emotional Rebalancing</p>
                                                <p className="module-price">₹19,000 (standalone)</p>
                                            </div>
                                        </div>
                                        <div className="module-actions">
                                            <Link className="book-now-button" href={`${BASE_URL_BOOK_BUTTON}enrollment/swadhyaya-and-emo-energy-reset-basic-online`}>Book Now <span className="arrow-icon">
                                                <svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0.799805 7.46745L7.46647 0.800781M7.46647 0.800781H0.799805M7.46647 0.800781V7.46745" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span></Link>
                                            {/* <p className="module-upcoming-date">Upcoming Date : 1 Nov</p> */}
                                        </div>
                                    </div>

                                    <div className="module-item">
                                        <div className="module-details">
                                            <span className="checkmark-icon">
                                                <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M20.7288 9.50865C21.1631 11.6398 20.8536 13.8555 19.852 15.7861C18.8503 17.7167 17.2171 19.2456 15.2247 20.1178C13.2323 20.99 11.001 21.1528 8.90311 20.579C6.80517 20.0053 4.96735 18.7296 3.69611 16.9648C2.42488 15.2 1.79708 13.0528 1.9174 10.8811C2.03773 8.70948 2.89891 6.64471 4.35733 5.03116C5.81575 3.41761 7.78325 2.3528 9.93173 2.01431C12.0802 1.67582 14.2798 2.08411 16.1637 3.17109" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M8.55713 10.4608L11.4097 13.3134L20.9185 3.80469" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span>
                                            <div className="text-content">
                                                <h4 className="module-title">Advanced Module <span className="view-dates-link" onClick={() => { setSelectedModuleUrl('enrollment/integral-chakra-psychology-advanced-module'); setIsModalOpen(true); setSelectedDateIndex(0); }}>View Dates</span></h4>
                                                <p className="module-name">Integral Chakra Psychology</p>
                                                <p className="module-description">Unlocking Your Highest Potentials</p>
                                                <p className="module-price">₹30,000 (standalone)</p>
                                            </div>
                                        </div>
                                        <div className="module-actions">
                                            <Link className="book-now-button" href={`${BASE_URL_BOOK_BUTTON}enrollment/integral-chakra-psychology-advanced-module`}>Book Now <span className="arrow-icon">
                                                <svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0.799805 7.46745L7.46647 0.800781M7.46647 0.800781H0.799805M7.46647 0.800781V7.46745" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span></Link>
                                            {/* <p className="module-upcoming-date">Upcoming Date : 1 Nov</p> */}
                                        </div>
                                    </div>

                                    <div className="module-item combined-module">
                                        <div className="module-details">
                                            <span className="checkmark-icon">
                                                <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M20.7288 9.50865C21.1631 11.6398 20.8536 13.8555 19.852 15.7861C18.8503 17.7167 17.2171 19.2456 15.2247 20.1178C13.2323 20.99 11.001 21.1528 8.90311 20.579C6.80517 20.0053 4.96735 18.7296 3.69611 16.9648C2.42488 15.2 1.79708 13.0528 1.9174 10.8811C2.03773 8.70948 2.89891 6.64471 4.35733 5.03116C5.81575 3.41761 7.78325 2.3528 9.93173 2.01431C12.0802 1.67582 14.2798 2.08411 16.1637 3.17109" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M8.55713 10.4608L11.4097 13.3134L20.9185 3.80469" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span>
                                            <div className="text-content">
                                                <h4 className="module-title">Basic Module + Advanced Module</h4>
                                                <p className="module-price">₹41,000<span className="original-price">₹49000</span></p>

                                            </div>
                                        </div>
                                        <div className="module-actions">
                                            <Link className="book-now-button" href={`${BASE_URL_BOOK_BUTTON}enrollment/combined-basic-module-advanced-module`}>Book Now <span className="arrow-icon">
                                                <svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0.799805 7.46745L7.46647 0.800781M7.46647 0.800781H0.799805M7.46647 0.800781V7.46745" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span></Link>
                                            {/* <p className="module-upcoming-date">Upcoming Date : 1 Nov</p> */}
                                        </div>
                                    </div>
                                </div>
                                <div className="title-earned">
                                    <div className="title-header">
                                        <span className="title-icon"><svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M14.7176 12.2539L16.1582 20.361C16.1743 20.4565 16.1609 20.5546 16.1198 20.6423C16.0787 20.7299 16.0118 20.8029 15.928 20.8515C15.8443 20.9001 15.7477 20.9219 15.6512 20.9142C15.5547 20.9064 15.4629 20.8693 15.388 20.8079L11.9839 18.253C11.8195 18.1302 11.6199 18.0638 11.4148 18.0638C11.2096 18.0638 11.01 18.1302 10.8457 18.253L7.43585 20.807C7.36104 20.8683 7.26932 20.9053 7.17293 20.9131C7.07654 20.9209 6.98007 20.8991 6.89639 20.8506C6.8127 20.8022 6.74578 20.7293 6.70455 20.6419C6.66333 20.5544 6.64975 20.4564 6.66564 20.361L8.10526 12.2539" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M11.4108 13.3128C14.5617 13.3128 17.116 10.7585 17.116 7.60757C17.116 4.45666 14.5617 1.90234 11.4108 1.90234C8.25988 1.90234 5.70557 4.45666 5.70557 7.60757C5.70557 10.7585 8.25988 13.3128 11.4108 13.3128Z" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                        </span>
                                        <p className="title-text">Title Earned</p>
                                    </div>
                                    <p className="earned-role">Assistant Yoga Psychotherapist</p>
                                    <p className="completion-info">After completing Level 1</p>
                                </div>
                            </div>
                        </div>

                        <div className="program-card-slide">
                            {/* Level 2 Card */}
                            <div className="program-card level-2">
                                <div className="card-header">
                                    <div className="header-top">
                                        <span className="level-tag">Level 1</span>
                                        <div className="price-info">
                                            <span className="current-price">₹43,000</span>

                                            <span className="original-price">₹49000</span>
                                        </div>
                                    </div>
                                    <h3 className="program-title">Certificate Program in Yoga  Psychotherapy</h3>
                                    <p className="program-subtitle">Professional Diploma in Holistic Healing</p>
                                </div>

                                <div className="modules-list">
                                    <div className="module-item">
                                        <div className="module-details">
                                            <span className="checkmark-icon">
                                                <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M20.7288 9.50865C21.1631 11.6398 20.8536 13.8555 19.852 15.7861C18.8503 17.7167 17.2171 19.2456 15.2247 20.1178C13.2323 20.99 11.001 21.1528 8.90311 20.579C6.80517 20.0053 4.96735 18.7296 3.69611 16.9648C2.42488 15.2 1.79708 13.0528 1.9174 10.8811C2.03773 8.70948 2.89891 6.64471 4.35733 5.03116C5.81575 3.41761 7.78325 2.3528 9.93173 2.01431C12.0802 1.67582 14.2798 2.08411 16.1637 3.17109" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M8.55713 10.4608L11.4097 13.3134L20.9185 3.80469" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span>
                                            <div className="text-content">
                                                <h4 className="module-title">Basic Module <span style={{ color: '#CC4625', fontWeight: '700' }}>(Offline)</span> <span className="view-dates-link" onClick={() => { setSelectedModuleUrl('enrollment/swadhyaya-and-emo-energy-reset-basic-offline'); setIsModalOpen(true); setSelectedDateIndex(0); }}>View Dates</span></h4>
                                                <p className="module-name">Swadhyaya & Emo-Energy Reset</p>
                                                <p className="module-description">Recoding the Subconscious for Emotional Rebalancing</p>
                                                <p className="module-price">₹21,000 (standalone)</p>
                                            </div>
                                        </div>
                                        <div className="module-actions">
                                            <Link className="book-now-button" href={`${BASE_URL_BOOK_BUTTON}enrollment/swadhyaya-and-emo-energy-reset-basic-offline`}>Book Now <span className="arrow-icon">
                                                <svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0.799805 7.46745L7.46647 0.800781M7.46647 0.800781H0.799805M7.46647 0.800781V7.46745" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span></Link>
                                        </div>
                                    </div>

                                    <div className="module-item">
                                        <div className="module-details">
                                            <span className="checkmark-icon">
                                                <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M20.7288 9.50865C21.1631 11.6398 20.8536 13.8555 19.852 15.7861C18.8503 17.7167 17.2171 19.2456 15.2247 20.1178C13.2323 20.99 11.001 21.1528 8.90311 20.579C6.80517 20.0053 4.96735 18.7296 3.69611 16.9648C2.42488 15.2 1.79708 13.0528 1.9174 10.8811C2.03773 8.70948 2.89891 6.64471 4.35733 5.03116C5.81575 3.41761 7.78325 2.3528 9.93173 2.01431C12.0802 1.67582 14.2798 2.08411 16.1637 3.17109" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M8.55713 10.4608L11.4097 13.3134L20.9185 3.80469" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span>
                                            <div className="text-content">
                                                <h4 className="module-title">Advanced Module <span className="view-dates-link" onClick={() => { setSelectedModuleUrl('enrollment/integral-chakra-psychology-advanced-module'); setIsModalOpen(true); setSelectedDateIndex(0); }}>View Dates</span></h4>
                                                <p className="module-name">Integral Chakra Psychology</p>
                                                <p className="module-description">Unlocking Your Highest Potentials</p>
                                                <p className="module-price">₹30,000 (standalone)</p>
                                            </div>
                                        </div>
                                        <div className="module-actions">
                                            <Link className="book-now-button" href={`${BASE_URL_BOOK_BUTTON}enrollment/integral-chakra-psychology-advanced-module`}>Book Now <span className="arrow-icon">
                                                <svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0.799805 7.46745L7.46647 0.800781M7.46647 0.800781H0.799805M7.46647 0.800781V7.46745" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span></Link>
                                        </div>
                                    </div>

                                    <div className="module-item combined-module">
                                        <div className="module-details">
                                            <span className="checkmark-icon">
                                                <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M20.7288 9.50865C21.1631 11.6398 20.8536 13.8555 19.852 15.7861C18.8503 17.7167 17.2171 19.2456 15.2247 20.1178C13.2323 20.99 11.001 21.1528 8.90311 20.579C6.80517 20.0053 4.96735 18.7296 3.69611 16.9648C2.42488 15.2 1.79708 13.0528 1.9174 10.8811C2.03773 8.70948 2.89891 6.64471 4.35733 5.03116C5.81575 3.41761 7.78325 2.3528 9.93173 2.01431C12.0802 1.67582 14.2798 2.08411 16.1637 3.17109" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M8.55713 10.4608L11.4097 13.3134L20.9185 3.80469" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span>
                                            <div className="text-content">
                                                <h4 className="module-title">Basic Module + Advanced Module</h4>
                                                <p className="module-price">₹43,000</p>
                                            </div>
                                        </div>
                                        <div className="module-actions">
                                            <Link className="book-now-button" href={`${BASE_URL_BOOK_BUTTON}enrollment/combined-basic-module-advanced-module`}>Book Now <span className="arrow-icon">
                                                <svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0.799805 7.46745L7.46647 0.800781M7.46647 0.800781H0.799805M7.46647 0.800781V7.46745" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span></Link>
                                        </div>
                                    </div>
                                </div>

                                <div className="title-earned">
                                    <div className="title-header">
                                        <span className="title-icon"><svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M14.7176 12.2539L16.1582 20.361C16.1743 20.4565 16.1609 20.5546 16.1198 20.6423C16.0787 20.7299 16.0118 20.8029 15.928 20.8515C15.8443 20.9001 15.7477 20.9219 15.6512 20.9142C15.5547 20.9064 15.4629 20.8693 15.388 20.8079L11.9839 18.253C11.8195 18.1302 11.6199 18.0638 11.4148 18.0638C11.2096 18.0638 11.01 18.1302 10.8457 18.253L7.43585 20.807C7.36104 20.8683 7.26932 20.9053 7.17293 20.9131C7.07654 20.9209 6.98007 20.8991 6.89639 20.8506C6.8127 20.8022 6.74578 20.7293 6.70455 20.6419C6.66333 20.5544 6.64975 20.4564 6.66564 20.361L8.10526 12.2539" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M11.4108 13.3128C14.5617 13.3128 17.116 10.7585 17.116 7.60757C17.116 4.45666 14.5617 1.90234 11.4108 1.90234C8.25988 1.90234 5.70557 4.45666 5.70557 7.60757C5.70557 10.7585 8.25988 13.3128 11.4108 13.3128Z" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                        </span>
                                        <p className="title-text">Title Earned</p>
                                    </div>
                                    <p className="earned-role">Assistant Yoga Psychotherapist</p>
                                    <p className="completion-info">After completing Level 1</p>
                                </div>
                            </div>
                        </div>

                        <div className="program-card-slide">
                            {/* Level 1 & Level 2 Combined Card */}
                            <div className="program-card combined-levels">
                                <div className="card-header">
                                    <div className="header-top">
                                        <span className="level-tag">Level 2</span>
                                        <div className="price-info">
                                            <span className="current-price">₹45,000</span>

                                        </div>
                                    </div>
                                    <p className="module-name">Higher Diploma in Yoga Psychotherapy & Counselling</p>
                                    <p className="program-subtitle">Professional Diploma in Holistic Healing</p>
                                </div>

                                <div className="modules-list">
                                    <div className="module-item combined-module">
                                        <div className="module-details">
                                            <span className="checkmark-icon">
                                                <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M20.7288 9.50865C21.1631 11.6398 20.8536 13.8555 19.852 15.7861C18.8503 17.7167 17.2171 19.2456 15.2247 20.1178C13.2323 20.99 11.001 21.1528 8.90311 20.579C6.80517 20.0053 4.96735 18.7296 3.69611 16.9648C2.42488 15.2 1.79708 13.0528 1.9174 10.8811C2.03773 8.70948 2.89891 6.64471 4.35733 5.03116C5.81575 3.41761 7.78325 2.3528 9.93173 2.01431C12.0802 1.67582 14.2798 2.08411 16.1637 3.17109" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M8.55713 10.4608L11.4097 13.3134L20.9185 3.80469" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span>
                                            <div className="text-content">
                                                <h4 className="module-title">Higher Diploma in Yoga<span className="view-dates-link" onClick={() => { setSelectedModuleUrl('enrollment/higher-diploma-in-yoga-psychotherapy-Counselling'); setIsModalOpen(true); setSelectedDateIndex(3); }}>View Dates</span> Psychotherapy & Counselling </h4>
                                                <p className="module-name">Professional Diploma in Holistic Healing</p>
                                                <p className="module-price">₹45,000</p>
                                            </div>

                                        </div>
                                        <div className="module-actions">
                                            <Link className="book-now-button" href={`${BASE_URL_BOOK_BUTTON}enrollment/higher-diploma-in-yoga-psychotherapy-Counselling`}>Book Now <span className="arrow-icon">
                                                <svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0.799805 7.46745L7.46647 0.800781M7.46647 0.800781H0.799805M7.46647 0.800781V7.46745" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span></Link>
                                        </div>
                                    </div>

                                    <div className="module-item combined-module module_list">
                                        <div className="module-details">
                                            <span className="checkmark-icon">
                                                <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M20.7288 9.50865C21.1631 11.6398 20.8536 13.8555 19.852 15.7861C18.8503 17.7167 17.2171 19.2456 15.2247 20.1178C13.2323 20.99 11.001 21.1528 8.90311 20.579C6.80517 20.0053 4.96735 18.7296 3.69611 16.9648C2.42488 15.2 1.79708 13.0528 1.9174 10.8811C2.03773 8.70948 2.89891 6.64471 4.35733 5.03116C5.81575 3.41761 7.78325 2.3528 9.93173 2.01431C12.0802 1.67582 14.2798 2.08411 16.1637 3.17109" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M8.55713 10.4608L11.4097 13.3134L20.9185 3.80469" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span>
                                            <div className="text-content">
                                                <p className="module-title">Includes all Level 1 modules plus advanced training</p>

                                            </div>

                                        </div>

                                        <div className="module-details">
                                            <span className="checkmark-icon">
                                                <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M20.7288 9.50865C21.1631 11.6398 20.8536 13.8555 19.852 15.7861C18.8503 17.7167 17.2171 19.2456 15.2247 20.1178C13.2323 20.99 11.001 21.1528 8.90311 20.579C6.80517 20.0053 4.96735 18.7296 3.69611 16.9648C2.42488 15.2 1.79708 13.0528 1.9174 10.8811C2.03773 8.70948 2.89891 6.64471 4.35733 5.03116C5.81575 3.41761 7.78325 2.3528 9.93173 2.01431C12.0802 1.67582 14.2798 2.08411 16.1637 3.17109" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M8.55713 10.4608L11.4097 13.3134L20.9185 3.80469" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span>
                                            <div className="text-content">
                                                <p className="module-title">Professional counselling techniques</p>

                                            </div>

                                        </div>

                                        <div className="module-details">
                                            <span className="checkmark-icon">
                                                <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M20.7288 9.50865C21.1631 11.6398 20.8536 13.8555 19.852 15.7861C18.8503 17.7167 17.2171 19.2456 15.2247 20.1178C13.2323 20.99 11.001 21.1528 8.90311 20.579C6.80517 20.0053 4.96735 18.7296 3.69611 16.9648C2.42488 15.2 1.79708 13.0528 1.9174 10.8811C2.03773 8.70948 2.89891 6.64471 4.35733 5.03116C5.81575 3.41761 7.78325 2.3528 9.93173 2.01431C12.0802 1.67582 14.2798 2.08411 16.1637 3.17109" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M8.55713 10.4608L11.4097 13.3134L20.9185 3.80469" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span>
                                            <div className="text-content">
                                                <p className="module-title">Advanced holistic healing methodologies</p>

                                            </div>

                                        </div>

                                        <div className="module-details">
                                            <span className="checkmark-icon">
                                                <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M20.7288 9.50865C21.1631 11.6398 20.8536 13.8555 19.852 15.7861C18.8503 17.7167 17.2171 19.2456 15.2247 20.1178C13.2323 20.99 11.001 21.1528 8.90311 20.579C6.80517 20.0053 4.96735 18.7296 3.69611 16.9648C2.42488 15.2 1.79708 13.0528 1.9174 10.8811C2.03773 8.70948 2.89891 6.64471 4.35733 5.03116C5.81575 3.41761 7.78325 2.3528 9.93173 2.01431C12.0802 1.67582 14.2798 2.08411 16.1637 3.17109" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M8.55713 10.4608L11.4097 13.3134L20.9185 3.80469" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span>
                                            <div className="text-content">
                                                <p className="module-title">Deep mind-body integration practices</p>

                                            </div>

                                        </div>

                                        <div className="module-details">
                                            <span className="checkmark-icon">
                                                <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M20.7288 9.50865C21.1631 11.6398 20.8536 13.8555 19.852 15.7861C18.8503 17.7167 17.2171 19.2456 15.2247 20.1178C13.2323 20.99 11.001 21.1528 8.90311 20.579C6.80517 20.0053 4.96735 18.7296 3.69611 16.9648C2.42488 15.2 1.79708 13.0528 1.9174 10.8811C2.03773 8.70948 2.89891 6.64471 4.35733 5.03116C5.81575 3.41761 7.78325 2.3528 9.93173 2.01431C12.0802 1.67582 14.2798 2.08411 16.1637 3.17109" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M8.55713 10.4608L11.4097 13.3134L20.9185 3.80469" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span>
                                            <div className="text-content">
                                                <p className="module-title">Case-based experiential learning sessions</p>

                                            </div>

                                        </div>

                                        <div className="module-details">
                                            <span className="checkmark-icon">
                                                <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M20.7288 9.50865C21.1631 11.6398 20.8536 13.8555 19.852 15.7861C18.8503 17.7167 17.2171 19.2456 15.2247 20.1178C13.2323 20.99 11.001 21.1528 8.90311 20.579C6.80517 20.0053 4.96735 18.7296 3.69611 16.9648C2.42488 15.2 1.79708 13.0528 1.9174 10.8811C2.03773 8.70948 2.89891 6.64471 4.35733 5.03116C5.81575 3.41761 7.78325 2.3528 9.93173 2.01431C12.0802 1.67582 14.2798 2.08411 16.1637 3.17109" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M8.55713 10.4608L11.4097 13.3134L20.9185 3.80469" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span>
                                            <div className="text-content">
                                                <p className="module-title">Certification in advanced holistic therapy</p>

                                            </div>

                                        </div>



                                    </div>
                                </div>
                                <br></br>
                                <div className="title-earned">
                                    <div className="title-header">
                                        <span className="title-icon"><svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M14.7176 12.2539L16.1582 20.361C16.1743 20.4565 16.1609 20.5546 16.1198 20.6423C16.0787 20.7299 16.0118 20.8029 15.928 20.8515C15.8443 20.9001 15.7477 20.9219 15.6512 20.9142C15.5547 20.9064 15.4629 20.8693 15.388 20.8079L11.9839 18.253C11.8195 18.1302 11.6199 18.0638 11.4148 18.0638C11.2096 18.0638 11.01 18.1302 10.8457 18.253L7.43585 20.807C7.36104 20.8683 7.26932 20.9053 7.17293 20.9131C7.07654 20.9209 6.98007 20.8991 6.89639 20.8506C6.8127 20.8022 6.74578 20.7293 6.70455 20.6419C6.66333 20.5544 6.64975 20.4564 6.66564 20.361L8.10526 12.2539" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M11.4108 13.3128C14.5617 13.3128 17.116 10.7585 17.116 7.60757C17.116 4.45666 14.5617 1.90234 11.4108 1.90234C8.25988 1.90234 5.70557 4.45666 5.70557 7.60757C5.70557 10.7585 8.25988 13.3128 11.4108 13.3128Z" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                        </span>
                                        <p className="title-text">Title Earned</p>
                                    </div>
                                    <p className="earned-role">Certified Yoga Psychotherapist</p>
                                    <p className="completion-info">After completing Levels 1 & 2</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="combined-programs-banner">
                    <div className="combined-program-card">
                        <div className="card-header-banner">
                            <div className="header-top">
                                <span className="level-tag">Level 1 & Level 2</span>
                                <div className="price-info">
                                    <span className="current-price">₹81,000</span>
                                    <span className="original-price">₹94000</span>
                                </div>
                            </div>
                            <h3 className="program-title">Combined Level 1 <span style={{ color: '#CC4625' }}>(Online)</span> & Level 2 Programs</h3>
                        </div>

                        <div className="white-box-content">
                            <div className="module-details">
                                <span className="checkmark-icon">
                                    <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M20.7288 9.50865C21.1631 11.6398 20.8536 13.8555 19.852 15.7861C18.8503 17.7167 17.2171 19.2456 15.2247 20.1178C13.2323 20.99 11.001 21.1528 8.90311 20.579C6.80517 20.0053 4.96735 18.7296 3.69611 16.9648C2.42488 15.2 1.79708 13.0528 1.9174 10.8811C2.03773 8.70948 2.89891 6.64471 4.35733 5.03116C5.81575 3.41761 7.78325 2.3528 9.93173 2.01431C12.0802 1.67582 14.2798 2.08411 16.1637 3.17109" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M8.55713 10.4608L11.4097 13.3134L20.9185 3.80469" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </span>
                                <div className="text-content">
                                    <h4 className="module-name">Combined Module</h4>
                                    <p className="module-description">Certificate Program in Yoga Psychotherapy (Level 1) + Higher Diploma in Yoga Psychotherapy & Counselling</p>
                                </div>
                            </div>
                            <div className="module-actions">
                                <Link className="book-now-button" href={`${BASE_URL_BOOK_BUTTON}enrollment/level-1-and-level-2-combined-online`}>
                                    Book Now
                                    <span className="arrow-icon">
                                        <svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M0.799805 7.46745L7.46647 0.800781M7.46647 0.800781H0.799805M7.46647 0.800781V7.46745" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="combined-programs-banner">
                    <div className="combined-program-card">
                        <div className="card-header-banner">
                            <div className="header-top">
                                <span className="level-tag">Level 1 & Level 2</span>
                                <div className="price-info">
                                    <span className="current-price">₹83,000</span>
                                    <span className="original-price">₹96000</span>
                                </div>
                            </div>
                            <h3 className="program-title">Combined Level 1 <span style={{ color: '#CC4625' }}>(Offline)</span> & Level 2 Programs</h3>
                        </div>

                        <div className="white-box-content">
                            <div className="module-details">
                                <span className="checkmark-icon">
                                    <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M20.7288 9.50865C21.1631 11.6398 20.8536 13.8555 19.852 15.7861C18.8503 17.7167 17.2171 19.2456 15.2247 20.1178C13.2323 20.99 11.001 21.1528 8.90311 20.579C6.80517 20.0053 4.96735 18.7296 3.69611 16.9648C2.42488 15.2 1.79708 13.0528 1.9174 10.8811C2.03773 8.70948 2.89891 6.64471 4.35733 5.03116C5.81575 3.41761 7.78325 2.3528 9.93173 2.01431C12.0802 1.67582 14.2798 2.08411 16.1637 3.17109" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M8.55713 10.4608L11.4097 13.3134L20.9185 3.80469" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </span>
                                <div className="text-content">
                                    <h4 className="module-name">Combined Module</h4>
                                    <p className="module-description">Certificate Program in Yoga Psychotherapy (Level 1) + Higher Diploma in Yoga Psychotherapy & Counselling</p>
                                </div>
                            </div>
                            <div className="module-actions">
                                <Link className="book-now-button" href={`${BASE_URL_BOOK_BUTTON}enrollment/level-1-and-level-2-combined-offline`}>
                                    Book Now
                                    <span className="arrow-icon">
                                        <svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M0.799805 7.46745L7.46647 0.800781M7.46647 0.800781H0.799805M7.46647 0.800781V7.46745" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </span>
                                </Link>
                            </div>

                        </div>

                        <div className="white-box-content" style={{ paddingTop: '0px' }}>
                            <p className="module-description" style={{ fontSize: "16px", color: "#000000", paddingTop: '0px' }}>Dates are tentative.</p>
                        </div>
                    </div>
                </section>

                {/* Why Choose Our Programs Section */}
                <section className="why-choose-section">
                    <div className="why-choose-container">
                        <h2 className="why-choose-title">Why Choose Our Yoga Psychotherapy Programs?</h2>

                        <div className="features-grid">
                            <div className="feature-card">
                                <div className="feature-icon">
                                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M23.9985 31.5V28.5C23.9985 26.9087 23.3664 25.3826 22.2412 24.2574C21.116 23.1321 19.5898 22.5 17.9985 22.5H8.99854C7.40724 22.5 5.88111 23.1321 4.75589 24.2574C3.63068 25.3826 2.99854 26.9087 2.99854 28.5V31.5" stroke="#CA4625" strokeWidth="3.04279" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M24 4.69141C25.2866 5.02496 26.4261 5.7763 27.2395 6.8275C28.0529 7.8787 28.4943 9.17024 28.4943 10.4994C28.4943 11.8286 28.0529 13.1201 27.2395 14.1713C26.4261 15.2225 25.2866 15.9739 24 16.3074" stroke="#CA4625" strokeWidth="3.04279" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M33 31.5003V28.5003C32.999 27.1709 32.5565 25.8795 31.742 24.8288C30.9276 23.7781 29.7872 23.0277 28.5 22.6953" stroke="#CA4625" strokeWidth="3.04279" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M13.4985 16.5C16.8122 16.5 19.4985 13.8137 19.4985 10.5C19.4985 7.18629 16.8122 4.5 13.4985 4.5C10.1848 4.5 7.49854 7.18629 7.49854 10.5C7.49854 13.8137 10.1848 16.5 13.4985 16.5Z" stroke="#CA4625" strokeWidth="3.04279" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>

                                </div>
                                <h3 className="feature-title">Individual Focus</h3>
                                <p className="feature-description">Focus on the individual rather than diagnostic labels</p>
                            </div>

                            <div className="feature-card">
                                <div className="feature-icon">
                                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M32.7014 15.0012C33.3864 18.3632 32.8982 21.8583 31.3182 24.9039C29.7381 27.9495 27.1617 30.3613 24.0187 31.7372C20.8756 33.1131 17.3558 33.3699 14.0464 32.4648C10.7369 31.5596 7.83769 29.5473 5.83232 26.7633C3.82695 23.9794 2.83659 20.5921 3.0264 17.1663C3.21621 13.7405 4.57472 10.4833 6.87538 7.93796C9.17604 5.39258 12.2798 3.71285 15.669 3.17889C19.0582 2.64492 22.5281 3.289 25.4999 5.0037" stroke="#CA4625" strokeWidth="3.04279" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M13.5 16.5L18 21L33 6" stroke="#CA4625" strokeWidth="3.04279" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <h3 className="feature-title">Root Cause Analysis</h3>
                                <p className="feature-description">Identify deeper reasons for multiple external problems</p>
                            </div>

                            <div className="feature-card">
                                <div className="feature-icon">
                                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M18.0005 9V18L24.0005 21" stroke="#CA4625" strokeWidth="3.04279" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M17.9995 33C26.2838 33 32.9995 26.2843 32.9995 18C32.9995 9.71573 26.2838 3 17.9995 3C9.71524 3 2.99951 9.71573 2.99951 18C2.99951 26.2843 9.71524 33 17.9995 33Z" stroke="#CA4625" strokeWidth="3.04279" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <h3 className="feature-title">Simplified Healing</h3>
                                <p className="feature-description">Apply fewer techniques for multiple external issues</p>
                            </div>

                            <div className="feature-card">
                                <div className="feature-icon">
                                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M23.2161 19.3359L25.4886 32.1249C25.5141 32.2755 25.4929 32.4303 25.428 32.5686C25.3632 32.7068 25.2576 32.822 25.1255 32.8986C24.9934 32.9753 24.841 33.0098 24.6888 32.9975C24.5366 32.9852 24.3917 32.9268 24.2736 32.8299L18.9036 28.7994C18.6444 28.6058 18.3294 28.5011 18.0059 28.5011C17.6823 28.5011 17.3673 28.6058 17.1081 28.7994L11.7291 32.8284C11.6111 32.9251 11.4664 32.9835 11.3143 32.9958C11.1623 33.008 11.0101 32.9737 10.8781 32.8972C10.7461 32.8208 10.6405 32.7059 10.5755 32.5679C10.5104 32.43 10.489 32.2754 10.5141 32.1249L12.7851 19.3359" stroke="#CA4625" strokeWidth="3.04279" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M18.001 21C22.9715 21 27.001 16.9706 27.001 12C27.001 7.02944 22.9715 3 18.001 3C13.0304 3 9.00098 7.02944 9.00098 12C9.00098 16.9706 13.0304 21 18.001 21Z" stroke="#CA4625" strokeWidth="3.04279" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <h3 className="feature-title">Holistic Approach</h3>
                                <p className="feature-description">Works for both psychological and medical health issues</p>
                            </div>
                        </div>
                    </div>
                </section>



                {/* Program Modules & Curriculum Section */}
                <section className="curriculum-section">
                    <div className="curriculum-container">
                        <h2 className="curriculum-title">Program Modules & Curriculum</h2>
                        <p className="curriculum-subtitle">
                            Comprehensive modules designed to take you from foundational understanding to advanced practice in yoga psychotherapy.
                        </p>

                        <div className="curriculum-tabs">
                            <div className="tab-container">
                                <button
                                    className={`tab-button ${activeTab === 'basic' ? 'active' : ''}`}
                                    onClick={() => handleTabClick('basic')}
                                >
                                    Level 1 - Basic Module
                                </button>
                                <button
                                    className={`tab-button ${activeTab === 'advanced' ? 'active' : ''}`}
                                    onClick={() => handleTabClick('advanced')}
                                >
                                    Level 1 - Advanced Module
                                </button>
                                <button
                                    className={`tab-button ${activeTab === 'diploma' ? 'active' : ''}`}
                                    onClick={() => handleTabClick('diploma')}
                                >
                                    Level 2- Higher Diploma
                                </button>
                                <div className="tab-indicator"></div>
                            </div>
                        </div>

                        <div className="module-detail-card">
                            <div className="module-header">
                                <div className="module-title-section">
                                    <h3 className="module-title">{currentModule.title}</h3>
                                    <p className="module-subtitle">{currentModule.subtitle}</p>
                                </div>
                                <span className="module-tag">{currentModule.tag}</span>
                            </div>

                            <div className="module-info-row">
                                <div className="info-item">
                                    <div className="info-icon">
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M10 5.83203V17.4987" stroke="#CA4625" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M2.49984 15C2.27882 15 2.06686 14.9122 1.91058 14.7559C1.7543 14.5996 1.6665 14.3877 1.6665 14.1667V3.33333C1.6665 3.11232 1.7543 2.90036 1.91058 2.74408C2.06686 2.5878 2.27882 2.5 2.49984 2.5H6.6665C7.55056 2.5 8.39841 2.85119 9.02353 3.47631C9.64865 4.10143 9.99984 4.94928 9.99984 5.83333C9.99984 4.94928 10.351 4.10143 10.9761 3.47631C11.6013 2.85119 12.4491 2.5 13.3332 2.5H17.4998C17.7209 2.5 17.9328 2.5878 18.0891 2.74408C18.2454 2.90036 18.3332 3.11232 18.3332 3.33333V14.1667C18.3332 14.3877 18.2454 14.5996 18.0891 14.7559C17.9328 14.9122 17.7209 15 17.4998 15H12.4998C11.8368 15 11.2009 15.2634 10.7321 15.7322C10.2632 16.2011 9.99984 16.837 9.99984 17.5C9.99984 16.837 9.73645 16.2011 9.2676 15.7322C8.79876 15.2634 8.16288 15 7.49984 15H2.49984Z" stroke="#CA4625" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <span className="info-text">
                                        <span className="info-label">Duration:</span> {currentModule.duration}
                                    </span>
                                </div>

                                <div className="info-item">
                                    <div className="info-icon">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <circle cx="12" cy="12" r="10" stroke="#CA4625" strokeWidth="2" />
                                            <polyline points="12,6 12,12 16,14" stroke="#CA4625" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <span className="info-text">
                                        <span className="info-label">Sessions:</span> {currentModule.sessions}
                                    </span>
                                </div>

                                <div className="info-item">
                                    <div className="info-icon">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="#CA4625" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            <circle cx="9" cy="7" r="4" stroke="#CA4625" strokeWidth="2" />
                                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" stroke="#CA4625" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M16 3.13a4 4 0 0 1 0 7.75" stroke="#CA4625" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <span className="info-text">
                                        <span className="info-label">Format:</span> {currentModule.format}
                                    </span>
                                </div>
                            </div>

                            <div className="module-description">
                                {currentModule.description.map((paragraph, index) => (
                                    <p key={index}>{paragraph}</p>
                                ))}
                            </div>

                            <div className="syllabus-section">
                                <div className="syllabus-header">
                                    <div className="syllabus-icon">
                                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M13.6929 7.98828V23.9629" stroke="#CA4625" strokeWidth="2.28209" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M3.42376 20.5376C3.12114 20.5376 2.83091 20.4173 2.61692 20.2034C2.40293 19.9894 2.28271 19.6991 2.28271 19.3965V4.56292C2.28271 4.2603 2.40293 3.97007 2.61692 3.75608C2.83091 3.54209 3.12114 3.42188 3.42376 3.42188H9.12899C10.3395 3.42188 11.5004 3.90274 12.3564 4.75869C13.2123 5.61464 13.6932 6.77556 13.6932 7.98606C13.6932 6.77556 14.174 5.61464 15.03 4.75869C15.8859 3.90274 17.0469 3.42188 18.2574 3.42188H23.9626C24.2652 3.42188 24.5554 3.54209 24.7694 3.75608C24.9834 3.97007 25.1036 4.2603 25.1036 4.56292V19.3965C25.1036 19.6991 24.9834 19.9894 24.7694 20.2034C24.5554 20.4173 24.2652 20.5376 23.9626 20.5376H17.1163C16.2084 20.5376 15.3378 20.8982 14.6958 21.5402C14.0538 22.1821 13.6932 23.0528 13.6932 23.9607C13.6932 23.0528 13.3325 22.1821 12.6906 21.5402C12.0486 20.8982 11.1779 20.5376 10.27 20.5376H3.42376Z" stroke="#CA4625" strokeWidth="2.28209" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <h4 className="syllabus-title">Complete {currentModule.tag} Syllabus</h4>
                                </div>

                                <div className="syllabus-grid">
                                    <div className="syllabus-column">
                                        {currentModule.syllabus.slice(0, Math.ceil(currentModule.syllabus.length / 2)).map((item, index) => (
                                            <div key={index} className="syllabus-item">
                                                <span className="checkmark"><svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <g clipPath="url(#clip0_1040_5828)">
                                                        <path d="M20.7308 9.50865C21.165 11.6398 20.8555 13.8555 19.8539 15.7861C18.8523 17.7167 17.2191 19.2456 15.2267 20.1178C13.2342 20.99 11.003 21.1528 8.90506 20.579C6.80713 20.0053 4.9693 18.7296 3.69807 16.9648C2.42683 15.2 1.79903 13.0528 1.91935 10.8811C2.03968 8.70948 2.90086 6.64471 4.35928 5.03116C5.8177 3.41761 7.7852 2.3528 9.93368 2.01431C12.0822 1.67582 14.2817 2.08411 16.1656 3.17109" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                        <path d="M8.55811 10.4608L11.4107 13.3134L20.9194 3.80469" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                    </g>
                                                    <defs>
                                                        <clipPath id="clip0_1040_5828">
                                                            <rect width="22.8209" height="22.8209" fill="white" />
                                                        </clipPath>
                                                    </defs>
                                                </svg>
                                                </span>
                                                <div className="syllabus-content">
                                                    <h5 className="syllabus-item-title">{item.title}</h5>
                                                    <p className="syllabus-item-desc">{item.desc}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="syllabus-column">
                                        {currentModule.syllabus.slice(Math.ceil(currentModule.syllabus.length / 2)).map((item, index) => (
                                            <div key={index} className="syllabus-item">
                                                <span className="checkmark"><svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <g clipPath="url(#clip0_1040_5828)">
                                                        <path d="M20.7308 9.50865C21.165 11.6398 20.8555 13.8555 19.8539 15.7861C18.8523 17.7167 17.2191 19.2456 15.2267 20.1178C13.2342 20.99 11.003 21.1528 8.90506 20.579C6.80713 20.0053 4.9693 18.7296 3.69807 16.9648C2.42683 15.2 1.79903 13.0528 1.91935 10.8811C2.03968 8.70948 2.90086 6.64471 4.35928 5.03116C5.8177 3.41761 7.7852 2.3528 9.93368 2.01431C12.0822 1.67582 14.2817 2.08411 16.1656 3.17109" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                        <path d="M8.55811 10.4608L11.4107 13.3134L20.9194 3.80469" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                    </g>
                                                    <defs>
                                                        <clipPath id="clip0_1040_5828">
                                                            <rect width="22.8209" height="22.8209" fill="white" />
                                                        </clipPath>
                                                    </defs>
                                                </svg>
                                                </span>
                                                <div className="syllabus-content">
                                                    <h5 className="syllabus-item-title">{item.title}</h5>
                                                    <p className="syllabus-item-desc">{item.desc}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="module-footer">
                                <div className="module-price">{currentModule.price}</div>
                                <Link className="book-now-button" href={`${BASE_URL_BOOK_BUTTON}enrollment/${currentModule.url}`}>
                                    Book Now
                                    <span className="arrow-icon"> <svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M0.799805 7.46745L7.46647 0.800781M7.46647 0.800781H0.799805M7.46647 0.800781V7.46745" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg></span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>


                {/* How Psychotherapy At TYI Works Section */}
                <section className="how-it-works-section">
                    <div className="how-it-works-container">
                        <div className="section-header">
                            <h2 className="section-title">How Psychotherapy At TYI Works</h2>
                            <p className="section-subtitle">
                                Comprehensive training schedule designed to accommodate working professionals with flexible morning and evening sessions.
                            </p>
                        </div>

                        <div className="slider-container">
                            <div className="slider-wrapper">
                                <div
                                    className="slider-track"
                                    style={{ transform: `translateX(-${currentSlide * (slideWidth * 2)}%)` }}
                                >
                                    {sliderData.map((slide, index) => (
                                        <div
                                            key={slide.id}
                                            className="slide"
                                            // style={{ width: `${slideWidth}%` }}
                                            style={{ width: isDesktop ? '33.5%' : `${slideWidth}%` }}

                                        >
                                            <div className="slide-card">
                                                <div className="card-image">
                                                    <Image
                                                        src={slide.image}
                                                        alt={slide.title}
                                                        className="slide-img"
                                                        width={400}
                                                        height={180}
                                                    />
                                                </div>
                                                <div className="card-content">
                                                    <h3 className="card-title">{slide.title}</h3>
                                                    <p className="card-description">{slide.description}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="pagination-dots">
                                {Array.from({ length: maxSlides }, (_, index) => (
                                    <button
                                        key={index}
                                        className={`pagination-dot ${index === currentSlide ? 'active' : ''}`}
                                        onClick={() => handleSlideChange(index)}
                                        aria-label={`Go to slide group ${index + 1}`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Still Have Questions Section */}
                <section className="questions-section">
                    <div className="questions-container">
                        <div className="questions-header">
                            <h2 className="questions-title">Still Have Questions?</h2>
                            <p className="questions-description">
                                Our friendly team is here to help you plan the perfect retreat experience. Get in touch for personalized guidance and support.
                            </p>
                        </div>

                        <div className="divider-line"></div>

                        <div className="contact-buttons">
                            <a href="tel:+917738155500" className="contact-button call-button">
                                <div className="button-icon">
                                    <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M11.052 13.4065C11.2299 13.4882 11.4303 13.5068 11.6202 13.4594C11.8101 13.412 11.9781 13.3013 12.0967 13.1455L12.4025 12.745C12.5629 12.5311 12.771 12.3575 13.0102 12.2379C13.2494 12.1183 13.5131 12.056 13.7805 12.056H16.3644C16.8212 12.056 17.2593 12.2375 17.5824 12.5605C17.9054 12.8836 18.0869 13.3217 18.0869 13.7786V16.3624C18.0869 16.8193 17.9054 17.2574 17.5824 17.5804C17.2593 17.9035 16.8212 18.085 16.3644 18.085C12.2527 18.085 8.30944 16.4516 5.40206 13.5442C2.49468 10.6368 0.861328 6.69359 0.861328 2.58193C0.861328 2.12508 1.04281 1.68694 1.36585 1.3639C1.6889 1.04086 2.12704 0.859375 2.58389 0.859375H5.16773C5.62458 0.859375 6.06272 1.04086 6.38576 1.3639C6.7088 1.68694 6.89028 2.12508 6.89028 2.58193V5.16577C6.89028 5.43319 6.82802 5.69694 6.70843 5.93612C6.58884 6.17531 6.4152 6.38337 6.20126 6.54382L5.79818 6.84613C5.64006 6.96686 5.52862 7.13861 5.48277 7.33219C5.43693 7.52578 5.45951 7.72926 5.54669 7.90809C6.72378 10.2989 8.65972 12.2324 11.052 13.4065Z" stroke="white" strokeWidth="1.72256" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <span className="button-text"><b>Call us:</b> +91 7738155500</span>
                            </a>

                            <a href="tel:+918369667701" className="contact-button call-button">
                                <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M11.052 13.4065C11.2299 13.4882 11.4303 13.5068 11.6202 13.4594C11.8101 13.412 11.9781 13.3013 12.0967 13.1455L12.4025 12.745C12.5629 12.5311 12.771 12.3575 13.0102 12.2379C13.2494 12.1183 13.5131 12.056 13.7805 12.056H16.3644C16.8212 12.056 17.2593 12.2375 17.5824 12.5605C17.9054 12.8836 18.0869 13.3217 18.0869 13.7786V16.3624C18.0869 16.8193 17.9054 17.2574 17.5824 17.5804C17.2593 17.9035 16.8212 18.085 16.3644 18.085C12.2527 18.085 8.30944 16.4516 5.40206 13.5442C2.49468 10.6368 0.861328 6.69359 0.861328 2.58193C0.861328 2.12508 1.04281 1.68694 1.36585 1.3639C1.6889 1.04086 2.12704 0.859375 2.58389 0.859375H5.16773C5.62458 0.859375 6.06272 1.04086 6.38576 1.3639C6.7088 1.68694 6.89028 2.12508 6.89028 2.58193V5.16577C6.89028 5.43319 6.82802 5.69694 6.70843 5.93612C6.58884 6.17531 6.4152 6.38337 6.20126 6.54382L5.79818 6.84613C5.64006 6.96686 5.52862 7.13861 5.48277 7.33219C5.43693 7.52578 5.45951 7.72926 5.54669 7.90809C6.72378 10.2989 8.65972 12.2324 11.052 13.4065Z" stroke="white" stroke-width="1.72256" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                                Call us: +918369667701
                            </a>

                            <a href="mailto:info@theyogainstitute.org" className="contact-button email-button">
                                <div className="button-icon">
                                    <svg width="21" height="15" viewBox="0 0 21 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M18.8533 0H1.8167C0.812953 0 0 0.817999 0 1.8167V12.7169C0 13.7215 0.818928 14.5336 1.8167 14.5336H18.8533C19.8486 14.5336 20.67 13.725 20.67 12.7169V1.8167C20.67 0.819775 19.8603 0 18.8533 0ZM18.5989 1.21113L11.6196 8.15363C11.2765 8.49678 10.8203 8.68572 10.335 8.68572C9.84974 8.68572 9.39355 8.49674 9.04926 8.1525L2.07112 1.21113H18.5989ZM1.21113 12.4704V2.06397L6.44476 7.27003L1.21113 12.4704ZM2.07188 13.3225L7.30345 8.12416L8.194 9.01002C8.7659 9.58192 9.52625 9.89685 10.335 9.89685C11.1438 9.89685 11.9041 9.58192 12.4749 9.01115L13.3665 8.12416L18.5981 13.3225H2.07188ZM19.4589 12.4704L14.2252 7.27003L19.4589 2.06397V12.4704Z" fill="#CA4625" />
                                    </svg>

                                </div>
                                <span className="button-text"><b>Email:</b> info@theyogainstitute.org</span>
                            </a>
                        </div>
                    </div>
                </section>

                {isModalOpen && (
                    <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h3 className="modal-title">Upcoming Dates</h3>
                                <button className="close-button" onClick={() => setIsModalOpen(false)}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M18 6L6 18M6 6L18 18" stroke="#101828" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                            </div>
                            <div className="dates-grid">
                                {upcomingDates.map((item, index) => (
                                    <div 
                                        key={index} 
                                        className={`date-card ${selectedDateIndex === index ? 'active' : ''}`}
                                        onClick={() => setSelectedDateIndex(index)}
                                    >
                                        <div className="date-info">
                                            <div className="icon">
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M15.8333 3.33333H4.16667C3.24619 3.33333 2.5 4.07953 2.5 5V16.6667C2.5 17.5871 3.24619 18.3333 4.16667 18.3333H15.8333C16.7538 18.3333 17.5 17.5871 17.5 16.6667V5C17.5 4.07953 16.7538 3.33333 15.8333 3.33333Z" stroke="#888888" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M13.3335 1.66667V5M6.66683 1.66667V5M2.5 8.33333H17.5" stroke="#888888" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                    <rect x="5.8335" y="11.6667" width="1.66667" height="1.66667" rx="0.5" stroke="#888888" strokeWidth="1.5" />
                                                    <rect x="9.1665" y="11.6667" width="1.66667" height="1.66667" rx="0.5" stroke="#888888" strokeWidth="1.5" />
                                                    <rect x="12.5" y="11.6667" width="1.66667" height="1.66667" rx="0.5" stroke="#888888" strokeWidth="1.5" />
                                                </svg>
                                            </div>
                                            <span className="text">{item.date}</span>
                                        </div>
                                        <div className="mode-info">
                                            <div className="icon">
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M2.5 17.5H17.5M4.16667 17.5V5.83333C4.16667 5.39131 4.34226 4.96738 4.65482 4.65482C4.96738 4.34226 5.39131 4.16667 5.83333 4.16667H14.1667C14.6087 4.16667 15.0326 4.34226 15.3452 4.65482C15.6577 4.96738 15.8333 5.39131 15.8333 5.83333V17.5M7.5 7.5H8.33333M7.5 10.8333H8.33333M7.5 14.1667H8.33333M11.6667 7.5H12.5M11.6667 10.8333H12.5M11.6667 14.1667H12.5" stroke="#888888" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </div>
                                            <span className="text">{item.mode}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="modal-footer">
                                <button className="enroll-button" onClick={() => window.open(`${BASE_URL_BOOK_BUTTON}${selectedModuleUrl}`, '_blank')}>
                                    Enroll Course
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M4.1665 10H15.8332M15.8332 10L10.8332 5M15.8332 10L10.8332 15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    )
}

