'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Footer from '@/components/Footer'
import './styles.scss'
import Link from 'next/link'
import { BASE_URL_LOGO, BASE_URL_BOOK_BUTTON } from '@/lib/endpoints'

export default function CounsellingDetail() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [openFAQ, setOpenFAQ] = useState<number | null>(null);
    const [isDesktop, setIsDesktop] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsDesktop(window.innerWidth > 768);
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleSlideChange = (slideIndex: number) => {
        setCurrentSlide(slideIndex);
    };

    const handleFAQToggle = (index: number) => {
        setOpenFAQ(openFAQ === index ? null : index);
    };

    const faqData = [
        {
            question: "What is Yoga Psychotherapy Program (YPtP)? Why should we register for the entire program, when have the facility to complete it step-wise as Module 1 and 2?",
            answer: `The Yoga Psychology Programs have been designed in a way so that the participant is taken to a step-wise increasing level of self-awareness, mainly as a process of learning. Here, participants have the option to attend the two modules at their own leisure or time availability; which is often necessary.
However, there are cases where the participant would be suffering from severe anxiety, depression or other related health issues such as diabetes, hypertension, hypothyroidism, auto-immune conditions, etc. The participants desire to overcome these maladies is strong, but in such cases, it is important that they complete the entire curriculum to complete the process of self-healing. But often, getting busy in other commitments, the participants duty towards oneself takes a back seat and the healing remains incomplete.
Registering for the entire Yoga Psychotherapy Program is a responsible commitment that the participant takes to fulfill the duties towards oneself.`
        },
        {
            question: "Is there any difference between the content of Yoga Psychotherapy Program for those who are attending it for the certification or for therapy?",
            answer: `NO. the content will be the same. The only difference will be with regards to the commitment towards the training program and the yoga practice sessions which have to be done simultaneously.`
        },
        {
            question: "Will I be able to join level 2 after Yoga Psychotherapy Program?",
            answer: `YES. All participants who have successfully completed the Yoga Psychotherapy program will be eligible to join the Level 2 (Higher Diploma in Yoga Psychotherapy & Counselling). The other eligibility, with regards to the Yoga TTC Certification also remains the same, for receiving the level 3 certificate.`
        },
        {
            question: "Is Yoga Psychotherapy Program a certificate course?",
            answer: `Yes. Participants will be receiving a certificate with the title of 'Assistant Yoga Psychotherapist' after successful completion of the Yoga Psychotherapy Program that includes; Module 1 (Swadhyaya & Emo-Energy Reset) and Module 2 (Integral Chakra Psychology).`
        },
        {
            question: "Will the entire course be done online?",
            answer: `YES. The present Yoga Psychotherapy Curriculum is being majorly conducted online to enable participants from abroad to attend the same. The offline batch if scheduled will be announced as and then.
Those interested in attending offline 5-day (on campus) batch can let us know regarding the same. Please click here to know about your interest to attend the offline batch.
If you are interested in organizing the Module 1 sessions at your venue, or your organisation (minimum 20 participants), please click here.`
        },
        {
            question: "Are there any assignments/HW to be done in these courses?",
            answer: `YES. Assignments necessary for the learning process and introspection will be given to the participants during the course of the program.`
        },
        {
            question: "What if miss a session in any course in between? What then?",
            answer: `100% attendance is compulsory for the Module 1 program. If the participant misses out any day, they will have to attend the next batch by paying 50% fees. They will also not be able to attend the module 2 program till they have completed the previous program.
Minimum 80% attendance is compulsory for the Module 2 & Level II program. Days 1-2-3 are however compulsory for these 2 programs since an introduction to the concept of will be given in these sessions.`
        },
        {
            question: "What is the minimum attendance requirement for certificate?",
            answer: `Mentioned above.`
        },
        {
            question: "Is there any pre-requisite for Yoga Psychotherapy Program?",
            answer: `No, there is no pre-requisite to join the Yoga Psychotherapy Program. However, to receive the certification for module 1, you need to be minimum 10th pass.`
        },
        {
            question: "I have done the Emo-Energy Reset/ Swadhyaya (or both) program before? Do I now have to attend the entire Program now, or will I be allowed to attend only what I have missed earlier",
            answer: `You will be allowed to attend only the program that you have not attended earlier. Please connect to our coordinator for further guidance on +91 8369667701`
        },
        {
            question: "I have already done Swadhyay and Emo? Can I do Level 2 in Yoga Psychotherapy Curriculum? If yes how do I pay as there is one link of 33,000rs?",
            answer: `The registration link only for Module 2 (Integral Chakra Psychology) will be provided on request only to those who have successfully completed the Module 1 (Emo-Energy Reset & Swadhyaya) earlier – within a period of 12 months (from the last program). Please connect with our coordinator on +91 8369667701 to receive this registration link.`
        },
        {
            question: "Do you conduct the Yoga Psychotherapy Programs in any other languages?",
            answer: `As of now we are conducting the programs in English.
The Swadhyaya program however, can as of now be also conducted in other Indian languages – Hindi & Marathi
The Emo-Energy Reset Workshop can be conducted in Italian and German language.
If you would want any of these two programs to be conducted in a language of your choice, please do let us know. The programs will be organised only if there are sufficient numbers of participants for the same (min. 15).
To enquire for the same please click here.`
        }
    ];

    const sliderData = [
        {
            id: 1,
            title: "Assessment & Dialogue",
            description: "Each session begins with a detailed assessment and open conversation to identify life challenges, emotional states, and personal growth needs.",
            image: "https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-1_4.png"
        },
        {
            id: 2,
            title: "Mind–Body–Energy Alignment",
            description: "Yogic techniques like breathwork, meditation, and focused introspection help restore balance across the physical, emotional, and mental dimensions.",
            image: "https://ecom-oss-bucket-prod.s3.ap-south-1.amazonaws.com/PG-image/untitled-2_12qa24908fb-c889-490f-936b-383c9539fd99.png"
        },
        {
            id: 3,
            title: "Action Plan for Change",
            description: "Clients receive practical tools, self-reflection exercises, and lifestyle suggestions to continue their progress independently and sustain inner stability.",
            image: "https://ecom-oss-bucket-prod.s3.ap-south-1.amazonaws.com/PG-image/untitled-2_12125da569e-baae-49a0-95e7-88dadab8dfdd.png"
        },
        // {
        //     id: 4,
        //     title: "Integration & Maintenance",
        //     description: "Learn practical techniques and strategies to maintain your progress and integrate your healing into daily life. Develop sustainable practices that support your continued growth and emotional well-being beyond the therapy sessions.",
        //     image: "https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-1_4.png"
        // },
        // {
        //     id: 5,
        //     title: "Mindfulness & Meditation",
        //     description: "Develop mindfulness practices and meditation techniques that help you stay present and aware. These tools provide a foundation for emotional regulation and stress management in your daily life.",
        //     image: "https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-1+(2).webp"
        // },
        // {
        //     id: 6,
        //     title: "Breathing Techniques",
        //     description: "Master various breathing exercises and pranayama techniques that can be used to manage anxiety, stress, and emotional overwhelm. These practices offer immediate relief and long-term benefits.",
        //     image: "https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-1_01.webp"
        // },
        // {
        //     id: 7,
        //     title: "Body Awareness & Movement",
        //     description: "Learn to connect with your body through gentle movement, yoga postures, and body awareness exercises. This somatic approach helps release stored tension and trauma.",
        //     image: "https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-1_4.png"
        // },
        // {
        //     id: 8,
        //     title: "Cognitive Restructuring",
        //     description: "Work on identifying and changing negative thought patterns that contribute to emotional distress. Learn to reframe limiting beliefs and develop healthier perspectives.",
        //     image: "https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-1+(2).webp"
        // },
        // {
        //     id: 9,
        //     title: "Emotional Regulation",
        //     description: "Develop skills to recognize, understand, and manage your emotions effectively. Learn healthy coping strategies and emotional expression techniques.",
        //     image: "https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-1_01.webp"
        // },
        // {
        //     id: 10,
        //     title: "Life Integration & Growth",
        //     description: "Apply all learned techniques to create lasting positive changes in your relationships, work, and personal life. Develop a sustainable practice for continued growth and well-being.",
        //     image: "https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-1_4.png"
        // }
    ];

    // Calculate visible slides (2.5 slides visible on desktop, 1 on mobile)
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 480);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);

        return () => window.removeEventListener('resize', checkMobile);
    }, []);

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

    const slidesToShow = isMobile ? 1.2 : 2.5;
    const slideWidth = 100 / slidesToShow; // 40% per slide on desktop, 100% on mobile
    const slidesToMove = isMobile ? 1 : 2; // Move 1 slide on mobile, 2 on desktop
    const maxSlides = Math.ceil(sliderData.length / slidesToMove);

    return (
        <div className="psychotherapy-detail-page">
            <main className="psychotherapy-detail-container">
                <div className='logo_wrapper_lotus'>
                    <a href={BASE_URL_LOGO}><svg fill="#CA4625" xmlns="http://www.w3.org/2000/svg" width="80px" height="80px" id="Layer_1" data-name="Layer 1" viewBox="0 0 50 50"><path d="M42.63,30.24a14.29,14.29,0,0,0-6.48.42,2.13,2.13,0,0,0-1.06.69,12.52,12.52,0,0,1-2.53,2.17.36.36,0,0,0-.17.49A29.15,29.15,0,0,1,33.07,37c.12.57,0,.72-.55.68a10.92,10.92,0,0,1-5.8-1.85A8.07,8.07,0,0,1,25,33.91a8.11,8.11,0,0,1-5.84,3.49,17.85,17.85,0,0,1-1.93.24c-.32,0-.42-.12-.37-.41a20.55,20.55,0,0,1,.69-3.11c.1-.29.09-.5-.19-.67a6.72,6.72,0,0,1-1.93-1.62,4.7,4.7,0,0,0-3-1.53,18.22,18.22,0,0,0-4-.22,6.18,6.18,0,0,0-.85.11c-.3,0-.2.22-.11.38a18.91,18.91,0,0,0,1.69,2.5,18.31,18.31,0,0,0,5.3,4.33,1.25,1.25,0,0,1,.24.16l.18.15a6.14,6.14,0,0,1-2.16.24A15.83,15.83,0,0,1,6,37,12.85,12.85,0,0,1,.17,32.92a.46.46,0,0,1,.06-.76,13.77,13.77,0,0,1,4.63-2.67c.36-.13.43-.3.29-.63a18.51,18.51,0,0,1-1.28-5.07c-.07-.6-.06-1.19-.09-1.78,0-.26,0-.4.35-.44a18.45,18.45,0,0,1,3.86,0,15.08,15.08,0,0,1,2.75.48c.28.07.37-.06.37-.34q0-1.05,0-2.1A36.26,36.26,0,0,1,11.7,15c0-.21.13-.36.49-.29A18.31,18.31,0,0,1,18,16.82c.07,0,.15.13.28.06a18.25,18.25,0,0,1,1.09-4.38c.19-.48.4-.58.9-.36a17.15,17.15,0,0,1,4.5,2.7c.2.17.28.05.42-.06a17.72,17.72,0,0,1,4.73-2.73c.25-.09.37-.14.51.19a15.79,15.79,0,0,1,1.16,4.16,3.26,3.26,0,0,0,.16.51,16.77,16.77,0,0,1,2.83-1.37,33.35,33.35,0,0,1,3.29-.92c.24-.06.31.05.35.3a34,34,0,0,1,.6,5.24c0,.47,0,.94,0,1.41s0,.54.51.41a20.88,20.88,0,0,1,6-.51c.26,0,.51.12.79.13s.2.34.18.51a23.88,23.88,0,0,1-.73,4.68A15.25,15.25,0,0,1,44.75,29c-.11.22-.13.4.21.5a14.84,14.84,0,0,1,4.91,2.84c.24.2.09.34,0,.46a12.28,12.28,0,0,1-3.27,3,15.85,15.85,0,0,1-6.09,2.14,12.12,12.12,0,0,1-3.85,0,5.87,5.87,0,0,0-1.11,0c-.17,0-.37-.07-.4-.16s.14-.24.28-.32a18.4,18.4,0,0,0,4.72-3.61A16.92,16.92,0,0,0,42.63,30.24ZM23.44,28.78A4,4,0,0,0,21.35,30a11.59,11.59,0,0,0-2.83,5.64c-.12.49,0,.49.38.39a12.32,12.32,0,0,0,2.44-.76,4.52,4.52,0,0,0,2.9-4.1c0-.59.27-.91.75-.89s.63.41.66.88a4.25,4.25,0,0,0,1.5,3.14A8.17,8.17,0,0,0,31,36c.43.09.48,0,.39-.35A14.17,14.17,0,0,0,30,31.91a6.69,6.69,0,0,0-3.11-3,1,1,0,0,0-.84,0,2.11,2.11,0,0,1-1.43.18A7.3,7.3,0,0,0,23.44,28.78ZM19,27.41A3.82,3.82,0,0,0,19,27a20.68,20.68,0,0,1-.89-5.63c0-.77,0-1.55,0-2.32a.74.74,0,0,0-.38-.7,13.69,13.69,0,0,0-3.53-1.7c-.39-.13-.86-.42-1.18-.31s-.22.73-.29,1.12a19.57,19.57,0,0,0-.3,4.18c0,.36-.13.91.36,1.1A16.57,16.57,0,0,1,19,27.41Zm11.84-.05c.42-.15.52-.54.77-.8A15.71,15.71,0,0,1,37,22.75a.65.65,0,0,0,.47-.64,30.8,30.8,0,0,0-.36-5.51c0-.24-.13-.36-.47-.27a15.82,15.82,0,0,0-4,1.66c-.87.52-.88.5-.76,1.49,0,.12,0,.24,0,.35a23.33,23.33,0,0,1-.13,2.36,16.73,16.73,0,0,1-.28,2.44C31.37,25.55,31.08,26.43,30.87,27.36ZM20.68,28.81a4.43,4.43,0,0,1,1.51-1c.27-.13.19-.27.09-.46a3.25,3.25,0,0,1,0-3A2.93,2.93,0,0,1,26.52,23a3.5,3.5,0,0,1,1.19,4.26c-.07.15-.33.33,0,.47.58.29,1.08.69,1.68,1.05a18.28,18.28,0,0,0-.29-3.58,16.18,16.18,0,0,0-1.22-4,14.71,14.71,0,0,0-2.62-4c-.19-.22-.34-.26-.55,0a16.48,16.48,0,0,0-2.9,4.76A15.84,15.84,0,0,0,20.68,28.81ZM13.05,29c-.06-.15-.1-.26-.15-.36a13.11,13.11,0,0,1-1.56-4.79c0-.25-.2-.27-.39-.34a15.17,15.17,0,0,0-5.14-.69c-.56,0-.71.18-.64.68a25.73,25.73,0,0,0,1.28,4.95c.17.49.47.48.83.41a13.33,13.33,0,0,1,3.89-.13C11.78,28.83,12.4,29,13.05,29Zm31.69-6.14a16.57,16.57,0,0,0-5.52.53.79.79,0,0,0-.66.71,14.33,14.33,0,0,1-1.73,4.92l2-.29a12.88,12.88,0,0,1,3.67.09c.76.11.84.1,1.09-.59A17.75,17.75,0,0,0,44.74,22.89ZM39.33,36.61c.76-.12,1.53-.2,2.28-.38A12.85,12.85,0,0,0,47.8,33c.21-.21.32-.35,0-.56a17.13,17.13,0,0,0-3.12-1.63c-.54-.2-.78-.05-1,.43A19.93,19.93,0,0,1,39.33,36.61Zm-28.66,0a1.73,1.73,0,0,0-.24-.28,17.18,17.18,0,0,1-4.36-5.41c-.14-.26-.29-.29-.55-.2a14.5,14.5,0,0,0-3.35,1.71c-.33.22-.34.32-.06.59A12.57,12.57,0,0,0,6.2,35.58,16.49,16.49,0,0,0,10.67,36.6Zm7.47-4.24a16,16,0,0,1,1-1.74.57.57,0,0,0,0-.77,17.81,17.81,0,0,0-3.63-4,11.25,11.25,0,0,0-2.7-1.64A12.67,12.67,0,0,0,18.14,32.36Zm19-8.06c-.09,0-.14,0-.17,0l-.89.5A15.75,15.75,0,0,0,30.75,30a.35.35,0,0,0,0,.46c.3.5.59,1,.85,1.55.13.26.29.27.48.12a20,20,0,0,0,1.78-1.54,13,13,0,0,0,2.55-3.83A9.62,9.62,0,0,0,37.16,24.3Zm-6.94-.49a27.29,27.29,0,0,0,.31-4.6c0-.37-.11-.72-.13-1.08a15.36,15.36,0,0,0-.73-4c-.11-.33-.22-.43-.56-.25a24.21,24.21,0,0,0-2.9,1.81c-.28.2-.12.32,0,.49a15.61,15.61,0,0,1,2.54,3.65A18.65,18.65,0,0,1,30.22,23.81Zm-10.54-.15a25.32,25.32,0,0,1,1.25-3.35,16.44,16.44,0,0,1,2.74-4.12c.19-.22.19-.33,0-.49a15.21,15.21,0,0,0-3-1.85c-.19-.08-.28-.08-.36.17a24.11,24.11,0,0,0-.92,6c-.05.67.18,1.33.12,2S19.67,23.08,19.68,23.66Zm3.63,2.2c0,.95.82,1.92,1.63,1.88A1.93,1.93,0,0,0,25,23.91,1.87,1.87,0,0,0,23.31,25.86Z"></path></svg></a>
                </div>
                <section className="hero-section">
                    <div className="hero-content">
                        <div className="hero-text">
                            <h1 className="hero-main-title">Discover Yourself through</h1>
                            <h2 className="hero-highlight-title">Personal Counselling</h2>
                            <p className="hero-description">
                                A holistic approach to restore emotional balance, enhance self-awareness, and build resilience through mindful living.
                            </p>
                            <button
                                className="cta-button"
                                onClick={() => {
                                    const element = document.getElementById('programs-section');
                                    if (element) {
                                        element.scrollIntoView({
                                            behavior: 'smooth',
                                            block: 'start'
                                        });
                                    }
                                }}
                            >
                                View Programs
                            </button>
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
                                    src="/psychotherapy-counselling/psychotherapy-counselling/images/counselling-hero.webp"
                                    alt="People meditating on mountain during sunset"
                                    className="hero-img"
                                    width={480}
                                    height={466}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* What is Personal Counselling Section */}
                <section className="what-is-section">
                    <div className="what-is-container">
                        <h2 className="what-is-title">What is Personal Counselling?</h2>
                        <div className="what-is-content">
                            <div className="what-is-image">
                                <Image
                                    // src="/psychotherapy-counselling/psychotherapy-counselling/images/counselling-what.webp"
                                    src={"https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-3_2.webp"}
                                    alt="Two women meditating together"
                                    className="what-is-img"
                                    width={600}
                                    height={568}
                                />
                            </div>
                            <div className="what-is-text">
                                <div className="what-is-point">
                                    <h3 className="point-title">A Safe Space for Growth</h3>
                                    <p className="point-description">
                                        Personal counselling is a collaborative process where you work with a trained professional to explore your thoughts, feelings, and behaviors in a confidential setting.
                                    </p>
                                </div>
                                <div className="what-is-point">
                                    <h3 className="point-title">Understanding Yourself</h3>
                                    <p className="point-description">
                                        Through guided conversations and evidence-based techniques, you gain deeper insights into your patterns, challenges, and strengths.
                                    </p>
                                </div>
                                <div className="what-is-point">
                                    <h3 className="point-title">Tools for Life</h3>
                                    <p className="point-description">
                                        Counselling equips you with practical strategies to manage stress, improve relationships, and create lasting positive change in your life.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Why Choose Our Programs Section */}
                <section className="why-choose-section">
                    <div className="why-choose-container">
                        <h2 className="why-choose-title">Why Choose Our Personal Counselling Programs?</h2>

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
                                <h3 className="feature-title">Emotional Clarity</h3>
                                <p className="feature-description">Stress relief through mindful techniques</p>
                            </div>

                            <div className="feature-card">
                                <div className="feature-icon">
                                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M32.7014 15.0012C33.3864 18.3632 32.8982 21.8583 31.3182 24.9039C29.7381 27.9495 27.1617 30.3613 24.0187 31.7372C20.8756 33.1131 17.3558 33.3699 14.0464 32.4648C10.7369 31.5596 7.83769 29.5473 5.83232 26.7633C3.82695 23.9794 2.83659 20.5921 3.0264 17.1663C3.21621 13.7405 4.57472 10.4833 6.87538 7.93796C9.17604 5.39258 12.2798 3.71285 15.669 3.17889C19.0582 2.64492 22.5281 3.289 25.4999 5.0037" stroke="#CA4625" strokeWidth="3.04279" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M13.5 16.5L18 21L33 6" stroke="#CA4625" strokeWidth="3.04279" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <h3 className="feature-title">Mental Resilience</h3>
                                <p className="feature-description">Build capacity to cope with challenges</p>
                            </div>

                            <div className="feature-card">
                                <div className="feature-icon">
                                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M18.0005 9V18L24.0005 21" stroke="#CA4625" strokeWidth="3.04279" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M17.9995 33C26.2838 33 32.9995 26.2843 32.9995 18C32.9995 9.71573 26.2838 3 17.9995 3C9.71524 3 2.99951 9.71573 2.99951 18C2.99951 26.2843 9.71524 33 17.9995 33Z" stroke="#CA4625" strokeWidth="3.04279" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <h3 className="feature-title">Relationship Harmony</h3>
                                <p className="feature-description">Improve communication patterns</p>
                            </div>

                            <div className="feature-card">
                                <div className="feature-icon">
                                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M23.2161 19.3359L25.4886 32.1249C25.5141 32.2755 25.4929 32.4303 25.428 32.5686C25.3632 32.7068 25.2576 32.822 25.1255 32.8986C24.9934 32.9753 24.841 33.0098 24.6888 32.9975C24.5366 32.9852 24.3917 32.9268 24.2736 32.8299L18.9036 28.7994C18.6444 28.6058 18.3294 28.5011 18.0059 28.5011C17.6823 28.5011 17.3673 28.6058 17.1081 28.7994L11.7291 32.8284C11.6111 32.9251 11.4664 32.9835 11.3143 32.9958C11.1623 33.008 11.0101 32.9737 10.8781 32.8972C10.7461 32.8208 10.6405 32.7059 10.5755 32.5679C10.5104 32.43 10.489 32.2754 10.5141 32.1249L12.7851 19.3359" stroke="#CA4625" strokeWidth="3.04279" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M18.001 21C22.9715 21 27.001 16.9706 27.001 12C27.001 7.02944 22.9715 3 18.001 3C13.0304 3 9.00098 7.02944 9.00098 12C9.00098 16.9706 13.0304 21 18.001 21Z" stroke="#CA4625" strokeWidth="3.04279" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <h3 className="feature-title">Self-Empowerment</h3>
                                <p className="feature-description">Take charge of your well-being</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* How Can We Bring This Change Section */}
                <section className="how-change-section">
                    <div className="how-change-container">
                        <h2 className="how-change-title">How Can We Bring This Change?</h2>
                        <p className="how-change-intro">

                        </p>

                        <div className="change-modules">
                            <div className="change-module">
                                <div className="module-image">
                                    <Image
                                        // src="/psychotherapy-counselling/psychotherapy-counselling/images/counselling-1.webp"
                                        src={"https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-2_1.png"}
                                        alt="Woman in yoga pose"
                                        width={600}
                                        height={400}
                                        className="module-img"
                                    />
                                </div>
                                <div className="module-content">
                                    <h3 className="module-title">Conscious Thought Energy</h3>
                                    <p className="module-description">
                                        It is important to understand that thoughts aren&apos;t true in reality. Every thought is like a suggestion. How we respond to our thoughts is what defines our emotional state and ultimately our relationship with ourselves and others.
                                    </p>
                                </div>
                            </div>

                            <div className="change-module reverse">
                                <div className="module-image">
                                    <Image
                                        src="/psychotherapy-counselling/psychotherapy-counselling/images/counselling-2.webp"
                                        alt="Woman meditating"
                                        width={600}
                                        height={400}
                                        className="module-img"
                                    />
                                </div>
                                <div className="module-content">
                                    <h3 className="module-title">Subconscious Thought Energy</h3>
                                    <p className="module-description">
                                        We don&apos;t notice that the majority of our thoughts are shaped from our past experiences. These patterns affect how we connect and communicate in our relationships today.
                                    </p>
                                </div>
                            </div>

                            <div className="change-module">
                                <div className="module-image">
                                    <Image
                                        // src="/psychotherapy-counselling/psychotherapy-counselling/images/counselling-3.webp"
                                        src={"https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-4_1.webp"}
                                        alt="Man in yoga pose"
                                        width={600}
                                        height={400}
                                        className="module-img"
                                    />
                                </div>
                                <div className="module-content">
                                    <h3 className="module-title">The Challenge</h3>
                                    <p className="module-description">
                                        Breaking free from negative thought patterns requires awareness and practice. In our counselling sessions, we help you recognize these patterns and develop healthier ways of relating to yourself and your loved ones. Together, we create lasting change in your relationships.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Yoga Psychotherapy Programs Section */}
                <section className="programs-section ">
                    <div className="programs-header">
                        <h2 className="programs-title">Personal Counselling Sessions</h2>
                        <p className="programs-subtitle">
                            Comprehensive certification programs combining traditional yogic sciences and psychotherapy for deeper healing and self-development.
                        </p>
                    </div>

                    <div className="program-cards-wrapper" id="programs-section" >
                        {/* Single Consultation Card */}
                        <div className="program-card level-1">
                            <div className="card-header">
                                <div className="header-top">
                                    <span className="level-tag">Single Consultation</span>
                                    <div className="price-info">
                                        <span className="current-price">₹3,000</span>
                                        <span className="availability">Online/Offline</span>
                                    </div>
                                </div>
                                <h3 className="program-title">Single Consultation</h3>
                                <p className="program-subtitle">Comprehensive assessment and guidance session</p>
                                {/* <p className="upcoming-date">Upcoming Date : 1 Nov</p> */}
                            </div>

                            <div className="modules-list">
                                <h4 className="whats-included">What&apos;s Included:</h4>

                                <div className="module-item">
                                    <div className="module-details">
                                        <span className="checkmark-icon">
                                            <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M20.7288 9.50865C21.1631 11.6398 20.8536 13.8555 19.852 15.7861C18.8503 17.7167 17.2171 19.2456 15.2247 20.1178C13.2323 20.99 11.001 21.1528 8.90311 20.579C6.80517 20.0053 4.96735 18.7296 3.69611 16.9648C2.42488 15.2 1.79708 13.0528 1.9174 10.8811C2.03773 8.70948 2.89891 6.64471 4.35733 5.03116C5.81575 3.41761 7.78325 2.3528 9.93173 2.01431C12.0802 1.67582 14.2798 2.08411 16.1637 3.17109" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                <path d="M8.55713 10.4608L11.4097 13.3134L20.9185 3.80469" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </span>
                                        <div className="text-content">
                                            <h4 className="module-title">Integral Chakra Psychology Questionnaire</h4>
                                            <p className="module-description">For Personality and stress assessment</p>
                                        </div>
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
                                            <h4 className="module-title">Consultation Session</h4>
                                            <p className="module-description">50 minutes with status assessment</p>
                                        </div>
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
                                            <h4 className="module-title">10 min Yoga Remedial Session</h4>
                                            <p className="module-description">Experiential session of specific meditations and/or asanas</p>
                                        </div>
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
                                            <h4 className="module-title">Action Plan</h4>
                                            <p className="module-description">Suggestions regarding further course of action</p>
                                        </div>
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
                                            <h4 className="module-title">Single Consultation</h4>
                                            <p className="module-price">₹3,000 <span>(Online/Offline)</span></p>
                                        </div>
                                    </div>
                                    <div className="module-actions">
                                        <Link className="book-now-button" href={`${BASE_URL_BOOK_BUTTON}enrollment/single-consultation`}>Book Now <span className="arrow-icon">
                                            <svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M0.799805 7.46745L7.46647 0.800781M7.46647 0.800781H0.799805M7.46647 0.800781V7.46745" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </span></Link>
                                        {/* <p className="module-upcoming-date">Upcoming Date : 1 Nov</p> */}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Extended Consultation Card */}
                        <div className="program-card level-2">
                            <div className="card-header">
                                <div className="header-top">
                                    <span className="level-tag">Extended Consultation</span>
                                    <div className="price-info">
                                        <span className="current-price">₹7,500</span>
                                        <span className="availability">Minimum 3 Sessions</span>
                                    </div>
                                </div>
                                <h3 className="program-title">Consultation + 3 Session Package</h3>
                                <p className="program-subtitle">Comprehensive counselling with follow-up support</p>
                                {/* <p className="upcoming-date">Upcoming Date : 1 Nov</p> */}
                            </div>

                            <div className="modules-list">
                                <h4 className="whats-included">Everything in Single Consultation Plus:</h4>

                                <div className="module-item">
                                    <div className="module-details">
                                        <span className="checkmark-icon">
                                            <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M20.7288 9.50865C21.1631 11.6398 20.8536 13.8555 19.852 15.7861C18.8503 17.7167 17.2171 19.2456 15.2247 20.1178C13.2323 20.99 11.001 21.1528 8.90311 20.579C6.80517 20.0053 4.96735 18.7296 3.69611 16.9648C2.42488 15.2 1.79708 13.0528 1.9174 10.8811C2.03773 8.70948 2.89891 6.64471 4.35733 5.03116C5.81575 3.41761 7.78325 2.3528 9.93173 2.01431C12.0802 1.67582 14.2798 2.08411 16.1637 3.17109" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                                <path d="M8.55713 10.4608L11.4097 13.3134L20.9185 3.80469" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </span>
                                        <div className="text-content">
                                            <h4 className="module-title">Follow-up Session</h4>
                                            <p className="module-description">30 minutes progress review</p>
                                        </div>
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
                                            <h4 className="module-title">3 Additional Yoga Remedial Sessions</h4>
                                            <p className="module-description">10 minutes each session</p>
                                        </div>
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
                                            <h4 className="module-title">Ongoing Support</h4>
                                            <p className="module-description">Continuous guidance throughout the process</p>
                                        </div>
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
                                            <h4 className="module-title">Post-Program Check-in</h4>
                                            <p className="module-description">A follow-up session to ensure lasting results and continued support.</p>
                                        </div>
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
                                            <h4 className="module-title">Extended Consultation</h4>
                                            <p className="module-price">₹7,500 <span>(Minimum 3 Sessions)</span></p>
                                        </div>
                                    </div>
                                    <div className="module-actions">
                                        <Link className="book-now-button" href={`${BASE_URL_BOOK_BUTTON}enrollment/extended-consultation`}>Book Now <span className="arrow-icon">
                                            <svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M0.799805 7.46745L7.46647 0.800781M7.46647 0.800781H0.799805M7.46647 0.800781V7.46745" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </span></Link>
                                        {/* <p className="module-upcoming-date">Upcoming Date : 1 Nov</p> */}
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* Conditions Applicable Section */}
                <section className="conditions-section">
                    <div className="conditions-container">
                        <div className="conditions-card">
                            <h3 className="conditions-title">
                                <span className="conditions-icon">
                                    <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M20.7308 9.50865C21.165 11.6398 20.8555 13.8555 19.8539 15.7861C18.8523 17.7167 17.2191 19.2456 15.2267 20.1178C13.2342 20.99 11.003 21.1528 8.90506 20.579C6.80713 20.0053 4.9693 18.7296 3.69807 16.9648C2.42683 15.2 1.79903 13.0528 1.91935 10.8811C2.03968 8.70948 2.90086 6.64471 4.35928 5.03116C5.8177 3.41761 7.7852 2.3528 9.93368 2.01431C12.0822 1.67582 14.2817 2.08411 16.1656 3.17109" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M8.55811 10.4608L11.4107 13.3134L20.9194 3.80469" stroke="#CA4625" strokeWidth="1.90174" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </span>
                                Conditions Applicable
                            </h3>
                            <div className="conditions-content">
                                <p className="conditions-text">
                                    Personal Counseling would be helpful in mild or moderate states of anxiety or stress and similar states of distress that may not fall into any particular category of diagnosis.
                                </p>
                                <p className="conditions-text">
                                    A consultation can also be availed for assessment of the condition from the perspective of Yoga Psychology and to determine the further course of action.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* How Psychotherapy At TYI Works Section */}
                <section className="how-it-works-section">
                    <div className="how-it-works-container">
                        <div className="section-header">
                            <h2 className="section-title">How Personal Counselling At TYI Works</h2>
                            <p className="section-subtitle">
                                Comprehensive training schedule designed to accommodate working professionals with flexible morning and evening sessions.
                            </p>
                        </div>

                        <div className="slider-container">
                            <div className="slider-wrapper">
                                <div
                                    className="slider-track"
                                    style={{ transform: `translateX(-${currentSlide * (slideWidth * slidesToMove)}%)` }}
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

                {/* FAQ Section */}
                <section className="faq-section">
                    <div className="faq-container">
                        <h2 className="faq-title">FAQ- Frequently Asked Questions</h2>
                        <div className="faq-list">
                            {faqData.map((faq, index) => (
                                <div key={index} className={`faq-item ${openFAQ === index ? 'active' : ''}`}>
                                    <button
                                        className="faq-question"
                                        onClick={() => handleFAQToggle(index)}
                                    >
                                        <span className="question-text">{faq.question}</span>
                                        <span className={`faq-icon ${openFAQ === index ? 'open' : ''}`}>
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M4 6L8 10L12 6" stroke="#333333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </span>
                                    </button>
                                    {openFAQ === index && (
                                        <div className="faq-answer">
                                            <p>{faq.answer}</p>
                                        </div>
                                    )}
                                </div>
                            ))}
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
                                <div className="button-icon">
                                    <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M11.052 13.4065C11.2299 13.4882 11.4303 13.5068 11.6202 13.4594C11.8101 13.412 11.9781 13.3013 12.0967 13.1455L12.4025 12.745C12.5629 12.5311 12.771 12.3575 13.0102 12.2379C13.2494 12.1183 13.5131 12.056 13.7805 12.056H16.3644C16.8212 12.056 17.2593 12.2375 17.5824 12.5605C17.9054 12.8836 18.0869 13.3217 18.0869 13.7786V16.3624C18.0869 16.8193 17.9054 17.2574 17.5824 17.5804C17.2593 17.9035 16.8212 18.085 16.3644 18.085C12.2527 18.085 8.30944 16.4516 5.40206 13.5442C2.49468 10.6368 0.861328 6.69359 0.861328 2.58193C0.861328 2.12508 1.04281 1.68694 1.36585 1.3639C1.6889 1.04086 2.12704 0.859375 2.58389 0.859375H5.16773C5.62458 0.859375 6.06272 1.04086 6.38576 1.3639C6.7088 1.68694 6.89028 2.12508 6.89028 2.58193V5.16577C6.89028 5.43319 6.82802 5.69694 6.70843 5.93612C6.58884 6.17531 6.4152 6.38337 6.20126 6.54382L5.79818 6.84613C5.64006 6.96686 5.52862 7.13861 5.48277 7.33219C5.43693 7.52578 5.45951 7.72926 5.54669 7.90809C6.72378 10.2989 8.65972 12.2324 11.052 13.4065Z" stroke="white" strokeWidth="1.72256" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <span className="button-text"><b>Call us:</b> +91 83696 67701</span>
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

            </main>

            <Footer />
        </div>
    )
}

