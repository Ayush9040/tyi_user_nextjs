'use client'

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import './PsycotherapyLanding.scss';
import Footer from '@/components/Footer';

// Testimonials data structure
const testimonialsData = [
  {
    id: 1,
    text: "It was a very effective program for me. I understood that there are no problems in life. I feel very confident to be able to achieve whatever goals I create for myself.",
    name: "Mukund Bhagat",
    designation: "Yoga teacher",
    image: "https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-1_as.png",
    rating: 5
  },
  {
    id: 2,
    text: "This counselling course is excellent. This course has helped me to introspect and understand the problems that have been irritating me. I have found my solutions and have been able to come out my problems. Sir, your teaching is excellent and has helped me to understand counselling nicely. Thank you.",
    name: "Mrs. Bharati Maniar",
    designation: "Senior Yoga Teacher and Trainer",
    image: "https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-1_12.png",
    rating: 5
  },
  {
    id: 3,
    text: "I had joined this course for the purpose of self – development and after completing it, have really started feeling strong from inside. Confidence levels have gone up and have started taking decisions, which I was hesitant about earlier. I would like to thank sir for this positive change.",
    name: "Mrs. Rajani Tarhare",
    designation: "Yoga Trainer",
    image: "https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-1121.png",
    rating: 5
  },
  {
    id: 4,
    text: "The course was very good. It got us aware of our own selves more and also gave us many solutions to our own problems. I liked the various ‘homework’s’ given to us and we really developed as a better individual after that.",
    name: "Dr. Mansi  D. Cholera",
    designation: "Homoeopathic physician",
    image: "https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-1_1231.png",
    rating: 5
  },
  // {
  //   id: 5,
  //   text: "It was a very effective program for me. I understood that there are no problems in life. I feel very confident to be able to achieve whatever goals I create for myself.",
  //   name: "Mukund Bhagat",
  //   designation: "Yoga teacher",
  //   image: "/psychotherapy-counselling/psychotherapy-counselling/images/testimonial-person.webp",
  //   rating: 4
  // }
];

