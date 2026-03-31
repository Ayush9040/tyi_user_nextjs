'use client'

import React, { useState, useEffect } from 'react'
import './style.scss'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import axios from 'axios'

import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input'
import 'react-phone-number-input/style.css'
import { parsePhoneNumberFromString } from 'libphonenumber-js/max'
import { cmsBaseDomain } from '@/lib/appSettings'
import { useAppSelector } from '@/Redux/hooks'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

// FAQ Data matching Figma content
const faqData = [
  {
    id: 1,
    question: 'How can I get in touch with your team?',
    answer:
      'You can reach our team by filling out the contact form on this page, emailing us at info@theyogainstitute.org, or calling us at +91-7738155500 during business hours.',
  },
  {
    id: 2,
    question: 'What is your typical response time?',
    answer:
      'We typically respond to all inquiries within 24–48 business hours. For urgent matters, we recommend calling us directly.',
  },
  {
    id: 3,
    question: 'Can I visit your office in person?',
    answer:
      'Yes, you are welcome to visit us at Shri Yogendra Marg, Prabhat Colony, Santacruz East, Mumbai – 400055. Our office is open Monday to Saturday, 8:00 AM to 6:00 PM.',
  },
  {
    id: 4,
    question: 'Who should I contact for support or general inquiries?',
    answer:
      'For general inquiries, please email info@theyogainstitute.org. For course-specific questions, you can contact our admissions team directly.',
  },
  {
    id: 5,
    question: 'Can I reach out outside regular business hours?',
    answer:
      'While our team is available during business hours (Mon–Sat, 8 AM – 6 PM), you can leave us a message or email at any time and we will get back to you on the next business day.',
  },
]

interface ContactProps {
  // Define any props here if needed, or leave empty if none
}

