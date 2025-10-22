'use client'

import React, { useState } from 'react';
import Image from 'next/image';
import './PsycotherapyLanding.scss';

export default function PsycotherapyLanding() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [openApproach, setOpenApproach] = useState<number>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const toggleApproach = (index: number) => {
    setOpenApproach(openApproach === index ? -1 : index);
  };

  return (
    <div className="psychotherapy-landing">
      {/* Decorative Top */}
      <div className="decorative-top">
        <Image src="/assets/images/decorative-top.svg" alt="" width={1296} height={38} />
      </div>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="gradient-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Yoga Psychotherapy and Counselling</h1>
          <p className="hero-subtitle">Emotions, Energy & Body Healing</p>
          <button className="cta-button">Start your Journey</button>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="why-choose-section">
        <div className="section-header">
          <h2 className="section-title">Why Choose the  Healing with Yoga  </h2>
          <div className="title-underline">
            <Image src="/assets/images/underline-1.svg" alt="" width={409} height={3} />
          </div>
        </div>
        <div className="cards-container">
          <div className="why-card">
            <div className="card-icon">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                <rect width="64" height="64" fill="white"/>
                <path d="M20.49 0.18H43.51V39.37H20.49V0.18Z" stroke="black" strokeWidth="2"/>
                <path d="M27.8 6.44V33.28" stroke="#CA4625" strokeWidth="2"/>
                <path d="M0 18.7H64V57.61H0V18.7Z" fill="black"/>
              </svg>
            </div>
            <h3 className="card-title">Yoga Psychotherapy Programs</h3>
            <p className="card-description">Decode blind spots, rebalance emotions, and heal beyond labels with holistic mind-body-energy practices.</p>
          </div>
          <div className="why-card">
            <div className="card-icon">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                <rect width="64" height="64" fill="white"/>
                <circle cx="32" cy="32" r="28" stroke="black" strokeWidth="2"/>
                <path d="M32 4V60" stroke="#CA4625" strokeWidth="2"/>
                <circle cx="32" cy="32" r="12" fill="black"/>
              </svg>
            </div>
            <h3 className="card-title">Advanced Modules</h3>
            <p className="card-description">Deepen self-growth through Swadhyaya and Chakra Psychology, reprogramming patterns and unlocking potentials.</p>
          </div>
          <div className="why-card">
            <div className="card-icon">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                <rect width="64" height="64" fill="white"/>
                <path d="M12 28L32 8L52 28" stroke="black" strokeWidth="2"/>
                <path d="M16 24V56H48V24" stroke="black" strokeWidth="2"/>
                <rect x="24" y="40" width="16" height="16" fill="#CA4625"/>
              </svg>
            </div>
            <h3 className="card-title">Personal Counselling Sessions</h3>
            <p className="card-description">One-on-one guidance to ease stress, heal relationships, and build resilience with yogic wisdom.</p>
          </div>
        </div>
      </section>

      {/* Highlight Section */}
      <section className="highlight-section">
        <div className="section-header">
          <h2 className="section-title">Highlight of  Transmissive Sessions</h2>
          <div className="title-underline">
            <Image src="/assets/images/underline-2.svg" alt="" width={496} height={3} />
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
                  <a href="#" className="know-more-link">
                    Know More
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M4.67 4.67L11.33 11.33M11.33 11.33V4.67M11.33 11.33H4.67" stroke="#CA4625" strokeWidth="1.6"/>
                    </svg>
                  </a>
                </div>
                <div className="sessions-available">
                  <h4 className="sessions-title">Available Sessions:</h4>
                  <div className="session-items">
                    <div className="session-item">
                      <span>Single Consultation</span>
                      <button className="view-details">View details</button>
                    </div>
                    <div className="session-item">
                      <span>Extended Consultation</span>
                      <button className="view-details">View details</button>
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
                <button className="book-now-button">
                  Book Now
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M4.67 4.67L11.33 11.33M11.33 11.33V4.67M11.33 11.33H4.67" stroke="white" strokeWidth="1.6"/>
                  </svg>
                </button>
              </div>
            </div>
            <div className="highlight-image">
              <Image src="/assets/images/personal-counselling.png" alt="Personal Counselling" width={759} height={536} />
            </div>
          </div>

          {/* Yoga Psychotherapy Program */}
          <div className="highlight-item reverse">
            <div className="highlight-image">
              <Image src="/assets/images/yoga-psychotherapy.png" alt="Yoga Psychotherapy" width={759} height={633} />
            </div>
            <div className="highlight-text">
              <h3 className="highlight-title">Yoga Psychotherapy Program </h3>
              <div className="highlight-details">
                <div className="detail-block">
                  <p className="detail-description">
                    Embark on a transformative journey towards sustainable mental and holistic wellness through a balanced approach that combines guided self-inquiry focused Yoga sessions, subconscious programming and energy rebalancing techniques.
                  </p>
                  <a href="#" className="know-more-link">
                    Know More
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M4.67 4.67L11.33 11.33M11.33 11.33V4.67M11.33 11.33H4.67" stroke="#CA4625" strokeWidth="1.6"/>
                    </svg>
                  </a>
                </div>
                <div className="sessions-available">
                  <h4 className="sessions-title">Available Sessions:</h4>
                  <div className="program-levels">
                    <div className="level-item">
                      <div className="level-header">
                        <span>Level 1 – Certificate Program in Psychotherapy</span>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M4.82 6.5L11.17 10.18" stroke="black" strokeWidth="1.6"/>
                        </svg>
                      </div>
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
                    </div>
                    <div className="level-item">
                      <div className="level-header">
                        <span>Level 2 – Higher Diploma in Yoga Psychotherapy & Counselling</span>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M4.82 6.5L11.17 10.18" stroke="black" strokeWidth="1.6"/>
                        </svg>
                      </div>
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
                <button className="book-now-button">
                  Book Now
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M4.67 4.67L11.33 11.33M11.33 11.33V4.67M11.33 11.33H4.67" stroke="white" strokeWidth="1.6"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes TYI's Approach Section */}
      <section className="approach-features-section">
        <div className="section-header">
          <h2 className="section-title">What makes TYI's Approach to Counselling & Psychotherapy</h2>
          <div className="title-underline">
            <Image src="/assets/images/underline-3.svg" alt="" width={645} height={3} />
          </div>
        </div>
        <div className="features-grid">
          <div className="features-row">
            <div className="feature-card">
              <div className="feature-content-wrapper">
                <div className="feature-image">
                  <Image src="/assets/images/approach-1-19af5c.png" alt="Self-Awareness" width={134} height={158} />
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
                  <Image src="/assets/images/approach-2-27a242.png" alt="Safe Space" width={123} height={153} />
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
                  <Image src="/assets/images/approach-3-3f0f78.png" alt="Mind-Body" width={137} height={153} />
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
                  <Image src="/assets/images/approach-4-97348c.png" alt="Emotional Healing" width={116} height={153} />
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
        <Image src="/assets/images/bottom-bg.png" alt="" width={1441} height={362} />
      </div>

      {/* Unique Approach Section */}
      <section className="unique-approach-section">
        <div className="section-header">
          <h2 className="section-title">TYI's Unique Approach</h2>
          <div className="title-underline orange">
            <Image src="/assets/images/underline-4.svg" alt="" width={197} height={3} />
          </div>
        </div>
        <div className="approach-content">
          <div className="approach-image">
            <Image src="/assets/images/unique-approach.png" alt="Unique Approach" width={443} height={560} />
          </div>
          <div className="approach-accordion">
            <div className={`accordion-item ${openApproach === 0 ? 'active' : ''}`} onClick={() => toggleApproach(0)}>
              <div className="accordion-header">
                <h3>Initial Exploration & Diagnosis</h3>
                <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                  <path d="M2.5 2.5L27.5 27.5M27.5 27.5V2.5M27.5 27.5H2.5" stroke="black" strokeWidth="2"/>
                </svg>
              </div>
              {openApproach === 0 && (
                <div className="accordion-content">
                  <div className="content-item">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                      <circle cx="20" cy="20" r="19" stroke="black" strokeWidth="1"/>
                      <path d="M15 20L18 23L25 16" stroke="black" strokeWidth="2"/>
                    </svg>
                    <p>Consultation & Assessment — Initial counselling session + Integral Chakra Psychology questionnaire to identify personality patterns and stress factors</p>
                  </div>
                  <div className="content-item">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                      <circle cx="20" cy="20" r="19" stroke="black" strokeWidth="1"/>
                      <path d="M15 20L18 23L25 16" stroke="black" strokeWidth="2"/>
                    </svg>
                    <p>Self-Inquiry (Swadhyaya) — Detailed self-exploration to understand inner layers and bring awareness to thought–emotion–energy links.</p>
                  </div>
                </div>
              )}
            </div>
            <div className={`accordion-item ${openApproach === 1 ? 'active' : ''}`} onClick={() => toggleApproach(1)}>
              <div className="accordion-header">
                <h3>Healing & Integration</h3>
                <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                  <path d="M2.5 2.5L27.5 27.5M27.5 27.5V2.5M27.5 27.5H2.5" stroke="black" strokeWidth="2"/>
                </svg>
              </div>
              {openApproach === 1 && (
                <div className="accordion-content">
                  <div className="content-item">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                      <circle cx="20" cy="20" r="19" stroke="black" strokeWidth="1"/>
                      <path d="M15 20L18 23L25 16" stroke="black" strokeWidth="2"/>
                    </svg>
                    <p>Yogic Healing Sessions — Guided practices combining Asana, Pranayama, and meditation to release stored emotions and restore energy balance.</p>
                  </div>
                  <div className="content-item">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                      <circle cx="20" cy="20" r="19" stroke="black" strokeWidth="1"/>
                      <path d="M15 20L18 23L25 16" stroke="black" strokeWidth="2"/>
                    </svg>
                    <p>Energy Rebalancing — Chakra-based techniques to harmonize subtle energies and support holistic well-being.</p>
                  </div>
                </div>
              )}
            </div>
            <div className={`accordion-item ${openApproach === 2 ? 'active' : ''}`} onClick={() => toggleApproach(2)}>
              <div className="accordion-header">
                <h3>Personal Transformation & Growth</h3>
                <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                  <path d="M2.5 2.5L27.5 27.5M27.5 27.5V2.5M27.5 27.5H2.5" stroke="black" strokeWidth="2"/>
                </svg>
              </div>
              {openApproach === 2 && (
                <div className="accordion-content">
                  <div className="content-item">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                      <circle cx="20" cy="20" r="19" stroke="black" strokeWidth="1"/>
                      <path d="M15 20L18 23L25 16" stroke="black" strokeWidth="2"/>
                    </svg>
                    <p>Ongoing Support — Regular follow-ups to sustain progress, address new challenges, and deepen your practice.</p>
                  </div>
                  <div className="content-item">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                      <circle cx="20" cy="20" r="19" stroke="black" strokeWidth="1"/>
                      <path d="M15 20L18 23L25 16" stroke="black" strokeWidth="2"/>
                    </svg>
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
          <h2 className="section-title">Stories of  Healing & Transformation</h2>
          <div className="title-underline orange">
            <Image src="/assets/images/underline-5.svg" alt="" width={512} height={3} />
          </div>
        </div>
        <div className="testimonials-slider">
          <div className="testimonial-card">
            <div className="testimonial-content">
              <div className="stars">
                <Image src="/assets/images/stars.svg" alt="5 stars" width={155} height={31} />
              </div>
              <p className="testimonial-text">
                "I am a Doctor, this initiative of TYI has been a boon in times of COVID. We haven't slept or woken up hungry. This is truly a Blessing."
              </p>
              <div className="testimonial-author">
                <strong>Anjali Gupta</strong>
                <span>Doctor</span>
              </div>
              <div className="quote-mark">❝</div>
              <div className="what-they-say">what are they say?</div>
            </div>
            <div className="testimonial-image">
              <Image src="/assets/images/testimonial-person-231c05.png" alt="Anjali Gupta" width={309} height={459} />
            </div>
          </div>
          <div className="testimonial-indicators">
            <Image src="/assets/images/indicators.svg" alt="Indicators" width={22} height={10} />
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
          <div className="contact-buttons">
            <button className="contact-btn primary">
              <svg width="21" height="21" viewBox="0 0 21 21" fill="none">
                <path d="M18.5 13.5V16.5C18.5 17.6 17.6 18.5 16.5 18.5H13.5" stroke="white" strokeWidth="2"/>
                <path d="M2.5 7.5V4.5C2.5 3.4 3.4 2.5 4.5 2.5H7.5" stroke="white" strokeWidth="2"/>
              </svg>
              Call us: +91 7710969588
            </button>
            <button className="contact-btn secondary">
              <svg width="21" height="21" viewBox="0 0 21 21" fill="none">
                <rect x="3" y="5" width="15" height="11" stroke="black" strokeWidth="2"/>
                <path d="M3 5L10.5 11L18 5" stroke="black" strokeWidth="2"/>
              </svg>
              Email: info@alibagretreat.com
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}