// Dynamic Stars Component
const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="star-rating">
      {[...Array(5)].map((_, index) => (
        <span
          key={index}
          className={`star ${index < rating ? 'filled' : 'empty'}`}
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default function PsycotherapyLanding() {
  const router = useRouter();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [openApproach, setOpenApproach] = useState<number>(0);
  const [openLevel, setOpenLevel] = useState<number>(0);
  const [currentTestimonial, setCurrentTestimonial] = useState<number>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const toggleApproach = (index: number) => {
    setOpenApproach(openApproach === index ? -1 : index);
  };

  const toggleLevel = (index: number) => {
    setOpenLevel(openLevel === index ? -1 : index);
  };

  // Testimonials slider functionality
  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonialsData.length);
  };

  const goToTestimonial = (index: number) => {
    setCurrentTestimonial(index);
  };

  // Scroll to highlight section
  const scrollToHighlight = () => {
    const element = document.getElementById('highlight-section');
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  // Auto-play testimonials every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="psychotherapy-landing">

        {/* Hero Section */}
        <section className="hero-section">
          <div className="gradient-overlay"></div>
          <div className="hero-content">
            <h1 className="hero-title">Yoga Psychotherapy and Counselling</h1>
            <p className="hero-subtitle">Emotions, Energy & Body Healing</p>
            <button className="cta-button" onClick={scrollToHighlight}>Start your Journey</button>
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="why-choose-section">
          <div className="section-header">
            <h2 className="section-title">
              <span className="title-text-black">Why Choose the </span>



            </h2>

            <div className='section_styling'>
              <span className="title-text-orange">Healing with Yoga Psychotherapy</span>
            </div>

          </div>
          <div className="cards-container">
            <div className="why-card">
              <div className="card-icon">
                <Image src="/psychotherapy-counselling/images/personal-counselling-icon.svg" alt="Personal Counselling" width={64} height={64} />
              </div>
              <h3 className="card-title">Personal Counselling Sessions</h3>
              <p className="card-description">One-on-one guidance to ease stress, heal relationships, and build resilience with yogic wisdom.</p>
            </div>
            <div className="why-card">
              <div className="card-icon">
                <Image src="/psychotherapy-counselling/images/yoga-psychotherapy-icon.svg" alt="Yoga Psychotherapy" width={64} height={64} />
              </div>
              <h3 className="card-title">Yoga Psychotherapy Programs (Level 1)</h3>
              <p className="card-description">Decode blind spots, rebalance emotions, and heal beyond labels with holistic mind-body-energy practices.</p>
            </div>
            <div className="why-card">
              <div className="card-icon">
                <Image src="/psychotherapy-counselling/images/advanced-modules-icon.svg" alt="Higher Diploma" width={64} height={64} />
              </div>
              <h3 className="card-title">Higher Diploma in Yoga Psychotherapy and Counselling (Level 2)</h3>
              <p className="card-description">Master clinical applications of Yoga therapy and professional counselling to facilitate deep emotional healing and psychological well-being.</p>
            </div>
          </div>
        </section>

        {/* Highlight Section */}
        <section id="highlight-section" className="highlight-section">
          <div className="section-header">
            <h2 className="section-title">Highlight of  </h2>

            <div className='section_styling'>
              <span className="title-text-orange"> Transmissive Sessions </span>
            </div>

          </div>

          <div className="highlight-content">
            {/* Personal Counselling Sessions */}
            <div className="highlight-item">
              <div className="highlight-text">
                <h3 className="highlight-title"><Link href="/counselling-detail">Personal Counselling Sessions</Link></h3>

                <div className="highlight-image card-icon-mob">
                  <Image src="/psychotherapy-counselling/images/personal-counselling.webp" alt="Personal Counselling" width={759} height={536} />
                </div>

                <div className="highlight-details">
                  <div className="detail-block">
                    <p className="detail-subtitle">A Pathway to Inner Balance and Holistic Well-being</p>
                    <p className="detail-description">
                      In the ever-changing journey of life, challenges are inevitable—be it in career, health, relationships, or personal growth. The turbulence of modern living calls for effective strategies to find stability amidst uncertainty, clarity in confusion, and resilience in adversity.
                    </p>
                    <Link className="know-more-link" href="/counselling-detail">
                      Know More
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M4.67 11.33L11.33 4.67M11.33 4.67V11.33M11.33 4.67H4.67" stroke="#CA4625" strokeWidth="1.6" />
                      </svg>
                    </Link>
                  </div>
                  <div className="sessions-available">
                    <div className="session-items">
                      <div className="session-item">
                        <span>Single Consultation</span>
                      </div>
                      <div className="session-item">
                        <span>Extended Consultation</span>
                      </div>
                    </div>
                  </div>
                  <div className="benefits-block">
                    <h4 className="benefits-title">Benefits of Counselling:</h4>
                    <div className="benefits-tags">
                      <span className="benefit-tag">Emotional balance</span>
                      <span className="benefit-tag">Mental clarity</span>
                      <span className="benefit-tag">Holistic healing</span>
                      <span className="benefit-tag">Personal growth</span>
                    </div>
                  </div>
                  <Link className="book-now-button" href="/counselling-detail#programs-section">
                    Book Now
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M4.67 11.33L11.33 4.67M11.33 4.67V11.33M11.33 4.67H4.67" stroke="white" strokeWidth="1.6" />
                    </svg>
                  </Link>
                </div>
              </div>
              <div className="highlight-image card-icon-image">
                <Image src="/psychotherapy-counselling/images/personal-counselling.webp" alt="Personal Counselling" width={759} height={536} />
              </div>
            </div>

            {/* Yoga Psychotherapy Program (Level 1) */}
            <div className="highlight-item reverse ">
              <div className="highlight-image highlight-image-second card-icon-image">
                <Image src="https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-1.webp" alt="Yoga Psychotherapy" width={759} height={633} />
              </div>
              <div className="highlight-text">
                <h3 className="highlight-title"><Link href="/psychotherapy-detail">Yoga Psychotherapy Programs (Level 1)</Link></h3>
                <div className="highlight-image highlight-image-second card-icon-mob">
                  <Image src="https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-1.webp" alt="Yoga Psychotherapy" width={759} height={633} />
                </div>
                <div className="highlight-details">
                  <div className="detail-block">
                    <p className="detail-description">
                      Embark on a transformative journey towards sustainable mental and holistic wellness through a balanced approach that combines guided self-inquiry focused Yoga sessions, subconscious programming and energy rebalancing techniques.
                    </p>
                    <Link className="know-more-link" href="/psychotherapy-detail">
                      Know More
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M4.67 11.33L11.33 4.67M11.33 4.67V11.33M11.33 4.67H4.67" stroke="#CA4625" strokeWidth="1.6" />
                      </svg>
                    </Link>
                  </div>
                  <div className="sessions-available">
                    <div className="program-levels">
                      <div className={`level-item ${openLevel === 0 ? 'active' : ''}`} onClick={() => toggleLevel(0)}>
                        <div className="level-header">
                          <span>Level 1 – Certificate Program in Psychotherapy</span>
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={openLevel === 0 ? 'rotated' : ''}>
                            <path d="M4 6L8 10L12 6" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        {openLevel === 0 && (
                          <div className="level-modules">
                            <div className="module-item">
                              <span className="module-dot"></span>
                              <div className="module-content">
                                <strong>Basic Module</strong>
                                <p>Swadhyaya & Emo-Energy Reset</p>
                              </div>
                            </div>
                            <div className="module-item">
                              <span className="module-dot"></span>
                              <div className="module-content">
                                <strong>Advanced Module</strong>
                                <p>Integral Chakra Psychology</p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="benefits-block">
                    <h4 className="benefits-title">Benefits of Yoga Psychotherapy:</h4>
                    <div className="benefits-tags">
                      <span className="benefit-tag">Emotional balance</span>
                      <span className="benefit-tag">Mental clarity</span>
                      <span className="benefit-tag">Holistic healing</span>
                      <span className="benefit-tag">Personal growth</span>
                    </div>
                  </div>
                  <Link className="book-now-button" href="/psychotherapy-detail#programs-section">
                    Book Now
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M4.67 11.33L11.33 4.67M11.33 4.67V11.33M11.33 4.67H4.67" stroke="white" strokeWidth="1.6" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            {/* Higher Diploma (Level 2) */}
            <div className="highlight-item">
              <div className="highlight-text">
                <h3 className="highlight-title"><Link href="/psychotherapy-detail">Higher Diploma in Yoga Psychotherapy and Counselling (Level 2)</Link></h3>
                <div className="highlight-image card-icon-mob">
                  <Image src="https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-3_1_1.png" alt="Higher Diploma" width={759} height={536} />
                </div>
                <div className="highlight-details">
                  <div className="detail-block">
                    <p className="detail-subtitle">Advanced Expertise for Professional Mastery</p>
                    <p className="detail-description">
                      Master clinical applications of Yoga therapy and professional counselling with this advanced diploma. This program focuses on specialized interventions and the deep integration of Yoga Psychotherapy for profound therapeutic transformation.
                    </p>
                    <Link className="know-more-link" href="/psychotherapy-detail">
                      Know More
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M4.67 11.33L11.33 4.67M11.33 4.67V11.33M11.33 4.67H4.67" stroke="#CA4625" strokeWidth="1.6" />
                      </svg>
                    </Link>
                  </div>
                  <div className="sessions-available">
                    <h4 className="sessions-title">Upcoming Level:</h4>
                    <div className="program-levels">
                      <div className="level-item">
                        <div className="level-header">
                          <span>Level 2 – Higher Diploma in Yoga Psychotherapy & Counselling</span>
                        </div>
                        <div className="level-modules">
                          <p style={{ padding: '4px', fontSize: '14px', margin: 0 }}>Advanced clinical modules coming soon...</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="benefits-block">
                    <h4 className="benefits-title">Key Focus Areas:</h4>
                    <div className="benefits-tags">
                      <span className="benefit-tag">Clinical mastery</span>
                      <span className="benefit-tag">Advanced interventions</span>
                      <span className="benefit-tag">Professional ethics</span>
                      <span className="benefit-tag">Deep transformation</span>
                    </div>
                  </div>
                  <Link className="book-now-button" href="/psychotherapy-detail#programs-section">
                    Enquire Now
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M4.67 11.33L11.33 4.67M11.33 4.67V11.33M11.33 4.67H4.67" stroke="white" strokeWidth="1.6" />
                    </svg>
                  </Link>
                </div>
              </div>
              <div className="highlight-image card-icon-image">
                <Image src="https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-3_1_1.png" alt="Higher Diploma" width={759} height={536} />
              </div>
            </div>
          </div>
        </section>

        {/* What Makes TYI's Approach Section */}
        <section className="approach-features-section">
          <div className="section-header">
            <h2 className="section-title">What makes TYI&apos;s Approach to </h2>

            <div className='section_styling'>
              <span className="title-text-orange">Yoga Psychotherapy and Counselling</span>
            </div>

          </div>
          <div className="features-grid">
            <div className="features-row">
              <div className="feature-card">
                <div className="feature-content-wrapper">
                  <div className="feature-image">
                    <Image src="https://ecom-oss-bucket-prod.s3.ap-south-1.amazonaws.com/PG-image/gemini_generated_image_aore5uaore5uaore-removebg-preview49cad87d-9dcf-4c38-9ca5-ab85c3e0d3a6.png" alt="Self-Awareness" width={134} height={158} />
                  </div>
                  <div className="feature-text">
                    <h3 className="feature-title">Cultivate Self-Awareness & Emotional Clarity</h3>
                    <p className="feature-description">Builds self-awareness, clarity, and healthier coping mechanisms.</p>
                  </div>
                </div>
                <div className="feature-divider"></div>
              </div>
              <div className="feature-card">
                <div className="feature-content-wrapper">
                  <div className="feature-image">
                    <Image src="https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Gemini_Generated_Image_sonbxhsonbxhsonb-removebg-preview.png" alt="Safe Space" width={134} height={158} />
                  </div>
                  <div className="feature-text">
                    <h3 className="feature-title">Safe & Confidential Space</h3>
                    <p className="feature-description">Provides a safe, confidential space to share thoughts and emotions.</p>
                  </div>
                </div>
                <div className="feature-divider"></div>
              </div>
            </div>
            <div className="features-row">
              <div className="feature-card">
                <div className="feature-content-wrapper">
                  <div className="feature-image">
                    <Image src="https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Gemini_Generated_Image_qqyxlfqqyxlfqqyx-removebg-preview.png" alt="Mind-Body" width={137} height={153} />
                  </div>
                  <div className="feature-text">
                    <h3 className="feature-title">Mind-Body Integration</h3>
                    <p className="feature-description">Integrates mind-body correction for holistic transformation.</p>
                  </div>
                </div>
                <div className="feature-divider"></div>
              </div>
              <div className="feature-card">
                <div className="feature-content-wrapper">
                  <div className="feature-image">
                    <Image src="https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Gemini_Generated_Image_pwrdcnpwrdcnpwrd-removebg-preview.png" alt="Emotional Healing" width={116} height={153} />
                  </div>
                  <div className="feature-text">
                    <h3 className="feature-title">Emotional Healing & Mental well-being</h3>
                    <p className="feature-description">Promotes emotional healing and long-term mental well-being</p>
                  </div>
                </div>
                <div className="feature-divider"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Background Image */}
        <div className="bottom-bg-image">
          <Image src="/psychotherapy-counselling/images/bottom-bg.png" alt="" width={1441} height={362} />
        </div>

        {/* Unique Approach Section */}
        <section className="unique-approach-section">
          <div className="section-header">
            <h2 className="section-title">TYI&apos;s Unique </h2>

            <div className='section_styling'>
              <span className="title-text-orange">Approach</span>
            </div>
          </div>
          <div className="approach-content">
            <div className="approach-image">
              <Image src="https://yogahychotherapy.s3.ap-south-1.amazonaws.com/Untitled-3_1_1.png" alt="Unique Approach" width={443} height={560} />
            </div>
            <div className="approach-accordion">
              <div className={`accordion-item ${openApproach === 0 ? 'active' : ''}`} onClick={() => toggleApproach(0)}>
                <div className="accordion-header">
                  <h3>Initial Exploration & Diagnosis</h3>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                {openApproach === 0 && (
                  <div className="accordion-content">
                    <div className="content-item">
                      <Image src="/psychotherapy-counselling/images/Frame_icon.svg" alt="" width={32} height={32} />
                      <p>Through counselling and guided assessment, we explore your personality patterns, energy flow, and root causes of stress.</p>
                    </div>
                    <div className="content-item">
                      <Image src="/psychotherapy-counselling/images/Frame_icon.svg" alt="" width={32} height={32} />
                      <p>Swadhyaya-based exploration helps diagnose inner blocks by linking thoughts, emotions, and energy for deeper self-awareness.</p>
                    </div>
                  </div>
                )}
              </div>
              <div className={`accordion-item ${openApproach === 1 ? 'active' : ''}`} onClick={() => toggleApproach(1)}>
                <div className="accordion-header">
                  <h3>Healing & Integration</h3>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                {openApproach === 1 && (
                  <div className="accordion-content">
                    <div className="content-item">
                      <Image src="/psychotherapy-counselling/images/Frame_icon.svg" alt="" width={32} height={32} />
                      <p>Emotional and energy rebalancing practices help restore harmony and inner stability using yogic tools and breath awareness.</p>
                    </div>
                    <div className="content-item">
                      <Image src="/psychotherapy-counselling/images/Frame_icon.svg" alt="" width={32} height={32} />
                      <p>Integration happens as mind, body, and energy align—bringing calm focus, emotional balance, and clarity in daily living.</p>
                    </div>
                  </div>
                )}
              </div>
              <div className={`accordion-item ${openApproach === 2 ? 'active' : ''}`} onClick={() => toggleApproach(2)}>
                <div className="accordion-header">
                  <h3>Personal Transformation & Growth</h3>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                {openApproach === 2 && (
                  <div className="accordion-content">
                    <div className="content-item">
                      <Image src="/psychotherapy-counselling/images/Frame_icon.svg" alt="" width={32} height={32} />
                      <p>Integral Chakra Psychology reveals hidden potentials and patterns, helping you evolve with empathy and self-mastery.</p>
                    </div>
                    <div className="content-item">
                      <Image src="/psychotherapy-counselling/images/Frame_icon.svg" alt="" width={32} height={32} />
                      <p>Transformation is nurtured through continuous self-awareness, empowering balanced growth and inner fulfilment.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="testimonials-section">
          <div className="section-header">
            <h2 className="section-title">
              <span className="title-text-black">Stories of </span>

            </h2>
            <div className='section_styling'>
              <span className="title-text-orange"> Healing & Transformation</span>
            </div>

          </div>
          <div className="testimonials-slider">
            <div className="slider-container">
              <div className="slider-wrapper">
                <div className="slider-track">
                  {testimonialsData.map((testimonial, index) => {
                    // Calculate the position relative to current
                    let position = index - currentTestimonial;

                    // Handle wrapping for the carousel effect
                    if (position < -1) position = testimonialsData.length - Math.abs(position);
                    if (position > 1) position = position - testimonialsData.length;

                    return (
                      <div
                        key={index}
                        className={`slide ${position === 0 ? 'active' : position === -1 ? 'prev' : position === 1 ? 'next' : ''}`}
                      >
                        <div className="testimonial-card">
                          <div className="testimonial-content">
                            <div className="stars">
                              <StarRating rating={testimonial.rating} />
                            </div>
                            <p className="testimonial-text">
                              {testimonial.text}
                            </p>
                            <div className="testimonial-author">
                              <strong>{testimonial.name}</strong>
                              <span>{testimonial.designation}</span>
                            </div>
                            <div className="quote-mark">
                              <Image src="/psychotherapy-counselling/images/ci_double.svg" alt="" width={28} height={31} className="quote-mark-image" />
                            </div>
                            <div className="what-they-say">what are they say?</div>
                          </div>
                          <div className="testimonial-image">
                            <Image src={testimonial.image} alt={testimonial.name} width={309} height={459} />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {testimonialsData.length > 1 && (
                <div className="pagination">
                  {testimonialsData.map((_, index) => (
                    <div
                      key={index}
                      className={`pagination-dot ${index === currentTestimonial ? 'active' : ''}`}
                      onClick={() => goToTestimonial(index)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="faq-section">
          <div className="section-header">
            <h2 className="section-title">FAQ- Frequently Asked Questions</h2>
          </div>
          <div className="faq-list">
            <div className={`faq-item ${openFaq === 0 ? 'active' : ''}`} onClick={() => toggleFaq(0)}>
              <div className="faq-question">
                <span>What is Yoga Psychotherapy Program (YPtP)? Why should we register for the entire program, when have the facility to complete it step-wise as Module 1 and 2?</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 10L12 6" stroke="#333333" strokeWidth="1.33" />
                </svg>
              </div>
              {openFaq === 0 && (
                <div className="faq-answer">
                  <p>The Yoga Psychology Programs have been designed in a way so that the participant is taken to a step-wise increasing level of self-awareness, mainly as a process of learning. Here, participants have the option to attend the two modules at their own leisure or time availability; which is often necessary.<br />
                    However, there are cases where the participant would be suffering from severe anxiety, depression or other related health issues such as diabetes, hypertension, hypothyroidism, auto-immune conditions, etc. The participants desire to overcome these maladies is strong, but in such cases, it is important that they complete the entire curriculum to complete the process of self-healing. But often, getting busy in other commitments, the participants duty towards oneself takes a back seat and the healing remains incomplete.<br />
                    Registering for the entire Yoga Psychotherapy Program is a responsible commitment that the participant takes to fulfill the duties towards oneself.
                  </p>
                </div>
              )}
            </div>
            <div className={`faq-item ${openFaq === 1 ? 'active' : ''}`} onClick={() => toggleFaq(1)}>
              <div className="faq-question">
                <span>Is there any difference between the content of Yoga Psychotherapy Program for those who are attending it for the certification or for therapy?</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 10L12 6" stroke="#333333" strokeWidth="1.33" />
                </svg>
              </div>
              {openFaq === 1 && (
                <div className="faq-answer">
                  <p>NO. the content will be the same. The only difference will be with regards to the commitment towards the training program and the yoga practice sessions which have to be done simultaneously.</p>
                </div>
              )}
            </div>
            <div className={`faq-item ${openFaq === 2 ? 'active' : ''}`} onClick={() => toggleFaq(2)}>
              <div className="faq-question">
                <span>Will I be able to join level 2 after Yoga Psychotherapy Program?</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 10L12 6" stroke="#333333" strokeWidth="1.33" />
                </svg>
              </div>
              {openFaq === 2 && (
                <div className="faq-answer">
                  <p>YES. All participants who have successfully completed the Yoga Psychotherapy program will be eligible to join the Level 2 (Higher Diploma in Yoga Psychotherapy & Counselling). The other eligibility, with regards to the Yoga TTC Certification also remains the same, for receiving the level 3 certificate.</p>
                </div>
              )}
            </div>
            <div className={`faq-item ${openFaq === 3 ? 'active' : ''}`} onClick={() => toggleFaq(3)}>
              <div className="faq-question">
                <span>Is Yoga Psychotherapy Program a certificate course?</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 10L12 6" stroke="#333333" strokeWidth="1.33" />
                </svg>
              </div>
              {openFaq === 3 && (
                <div className="faq-answer">
                  <p>Yes. Participants will be receiving a certificate with the title of ‘Assistant Yoga Psychotherapist’ after successful completion of the Yoga Psychotherapy Program that includes; Module 1 (Swadhyaya & Emo-Energy Reset) and Module 2 (Integral Chakra Psychology).</p>
                </div>
              )}
            </div>
            <div className={`faq-item ${openFaq === 4 ? 'active' : ''}`} onClick={() => toggleFaq(4)}>
              <div className="faq-question">
                <span>Will the entire course be done online?</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 10L12 6" stroke="#333333" strokeWidth="1.33" />
                </svg>
              </div>
              {openFaq === 4 && (
                <div className="faq-answer">
                  <p>YES. The present Yoga Psychotherapy Curriculum is being majorly conducted online to enable participants from abroad to attend the same. The offline batch if scheduled will be announced as and then.<br />
                    Those interested in attending offline 5-day (on campus) batch can let us know regarding the same. Please click here to know about your interest to attend the offline batch.<br />
                    If you are interested in organizing the Module 1 sessions at your venue, or your organisation (minimum 20 participants), please click here.
                  </p>
                </div>
              )}
            </div>
            <div className={`faq-item ${openFaq === 5 ? 'active' : ''}`} onClick={() => toggleFaq(5)}>
              <div className="faq-question">
                <span>Are there any assignments/HW to be done in these courses?</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 10L12 6" stroke="#333333" strokeWidth="1.33" />
                </svg>
              </div>
              {openFaq === 5 && (
                <div className="faq-answer">
                  <p>YES. Assignments necessary for the learning process and introspection will be given to the participants during the course of the program.
                  </p>
                </div>
              )}
            </div>
            <div className={`faq-item ${openFaq === 6 ? 'active' : ''}`} onClick={() => toggleFaq(6)}>
              <div className="faq-question">
                <span>What if miss a session in any course in between? What then?</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 10L12 6" stroke="#333333" strokeWidth="1.33" />
                </svg>
              </div>
              {openFaq === 6 && (
                <div className="faq-answer">
                  <p>100% attendance is compulsory for the Module 1 program. If the participant misses out any day, they will have to attend the next batch by paying 50% fees. They will also not be able to attend the module 2 program till they have completed the previous program. <br />
                    Minimum 80% attendance is compulsory for the Module 2 & Level II program. Days 1-2-3 are however compulsory for these 2 programs since an introduction to the concept of will be given in these sessions.

                  </p>
                </div>
              )}
            </div>
            <div className={`faq-item ${openFaq === 7 ? 'active' : ''}`} onClick={() => toggleFaq(7)}>
              <div className="faq-question">
                <span>What is the minimum attendance requirement for certificate?</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 10L12 6" stroke="#333333" strokeWidth="1.33" />
                </svg>
              </div>
              {openFaq === 7 && (
                <div className="faq-answer">
                  <p>Mentioned above.
                  </p>
                </div>
              )}
            </div>
            <div className={`faq-item ${openFaq === 8 ? 'active' : ''}`} onClick={() => toggleFaq(8)}>
              <div className="faq-question">
                <span>Is there any pre-requisite for Yoga Psychotherapy Program?</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 10L12 6" stroke="#333333" strokeWidth="1.33" />
                </svg>
              </div>
              {openFaq === 8 && (
                <div className="faq-answer">
                  <p>No, there is no pre-requisite to join the Yoga Psychotherapy Program. However, to receive the certification for module 1, you need to be minimum 10th pass.
                  </p>
                </div>
              )}
            </div>
            <div className={`faq-item ${openFaq === 9 ? 'active' : ''}`} onClick={() => toggleFaq(9)}>
              <div className="faq-question">
                <span>I have done the Emo-Energy Reset/ Swadhyaya (or both) program before? Do I now have to attend the entire Program now, or will I be allowed to attend only what I have missed earlier</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 10L12 6" stroke="#333333" strokeWidth="1.33" />
                </svg>
              </div>
              {openFaq === 9 && (
                <div className="faq-answer">
                  <p>You will be allowed to attend only the program that you have not attended earlier. Please connect to our coordinator for further guidance on +91 8369667701
                  </p>
                </div>
              )}
            </div>
            <div className={`faq-item ${openFaq === 10 ? 'active' : ''}`} onClick={() => toggleFaq(10)}>
              <div className="faq-question">
                <span>I have already done Swadhyay and Emo? Can I do Level 2 in Yoga Psychotherapy Curriculum? If yes how do I pay as there is one link of 33,000rs?</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 10L12 6" stroke="#333333" strokeWidth="1.33" />
                </svg>
              </div>
              {openFaq === 10 && (
                <div className="faq-answer">
                  <p>The registration link only for Module 2 (Integral Chakra Psychology) will be provided on request only to those who have successfully completed the Module 1 (Emo-Energy Reset & Swadhyaya) earlier – within a period of 12 months (from the last program). Please connect with our coordinator on +91 8369667701 to receive this registration link.
                  </p>
                </div>
              )}
            </div>
            <div className={`faq-item ${openFaq === 11 ? 'active' : ''}`} onClick={() => toggleFaq(11)}>
              <div className="faq-question">
                <span>Do you conduct the Yoga Psychotherapy Programs in any other languages?</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 10L12 6" stroke="#333333" strokeWidth="1.33" />
                </svg>
              </div>
              {openFaq === 11 && (
                <div className="faq-answer">
                  <p>As of now we are conducting the programs in English. <br />
                    The Swadhyaya program however, can as of now be also conducted in other Indian languages – Hindi & Marathi<br />
                    The Emo-Energy Reset Workshop can be conducted in Italian and German language.
                    If you would want any of these two programs to be conducted in a language of your choice, please do let us know. The programs will be organised only if there are sufficient numbers of participants for the same (min. 15). <br />
                    To enquire for the same please click here.

                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Contact Section */}
          <div className="contact-section">
            <div className="contact-text">
              <h3>Still Have Questions?</h3>
              <p>Our friendly team is here to help you plan the perfect retreat experience. Get in touch
                for personalized guidance and support.</p>
            </div>

            <div className="line_question"></div>

            <div className="contact-buttons">
              <a href="tel:+917738155500" className="contact-btn primary">
                <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11.052 13.4065C11.2299 13.4882 11.4303 13.5068 11.6202 13.4594C11.8101 13.412 11.9781 13.3013 12.0967 13.1455L12.4025 12.745C12.5629 12.5311 12.771 12.3575 13.0102 12.2379C13.2494 12.1183 13.5131 12.056 13.7805 12.056H16.3644C16.8212 12.056 17.2593 12.2375 17.5824 12.5605C17.9054 12.8836 18.0869 13.3217 18.0869 13.7786V16.3624C18.0869 16.8193 17.9054 17.2574 17.5824 17.5804C17.2593 17.9035 16.8212 18.085 16.3644 18.085C12.2527 18.085 8.30944 16.4516 5.40206 13.5442C2.49468 10.6368 0.861328 6.69359 0.861328 2.58193C0.861328 2.12508 1.04281 1.68694 1.36585 1.3639C1.6889 1.04086 2.12704 0.859375 2.58389 0.859375H5.16773C5.62458 0.859375 6.06272 1.04086 6.38576 1.3639C6.7088 1.68694 6.89028 2.12508 6.89028 2.58193V5.16577C6.89028 5.43319 6.82802 5.69694 6.70843 5.93612C6.58884 6.17531 6.4152 6.38337 6.20126 6.54382L5.79818 6.84613C5.64006 6.96686 5.52862 7.13861 5.48277 7.33219C5.43693 7.52578 5.45951 7.72926 5.54669 7.90809C6.72378 10.2989 8.65972 12.2324 11.052 13.4065Z" stroke="white" strokeWidth="1.72256" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Call us: +91 77381 55500
              </a>
              <a href="tel:+918369667701" className="contact-btn primary">
                <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11.052 13.4065C11.2299 13.4882 11.4303 13.5068 11.6202 13.4594C11.8101 13.412 11.9781 13.3013 12.0967 13.1455L12.4025 12.745C12.5629 12.5311 12.771 12.3575 13.0102 12.2379C13.2494 12.1183 13.5131 12.056 13.7805 12.056H16.3644C16.8212 12.056 17.2593 12.2375 17.5824 12.5605C17.9054 12.8836 18.0869 13.3217 18.0869 13.7786V16.3624C18.0869 16.8193 17.9054 17.2574 17.5824 17.5804C17.2593 17.9035 16.8212 18.085 16.3644 18.085C12.2527 18.085 8.30944 16.4516 5.40206 13.5442C2.49468 10.6368 0.861328 6.69359 0.861328 2.58193C0.861328 2.12508 1.04281 1.68694 1.36585 1.3639C1.6889 1.04086 2.12704 0.859375 2.58389 0.859375H5.16773C5.62458 0.859375 6.06272 1.04086 6.38576 1.3639C6.7088 1.68694 6.89028 2.12508 6.89028 2.58193V5.16577C6.89028 5.43319 6.82802 5.69694 6.70843 5.93612C6.58884 6.17531 6.4152 6.38337 6.20126 6.54382L5.79818 6.84613C5.64006 6.96686 5.52862 7.13861 5.48277 7.33219C5.43693 7.52578 5.45951 7.72926 5.54669 7.90809C6.72378 10.2989 8.65972 12.2324 11.052 13.4065Z" stroke="white" strokeWidth="1.72256" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Call us: +91 83696 67701
              </a>
              <a href="mailto:info@theyogainstitute.org" className="contact-btn secondary" style={{ color: '#CA4625' }}>
                <svg width="21" height="15" viewBox="0 0 21 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.8533 0H1.8167C0.812953 0 0 0.817999 0 1.8167V12.7169C0 13.7215 0.818928 14.5336 1.8167 14.5336H18.8533C19.8486 14.5336 20.67 13.725 20.67 12.7169V1.8167C20.67 0.819775 19.8603 0 18.8533 0ZM18.5989 1.21113L11.6196 8.15363C11.2765 8.49678 10.8203 8.68572 10.335 8.68572C9.84974 8.68572 9.39355 8.49674 9.04926 8.1525L2.07112 1.21113H18.5989ZM1.21113 12.4704V2.06397L6.44476 7.27003L1.21113 12.4704ZM2.07188 13.3225L7.30345 8.12416L8.194 9.01002C8.7659 9.58192 9.52625 9.89685 10.335 9.89685C11.1438 9.89685 11.9041 9.58192 12.4749 9.01115L13.3665 8.12416L18.5981 13.3225H2.07188ZM19.4589 12.4704L14.2252 7.27003L19.4589 2.06397V12.4704Z" fill="#CA4625" />
                </svg>
                Email: info@theyogainstitute.org
              </a>
            </div>
          </div>
        </section>

      </div>
      <Footer />
    </>
  );
}