const ContactClient: React.FC<ContactProps> = (props) => {
  const router = useRouter()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    getMessage: '',
    contact: '',
  })

  const [empty, setEmpty] = useState(0)
  const [phoneNumber, setPhoneNumber] = useState({ dialCode: '', mobile: '' })
  const [modal, setModal] = useState<string | false>(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const handlePhoneChange = (value: string | undefined) => {
    if (value) {
      try {
        const parsed = parsePhoneNumberFromString(value)
        if (parsed) {
          setPhoneNumber({
            dialCode: parsed.countryCallingCode as string,
            mobile: parsed.nationalNumber as string,
          })
        } else {
          setPhoneNumber({ dialCode: '', mobile: value })
        }
      } catch {
        setPhoneNumber({ dialCode: '', mobile: value })
      }
    } else {
      setPhoneNumber({ dialCode: '', mobile: '' })
    }
    setFormData({ ...formData, contact: value || '' })
  }

  const authState = useAppSelector((state: any) => state.auth)
  const user = authState?.user?.data

  useEffect(() => {
    if (user?.firstName) {
      setFormData((prev) => ({
        ...prev,
        name: `${user.firstName} ${user.lastName || ''}`.trim(),
      }))
    }
    if (user?.phoneNumber) {
      const fullPhone = `+${user.dialCode || '91'}${user.phoneNumber}`
      setFormData((prev) => ({ ...prev, contact: fullPhone }))
      setPhoneNumber({ dialCode: user.dialCode || '91', mobile: user.phoneNumber })
    }
    if (user?.email) {
      setFormData((prev) => ({ ...prev, email: user.email }))
    }
  }, [user])

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(String(email).toLowerCase())
  }

  const handleEmpty = async () => {
    setEmpty(0)
    let hasError = false

    if (!formData.name || formData.name.trim() === '') {
      setEmpty(1)
      hasError = true
    } else if (!validateEmail(formData.email)) {
      setEmpty(2)
      hasError = true
    } else if (
      !formData.contact ||
      !isValidPhoneNumber(formData.contact)
    ) {
      setEmpty(3)
      hasError = true
    } else if (!formData.getMessage || formData.getMessage.trim() === '') {
      setEmpty(8)
      hasError = true
    }

    if (!hasError) {
      await handleSubmit()
    }
  }

  const handleSubmit = async () => {
    try {
      await axios.post(`${cmsBaseDomain}/contactUs`, {
        fullName: formData.name,
        comment: formData.getMessage,
        email: formData.email,
        dialCode: phoneNumber.dialCode || '91',
        contactNo: phoneNumber.mobile,
      })
      setModal('success')
    } catch {
      setModal('error')
    }
  }

  const handleClose = () => {
    router.push('/')
  }

  const toggleFaq = (id: number) => {
    setOpenFaq(openFaq === id ? null : id)
  }

  return (
    <div className="contact-page">
      <Header />

      {/* Hero Banner Section */}
      <div className="contact-hero-parent">
        <section className="contact-hero">
        <Image
          src="/assets/images/contact_desktop.webp"
          alt="Contact Us"
          fill
          className="contact-hero__img"
          priority
        />
        <div className="contact-hero__overlay"></div>
        <div className="contact-hero__content">
          <h1 className="contact-hero__title">Contact Us</h1>
          <p className="contact-hero__subtitle">
            Our team is happy to answer any questions you have.
            <br className="desktop-only" />
            Fill out the form below, and we'll be in touch as soon as possible.
          </p>
        </div>
      </section>
      </div>

      {/* Connect With Experts Section */}
      <section className="contact-connect">
        <div className="contact-connect__container">
          <h2 className="contact-connect__section-title">Connect With Our Experts</h2>
          <p className="contact-connect__section-desc">We'd love to hear from you. Please fill out this form.</p>

          <div className="contact-connect__split-view">
            {/* Left: Map & Info */}
            <div className="contact-connect__info-side">
              <div className="contact-connect__map-wrapper">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.589139857!2d72.8448372!3d19.0760136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9b888ae67fd%3A0xe0b9a2e14e5e5db!2sThe%20Yoga%20Institute!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="The Yoga Institute Map"
                ></iframe>
              </div>
              <div className="contact-connect__details">
                <div className="contact-connect__detail-item">
                  <div className="contact-connect__icon-box">
                     <Image
                                                    src="/contact/location_contact.svg"
                                                    alt="Women meditating together in a park"
                                                    fill
                                                    priority
                                                />
                  </div>
                  <p>Shri Yogendra Marg, Prabhat Colony, Santacruz East, Mumbai - 400055 India</p>
                </div>
                <div className="contact-connect__detail-item">
                  <div className="contact-connect__icon-box">
                    <Image
                                                    src="/contact/location_contact.svg"
                                                    alt="Women meditating together in a park"
                                                    fill
                                                    priority
                                                />
                  </div>
                  <p>+91-7738155500, +91-22-26110506, <br />+91-22-26103568, +91-7045558181</p>
                </div>
                <div className="contact-connect__detail-item">
                  <div className="contact-connect__icon-box">
                    <Image
                                                    src="/contact/mail_contact.svg"
                                                    alt="Women meditating together in a park"
                                                    fill
                                                    priority
                                                />
                  </div>
                  <p>info@theyogainstitute.org</p>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <form className="contact-connect__form-side" onSubmit={(e) => { e.preventDefault(); handleEmpty(); }}>
              <div className="contact-connect__field">
                <label>Full name<span>*</span></label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={empty === 1 ? 'error' : ''}
                />
              </div>
              <div className="contact-connect__field">
                <label>Email id<span>*</span></label>
                <input
                  type="email"
                  placeholder="Enter your email id"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={empty === 2 ? 'error' : ''}
                />
              </div>
              <div className="contact-connect__field">
                <label>Mobile Number<span>*</span></label>
                <div className={`contact-connect__phone-input-wrapper ${empty === 3 ? 'error' : ''}`}>
                  <PhoneInput
                    defaultCountry="IN"
                    value={formData.contact}
                    onChange={handlePhoneChange}
                    placeholder="Enter your mobile number"
                  />
                </div>
              </div>
              <div className="contact-connect__field">
                <label>Add your Comment</label>
                <textarea
                  placeholder="Enter your Comments"
                  value={formData.getMessage}
                  onChange={(e) => setFormData({ ...formData, getMessage: e.target.value })}
                  className={empty === 8 ? 'error' : ''}
                />
              </div>
              <button type="submit" className="contact-connect__submit-btn">Submit</button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="contact-faq">
        <div className="contact-faq__container">
          <h2 className="contact-faq__title">FAQ (Frequently asked question)</h2>
          <p className="contact-faq__desc">Find answers to the most common questions about us.</p>

          <div className="contact-faq__list">
            {faqData.map((faq) => (
              <div key={faq.id} className={`contact-faq__item ${openFaq === faq.id ? 'active' : ''}`}>
                <button
                  className="contact-faq__question"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={openFaq === faq.id}
                >
                  <span>{faq.question}</span>
                  <div className="contact-faq__icon">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </div>
                </button>
                <div className="contact-faq__answer">
                  <div className="contact-faq__answer-content">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      {/* Success / Error Modal */}
      {modal && (
        <div className="contact-modal__overlay">
          <div className="contact-modal__card">
            <button className="contact-modal__close" onClick={() => setModal(false)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            {modal === 'success' ? (
              <div className="contact-modal__content success">
                <div className="contact-modal__icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <h3>Thank You!</h3>
                <p>Our team will review your submission and get back to you within 24-48 hours.</p>
                <button className="contact-modal__action-btn" onClick={handleClose}>Return to Home</button>
              </div>
            ) : (
              <div className="contact-modal__content error">
                <div className="contact-modal__icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="15" y1="9" x2="9" y2="15"></line>
                    <line x1="9" y1="9" x2="15" y2="15"></line>
                  </svg>
                </div>
                <h3>Error Occurred</h3>
                <p>Sorry, something went wrong. Please try again or contact info@theyogainstitute.org.</p>
                <button className="contact-modal__action-btn" onClick={() => setModal(false)}>Close</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default ContactClient
