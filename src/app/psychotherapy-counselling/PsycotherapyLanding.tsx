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
    text: "I am a Doctor, this initiative of TYI has been a boon in times of COVID. We haven't slept or woken up hungry. This is truly a Blessing.",
    name: "Anjali Gupta",
    designation: "Doctor",
    image: "/psychotherapy-counselling/psychotherapy-counselling/images/testimonial-person.webp",
    rating: 5
  },
  {
    id: 2,
    text: "The yoga psychotherapy sessions have transformed my approach to mental health. The holistic integration of mind, body, and energy healing is truly remarkable.",
    name: "Dr. Priya Sharma",
    designation: "Psychologist",
    image: "/psychotherapy-counselling/psychotherapy-counselling/images/testimonial-person.webp",
    rating: 4
  },
  {
    id: 3,
    text: "TYI's approach to counselling goes beyond traditional therapy. The combination of yoga and psychotherapy has helped me find inner peace and emotional balance.",
    name: "Rajesh Kumar",
    designation: "Teacher",
    image: "/psychotherapy-counselling/psychotherapy-counselling/images/testimonial-person.webp",
    rating: 5
  },
  {
    id: 4,
    text: "The holistic approach at TYI has been life-changing. The integration of yoga, meditation, and psychotherapy has helped me overcome anxiety and find my true self.",
    name: "Sarah Johnson",
    designation: "Marketing Manager",
    image: "/psychotherapy-counselling/psychotherapy-counselling/images/testimonial-person.webp",
    rating: 3
  },
  {
    id: 5,
    text: "As a healthcare professional, I was skeptical about yoga psychotherapy, but TYI's evidence-based approach has proven to be incredibly effective for my patients.",
    name: "Dr. Michael Chen",
    designation: "Psychiatrist",
    image: "/psychotherapy-counselling/psychotherapy-counselling/images/testimonial-person.webp",
    rating: 4
  }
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

  // Navigate to external enrollment page for Personal Counselling
  const navigateToEnrollment = () => {
    window.open('https://tyi-test.theyogainstitute.org/enrollment/swadhyaya-and-emo-energy-reset-basic', '_blank');
  };

  // Navigate to external enrollment page for Yoga Psychotherapy
  const navigateToPsychotherapyEnrollment = () => {
    window.open('https://tyi-test.theyogainstitute.org/enrollment/higher-diploma-in-yoga-psychotherapy-Counselling', '_blank');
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
          <span className="title-text-orange">Healing with Yoga</span>
          </div>
         
        </div>
        <div className="cards-container">
          <div className="why-card">
            <div className="card-icon">
              <Image src="/psychotherapy-counselling/psychotherapy-counselling/images/yoga-psychotherapy-icon.svg" alt="Yoga Psychotherapy" width={64} height={64} />
            </div>
            <h3 className="card-title">Yoga Psychotherapy Programs</h3>
            <p className="card-description">Decode blind spots, rebalance emotions, and heal beyond labels with holistic mind-body-energy practices.</p>
          </div>
          <div className="why-card">
            <div className="card-icon">
              <Image src="/psychotherapy-counselling/psychotherapy-counselling/images/advanced-modules-icon.svg" alt="Advanced Modules" width={64} height={64} />
            </div>
            <h3 className="card-title">Advanced Modules</h3>
            <p className="card-description">Deepen self-growth through Swadhyaya and Chakra Psychology, reprogramming patterns and unlocking potentials.</p>
          </div>
          <div className="why-card">
            <div className="card-icon">
              <Image src="/psychotherapy-counselling/psychotherapy-counselling/images/personal-counselling-icon.svg" alt="Personal Counselling" width={64} height={64} />
            </div>
            <h3 className="card-title">Personal Counselling Sessions</h3>
            <p className="card-description">One-on-one guidance to ease stress, heal relationships, and build resilience with yogic wisdom.</p>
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
              <h3 className="highlight-title">Personal Counselling Sessions</h3>
              <div className="highlight-details">
                <div className="detail-block">
                  <p className="detail-subtitle">A Pathway to Inner Balance and Holistic Well-being</p>
                  <p className="detail-description">
                    In the ever-changing journey of life, challenges are inevitable—be it in career, health, relationships, or personal growth. The turbulence of modern living calls for effective strategies to find stability amidst uncertainty, clarity in confusion, and resilience in adversity. 
                  </p>
                  <Link className="know-more-link" href="/counselling-detail">
                    Know More
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M4.67 11.33L11.33 4.67M11.33 4.67V11.33M11.33 4.67H4.67" stroke="#CA4625" strokeWidth="1.6"/>
                    </svg>
                  </Link>
                </div>
                <div className="sessions-available">
                  <h4 className="sessions-title">Available Sessions:</h4>
                  <div className="session-items">
                    <div className="session-item">
                      <span>Single Consultation</span>
                      {/* <button className="view-details">View details</button> */}
                    </div>
                    <div className="session-item">
                      <span>Extended Consultation</span>
                      {/* <button className="view-details">View details</button> */}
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
                    <path d="M4.67 11.33L11.33 4.67M11.33 4.67V11.33M11.33 4.67H4.67" stroke="white" strokeWidth="1.6"/>
                  </svg>
                </Link>
              </div>
            </div>
            <div className="highlight-image">
              <Image src="/psychotherapy-counselling/psychotherapy-counselling/images/personal-counselling.webp" alt="Personal Counselling" width={759} height={536} />
            </div>
          </div>

          {/* Yoga Psychotherapy Program */}
          <div className="highlight-item reverse">
            <div className="highlight-image highlight-image-second">
              <Image src="/psychotherapy-counselling/psychotherapy-counselling/images/yoga-psychotherapy.webp" alt="Yoga Psychotherapy" width={759} height={633} />
            </div>
            <div className="highlight-text">
              <h3 className="highlight-title">Yoga Psychotherapy Program </h3>
              <div className="highlight-details">
                <div className="detail-block">
                  <p className="detail-description">
                    Embark on a transformative journey towards sustainable mental and holistic wellness through a balanced approach that combines guided self-inquiry focused Yoga sessions, subconscious programming and energy rebalancing techniques.  
                  </p>
                  <Link className="know-more-link" href="/psychotherapy-detail">
                    Know More
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M4.67 11.33L11.33 4.67M11.33 4.67V11.33M11.33 4.67H4.67" stroke="#CA4625" strokeWidth="1.6"/>
                    </svg>
                  </Link>
                </div>
                <div className="sessions-available">
                  <h4 className="sessions-title">Available Sessions:</h4>
                  <div className="program-levels">
                    <div className={`level-item ${openLevel === 0 ? 'active' : ''}`} onClick={() => toggleLevel(0)}>
                      <div className="level-header">
                        <span>Level 1 – Certificate Program in Psychotherapy</span>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={openLevel === 0 ? 'rotated' : ''}>
                          <path d="M4 6L8 10L12 6" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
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
                    <div className={`level-item ${openLevel === 1 ? 'active' : ''}`} onClick={() => toggleLevel(1)}>
                      <div className="level-header">
                        <span>Level 2 – Higher Diploma in Yoga Psychotherapy & Counselling</span>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={openLevel === 1 ? 'rotated' : ''}>
                          <path d="M4 6L8 10L12 6" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      {openLevel === 1 && (
                        <div className="level-modules">
                          <p style={{padding: '10px', fontSize: '14px'}}>coming soon...</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="benefits-block">
                  <h4 className="benefits-title">Benefits of Psychotherapy:</h4>
                  <div className="benefits-tags">
                    <span className="benefit-tag">Emotional balance</span>
                    <span className="benefit-tag">Mental clarity</span>
                    <span className="benefit-tag">Holistic healing</span>
                    <span className="benefit-tag">Personal growth</span>
                    <span className="benefit-tag">Healthier Relationships</span>
                    <span className="benefit-tag">Stress Relief</span>
                  </div>
                </div>
                <Link className="book-now-button" href="/psychotherapy-detail#programs-section">
                  Book Now
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M4.67 11.33L11.33 4.67M11.33 4.67V11.33M11.33 4.67H4.67" stroke="white" strokeWidth="1.6"/>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes TYI's Approach Section */}
      <section className="approach-features-section">
        <div className="section-header">
          <h2 className="section-title">What makes TYI&apos;s Approach to </h2>

          <div className='section_styling'>
          <span className="title-text-orange">Counselling & Psychotherapy </span>
          </div>
         
        </div>
        <div className="features-grid">
          <div className="features-row">
            <div className="feature-card">
              <div className="feature-content-wrapper">
              <div className="feature-image">
                  <Image src="/psychotherapy-counselling/psychotherapy-counselling/images/approach-1.webp" alt="Self-Awareness" width={134} height={158} />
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
                  <Image src="/psychotherapy-counselling/psychotherapy-counselling/images/approach-2.webp" alt="Safe Space" width={123} height={153} />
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
                  <Image src="/psychotherapy-counselling/psychotherapy-counselling/images/approach-3.webp" alt="Mind-Body" width={137} height={153} />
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
                  <Image src="/psychotherapy-counselling/psychotherapy-counselling/images/approach-4.webp" alt="Emotional Healing" width={116} height={153} />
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
        <Image src="/psychotherapy-counselling/psychotherapy-counselling/images/bottom-bg.png" alt="" width={1441} height={362} />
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
            <Image src="/psychotherapy-counselling/psychotherapy-counselling/images/unique-approach-opt.webp" alt="Unique Approach" width={443} height={560} />
          </div>
          <div className="approach-accordion">
            <div className={`accordion-item ${openApproach === 0 ? 'active' : ''}`} onClick={() => toggleApproach(0)}>
              <div className="accordion-header">
                <h3>Initial Exploration & Diagnosis</h3>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              {openApproach === 0 && (
                <div className="accordion-content">
                  <div className="content-item">
                   <Image src="/psychotherapy-counselling/psychotherapy-counselling/images/Frame_icon.svg" alt="" width={32} height={32} />
                    <p>Consultation & Assessment — Initial counselling session + Integral Chakra Psychology questionnaire to identify personality patterns and stress factors</p>
                  </div>
                  <div className="content-item">
                  <Image src="/psychotherapy-counselling/psychotherapy-counselling/images/Frame_icon.svg" alt="" width={32} height={32} />
                    <p>Self-Inquiry (Swadhyaya) — Detailed self-exploration to understand inner layers and bring awareness to thought–emotion–energy links.</p>
                  </div>
                </div>
              )}
            </div>
            <div className={`accordion-item ${openApproach === 1 ? 'active' : ''}`} onClick={() => toggleApproach(1)}>
              <div className="accordion-header">
                <h3>Healing & Integration</h3>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              {openApproach === 1 && (
                <div className="accordion-content">
                  <div className="content-item">
                  <Image src="/psychotherapy-counselling/psychotherapy-counselling/images/Frame_icon.svg" alt="" width={32} height={32} />
                    <p>Yogic Healing Sessions — Guided practices combining Asana, Pranayama, and meditation to release stored emotions and restore energy balance.</p>
                  </div>
                  <div className="content-item">
                  <Image src="/psychotherapy-counselling/psychotherapy-counselling/images/Frame_icon.svg" alt="" width={32} height={32} />
                    <p>Energy Rebalancing — Chakra-based techniques to harmonize subtle energies and support holistic well-being.</p>
                  </div>
                </div>
              )}
            </div>
            <div className={`accordion-item ${openApproach === 2 ? 'active' : ''}`} onClick={() => toggleApproach(2)}>
              <div className="accordion-header">
                <h3>Personal Transformation & Growth</h3>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              {openApproach === 2 && (
                <div className="accordion-content">
                  <div className="content-item">
                  <Image src="/psychotherapy-counselling/psychotherapy-counselling/images/Frame_icon.svg" alt="" width={32} height={32} />
                    <p>Ongoing Support — Regular follow-ups to sustain progress, address new challenges, and deepen your practice.</p>
                  </div>
                  <div className="content-item">
                  <Image src="/psychotherapy-counselling/psychotherapy-counselling/images/Frame_icon.svg" alt="" width={32} height={32} />
                    <p>Empowerment Tools — Personalized practices and techniques to maintain emotional balance and continue your journey of self-discovery.</p>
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
                            <Image src="/psychotherapy-counselling/psychotherapy-counselling/images/ci_double.svg" alt="" width={28} height={31} className="quote-mark-image" />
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
              <span>What is Counselling & Psychotherapy?</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 6L8 10L12 6" stroke="#333333" strokeWidth="1.33"/>
              </svg>
            </div>
            {openFaq === 0 && (
              <div className="faq-answer">
                <p>Answer content goes here...</p>
              </div>
            )}
          </div>
          <div className={`faq-item ${openFaq === 1 ? 'active' : ''}`} onClick={() => toggleFaq(1)}>
            <div className="faq-question">
              <span>Who can benefit from these sessions?</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 6L8 10L12 6" stroke="#333333" strokeWidth="1.33"/>
              </svg>
            </div>
            {openFaq === 1 && (
              <div className="faq-answer">
                <p>Answer content goes here...</p>
              </div>
            )}
          </div>
          <div className={`faq-item ${openFaq === 2 ? 'active' : ''}`} onClick={() => toggleFaq(2)}>
            <div className="faq-question">
              <span>How are online sessions conducted?</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 6L8 10L12 6" stroke="#333333" strokeWidth="1.33"/>
              </svg>
            </div>
            {openFaq === 2 && (
              <div className="faq-answer">
                <p>Answer content goes here...</p>
              </div>
            )}
          </div>
          <div className={`faq-item ${openFaq === 3 ? 'active' : ''}`} onClick={() => toggleFaq(3)}>
            <div className="faq-question">
              <span>Is confidentiality guaranteed?</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 6L8 10L12 6" stroke="#333333" strokeWidth="1.33"/>
              </svg>
            </div>
            {openFaq === 3 && (
              <div className="faq-answer">
                <p>Answer content goes here...</p>
              </div>
            )}
          </div>
          <div className={`faq-item ${openFaq === 4 ? 'active' : ''}`} onClick={() => toggleFaq(4)}>
            <div className="faq-question">
              <span>Do I need any prior experience with therapy or yoga?</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 6L8 10L12 6" stroke="#333333" strokeWidth="1.33"/>
              </svg>
            </div>
            {openFaq === 4 && (
              <div className="faq-answer">
                <p>Answer content goes here...</p>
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
            <button className="contact-btn primary">
            <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M11.052 13.4065C11.2299 13.4882 11.4303 13.5068 11.6202 13.4594C11.8101 13.412 11.9781 13.3013 12.0967 13.1455L12.4025 12.745C12.5629 12.5311 12.771 12.3575 13.0102 12.2379C13.2494 12.1183 13.5131 12.056 13.7805 12.056H16.3644C16.8212 12.056 17.2593 12.2375 17.5824 12.5605C17.9054 12.8836 18.0869 13.3217 18.0869 13.7786V16.3624C18.0869 16.8193 17.9054 17.2574 17.5824 17.5804C17.2593 17.9035 16.8212 18.085 16.3644 18.085C12.2527 18.085 8.30944 16.4516 5.40206 13.5442C2.49468 10.6368 0.861328 6.69359 0.861328 2.58193C0.861328 2.12508 1.04281 1.68694 1.36585 1.3639C1.6889 1.04086 2.12704 0.859375 2.58389 0.859375H5.16773C5.62458 0.859375 6.06272 1.04086 6.38576 1.3639C6.7088 1.68694 6.89028 2.12508 6.89028 2.58193V5.16577C6.89028 5.43319 6.82802 5.69694 6.70843 5.93612C6.58884 6.17531 6.4152 6.38337 6.20126 6.54382L5.79818 6.84613C5.64006 6.96686 5.52862 7.13861 5.48277 7.33219C5.43693 7.52578 5.45951 7.72926 5.54669 7.90809C6.72378 10.2989 8.65972 12.2324 11.052 13.4065Z" stroke="white" stroke-width="1.72256" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              Call us: +91 7710969588
            </button>
            <button className="contact-btn secondary" style={{color: '#CA4625'}}>
            <svg width="21" height="15" viewBox="0 0 21 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M18.8533 0H1.8167C0.812953 0 0 0.817999 0 1.8167V12.7169C0 13.7215 0.818928 14.5336 1.8167 14.5336H18.8533C19.8486 14.5336 20.67 13.725 20.67 12.7169V1.8167C20.67 0.819775 19.8603 0 18.8533 0ZM18.5989 1.21113L11.6196 8.15363C11.2765 8.49678 10.8203 8.68572 10.335 8.68572C9.84974 8.68572 9.39355 8.49674 9.04926 8.1525L2.07112 1.21113H18.5989ZM1.21113 12.4704V2.06397L6.44476 7.27003L1.21113 12.4704ZM2.07188 13.3225L7.30345 8.12416L8.194 9.01002C8.7659 9.58192 9.52625 9.89685 10.335 9.89685C11.1438 9.89685 11.9041 9.58192 12.4749 9.01115L13.3665 8.12416L18.5981 13.3225H2.07188ZM19.4589 12.4704L14.2252 7.27003L19.4589 2.06397V12.4704Z" fill="#CA4625" />
              </svg>
              Email: info@alibagretreat.com
            </button>
          </div>
        </div>
      </section>

    </div>
     <Footer />
     </>
  );
}