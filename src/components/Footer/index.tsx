import React from 'react'
import Image from 'next/image'
import './styles.scss'
import { BASE_URL_BOOK_BUTTON, BASE_URL_LOGO } from '@/lib/endpoints'
import {
  email2,
  location1,
  years,
  teachers,
  lives,
  facebook,
  instagram,
  twitter,
  youtube,
  linkedin,
  publication,
  mobile,
} from '../../../public/assets/icons/icon'
import Link from 'next/link'
import baseDomain, { homeAssets } from '../../../public/assets/images/imageAsset'

const Footer = () => {
  return (
    <footer className="footer-container global-padding">
      {/* Desktop Layout (≥1024px) */}
      <div className="footer-desktop">
        <div className="footer__column footer__column--branding">
          <div className="footer__logo-section">
            <div className="footer__logo-wrapper">
              <a href="https://theyogainstitute.org/" className="footer__logo-link">
                <Image
                  src='/assets/footer/footer_new_logo.svg'
                  alt="The Yoga Institute Logo"
                  width={150}
                  height={60}
                  className="footer__logo"
                />
              </a>
            </div>
            {/* <p className="footer__estd">ESTD 1918</p> */}
            {/* <h2 className="footer__institute-name">The Yoga Institute</h2> */}
          </div>

          <div className="footer__contact-info">
            <div className="footer__contact-item">
              <span className="footer__contact-icon"><Image src='/assets/footer/location_on.svg' alt='location' width={24} height={24} /></span>
              <a
                href="https://www.google.com/maps/place/The+Yoga+Institute/@19.085104,72.843153,16z/data=!4m5!3m4!1s0x0:0xb1b1dcb9c91cb9a!8m2!3d19.0851499!4d72.8431203?hl=en&shorturl=1"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__contact-link"
              >
                Shri, Yogendra Marg, Prabhat Colony, Santacruz East, Mumbai, Maharashtra 400055
              </a>
            </div>

            <div className="footer__contact-item" style={{ alignItems: 'center' }}>
              <span className="footer__contact-icon"><Image src='/assets/footer/email.svg' alt='location' width={24} height={24} /></span>
              <a href="mailto:info@theyogainstitute.org" className="footer__contact-link">
                info@theyogainstitute.org
              </a>
            </div>

            <div className="footer__contact-item">
              <span className="footer__contact-icon"><Image src='/assets/footer/call.svg' alt='location' width={24} height={24} /></span>
              <div className="footer__phone-numbers">
                <a href="tel:+917738155500" className="footer__contact-link">+91-7738155500, </a>
                <a href="tel:+912226110506" className="footer__contact-link">+91-22-26110506, </a>
                <a href="tel:+912226103568" className="footer__contact-link">+91-22-26103568, </a>
                <a href="tel:+917045558181" className="footer__contact-link">+91-7045558181</a>
              </div>
            </div>
          </div>

          <div className="footer__stats-grid">
            <div className="footer__stat-item">
              <div className="footer__stat-icon">{years}</div>
              <div className="footer__stat-content">
                <p className="footer__stat-number">105+</p>
                <span className="footer__stat-label">Number of Years</span>
              </div>
            </div>
            <div className="footer__stat-item">
              <div className="footer__stat-icon">{lives}</div>
              <div className="footer__stat-content">
                <p className="footer__stat-number">10cr+</p>
                <span className="footer__stat-label">Lives Touched</span>
              </div>
            </div>
            <div className="footer__stat-item">
              <div className="footer__stat-icon">{teachers}</div>
              <div className="footer__stat-content">
                <p className="footer__stat-number">1L+</p>
                <span className="footer__stat-label">Teachers Certified</span>
              </div>
            </div>
            <div className="footer__stat-item">
              <div className="footer__stat-icon">{publication}</div>
              <div className="footer__stat-content">
                <p className="footer__stat-number">500+</p>
                <span className="footer__stat-label">Publications</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer__column footer__column--quick-links">
          <h3 className="footer__section-heading">Quick Links</h3>
          <ul className="footer__links-list">
            <li>
              <Link href={`${BASE_URL_LOGO}about`} className="footer__link">
                About
              </Link>
            </li>
            <li>
              <Link href={`${BASE_URL_LOGO}recommended-blogs`} className="footer__link">
                Blog
              </Link>
            </li>
            <li>
              <Link href={`${BASE_URL_LOGO}image-gallery`} className="footer__link">
                Press and Media
              </Link>
            </li>
            <li>
              <Link href={`${BASE_URL_LOGO}#`} className="footer__link">
                E-Brochure
              </Link>
            </li>
            <li>
              <Link href={`${BASE_URL_LOGO}csr`} className="footer__link">
                CSR
              </Link>
            </li>
            <li>
              <Link href={`${BASE_URL_LOGO}our-branches`} className="footer__link">
                Branches
              </Link>
            </li>
            <li>
              <Link href={`${BASE_URL_LOGO}terms-and-conditions`} className="footer__link">
                Terms and conditions
              </Link>
            </li>
            <li>
              <Link href={`${BASE_URL_LOGO}privacy-policy`} className="footer__link">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        <div className="footer__column footer__column--offerings">
          <div className="footer__section">
            <h3 className="footer__section-heading">Offerings</h3>
            <ul className="footer__links-list">
              <li>
                <Link href={`${BASE_URL_LOGO}courses`} className="footer__link">
                  Courses
                </Link>
              </li>
              <li>
                <Link href={`${BASE_URL_LOGO}nutri-diet`} className="footer__link">
                  Nutri diet
                </Link>
              </li>
              <li>
                <Link href={`${BASE_URL_LOGO}corporate-workshops`} className="footer__link">
                  Corporate workshops
                </Link>
              </li>
              <li>
                <Link href={`${BASE_URL_LOGO}nispand`} className="footer__link">
                  Nispand
                </Link>
              </li>
            </ul>
          </div>
          <div className="footer__section">
            <h3 className="footer__section-heading">Resources</h3>
            <ul className="footer__links-list">
              <li>
                <Link href={`${BASE_URL_LOGO}events`} className="footer__link">
                  Events
                </Link>
              </li>
              <li>
                <Link href={`${BASE_URL_LOGO}gallery`} className="footer__link">
                  Gallery
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__column footer__column--social">
          <h3 className="footer__section-heading">Connect with us</h3>
          <ul className="footer__social-list">
            <li>
              <a
                href="https://twitter.com/tyi_official?ref_src=twsrc%5Egoogle%7Ctwcamp%5Eserp%7Ctwgr%5Eauthor"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="Twitter"
              >
                <Image
                  src="/assets/footer/twitter.svg"
                  alt="Twitter icon"
                  width={24}
                  height={24}
                />
                <span className="footer__social-text">X (Twitter)</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.facebook.com/theyogainstituteofficial/."
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="Facebook"
              >
                <Image
                  src="/assets/footer/fb.svg"
                  alt="Twitter icon"
                  width={24}
                  height={24}
                />
                <span className="footer__social-text">Facebook</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.youtube.com/c/theyogainstituteofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="YouTube"
              >
                <Image
                  src="/assets/footer/yt.svg"
                  alt="Twitter icon"
                  width={24}
                  height={24}
                />
                <span className="footer__social-text">Youtube</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/theyogainstituteofficial/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="Instagram"
              >
                <Image
                  src="/assets/footer/it.svg"
                  alt="Twitter icon"
                  width={24}
                  height={24}
                />
                <span className="footer__social-text">Instagram</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/company/theyogainstituteofficial/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="LinkedIn"
              >
                <Image
                  src="/assets/footer/link.svg"
                  alt="Twitter icon"
                  width={24}
                  height={24}
                />
                <span className="footer__social-text">LinkedIn</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Mobile Layout (<1024px) */}
      <div className="footer-mobile">
        <div className="footer-mobile__logo-section">
          <div className="footer-mobile__logo-wrapper">
            <a href="https://theyogainstitute.org/" className="footer-mobile__logo-link">
              <Image
                src={`${baseDomain}${homeAssets.homeAsset70}`}
                alt="The Yoga Institute Logo"
                width={150}
                height={60}
                className="footer-mobile__logo"
              />
            </a>
          </div>
          {/* <p className="footer-mobile__estd">ESTD 1918</p>
          <h2 className="footer-mobile__institute-name">The Yoga Institute</h2> */}
        </div>

        <div className="footer-mobile__contact-info">
          <div className="footer-mobile__contact-item">
            <span className="footer-mobile__contact-icon"><Image src='/assets/footer/location_on.svg' alt='location' width={24} height={24} /></span>
            <a
              href="https://www.google.com/maps/place/The+Yoga+Institute/@19.085104,72.843153,16z/data=!4m5!3m4!1s0x0:0xb1b1dcb9c91cb9a!8m2!3d19.0851499!4d72.8431203?hl=en&shorturl=1"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-mobile__contact-link"
            >
              Shri, Yogendra Marg, Prabhat Colony, Santacruz East, Mumbai, Maharashtra 400055
            </a>
          </div>

          <div className="footer-mobile__contact-item">
            <span className="footer-mobile__contact-icon"><Image src='/assets/footer/email.svg' alt='location' width={24} height={24} /></span>
            <a href="mailto:info@theyogainstitute.org" className="footer-mobile__contact-link">
              info@theyogainstitute.org
            </a>
          </div>

          <div className="footer-mobile__contact-item">
            <span className="footer-mobile__contact-icon"><Image src='/assets/footer/call.svg' alt='location' width={24} height={24} /></span>
            <div className="footer-mobile__phone-numbers">
              <a href="tel:+917738155500" className="footer-mobile__contact-link">+91-7738155500, </a>
              <a href="tel:+912226110506" className="footer-mobile__contact-link">+91-22-26110506, </a>
              <a href="tel:+912226103568" className="footer-mobile__contact-link">+91-22-26103568, </a>
              <a href="tel:+917045558181" className="footer-mobile__contact-link">+91-7045558181</a>
            </div>
          </div>
        </div>

        <div className="footer-mobile__stats">
          <div className="footer-mobile__stat-item">
            <div className="footer-mobile__stat-icon">{years}</div>
            <div className="footer-mobile__stat-content">
              <p className="footer-mobile__stat-number">105+</p>
              <span className="footer-mobile__stat-label">Number of Years</span>
            </div>
          </div>
          <div className="footer-mobile__stat-item">
            <div className="footer-mobile__stat-icon">{lives}</div>
            <div className="footer-mobile__stat-content">
              <p className="footer-mobile__stat-number">10cr+</p>
              <span className="footer-mobile__stat-label">Lives Touched</span>
            </div>
          </div>
          <div className="footer-mobile__stat-item">
            <div className="footer-mobile__stat-icon">{teachers}</div>
            <div className="footer-mobile__stat-content">
              <p className="footer-mobile__stat-number">1L+</p>
              <span className="footer-mobile__stat-label">Teachers Certified</span>
            </div>
          </div>
          <div className="footer-mobile__stat-item">
            <div className="footer-mobile__stat-icon">{publication}</div>
            <div className="footer-mobile__stat-content">
              <p className="footer-mobile__stat-number">500+</p>
              <span className="footer-mobile__stat-label">Publications</span>
            </div>
          </div>
        </div>

        <div className="footer-mobile__navigation">
          <div className="footer-mobile__nav-column">
            <h3 className="footer-mobile__section-heading">Quick Links</h3>
            <ul className="footer-mobile__links-list">
              <li>
                <Link href={`${BASE_URL_LOGO}about`} className="footer-mobile__link">
                  About
                </Link>
              </li>
              <li>
                <Link href={`${BASE_URL_LOGO}recommended-blogs`} className="footer-mobile__link">
                  Blog
                </Link>
              </li>
              <li>
                <Link href={`${BASE_URL_LOGO}image-gallery`} className="footer-mobile__link">
                  Press and Media
                </Link>
              </li>
              <li>
                <Link href={`${BASE_URL_LOGO}#`} className="footer-mobile__link">
                  E-Brochure
                </Link>
              </li>
              <li>
                <Link href={`${BASE_URL_LOGO}csr`} className="footer-mobile__link">
                  CSR
                </Link>
              </li>
              <li>
                <Link href={`${BASE_URL_LOGO}our-branches`} className="footer-mobile__link">
                  Branches
                </Link>
              </li>
              <li>
                <Link href={`${BASE_URL_LOGO}terms-and-conditions`} className="footer-mobile__link">
                  Terms and conditions
                </Link>
              </li>
              <li>
                <Link href={`${BASE_URL_LOGO}privacy-policy`} className="footer-mobile__link">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-mobile__nav-column">
            <div className="footer-mobile__section">
              <h3 className="footer-mobile__section-heading">Offerings</h3>
              <ul className="footer-mobile__links-list">
                <li>
                  <Link href={`${BASE_URL_LOGO}courses`} className="footer-mobile__link">
                    Courses
                  </Link>
                </li>
                <li>
                  <Link href={`${BASE_URL_LOGO}nutri-diet`} className="footer-mobile__link">
                    Nutri diet
                  </Link>
                </li>
                <li>
                  <Link href={`${BASE_URL_LOGO}corporate-workshops`} className="footer-mobile__link">
                    Corporate workshops
                  </Link>
                </li>
                <li>
                  <Link href={`${BASE_URL_LOGO}nispand`} className="footer-mobile__link">
                    Nispand
                  </Link>
                </li>
              </ul>
            </div>
            <div className="footer-mobile__section">
              <h3 className="footer-mobile__section-heading">Resources</h3>
              <ul className="footer-mobile__links-list">
                <li>
                  <Link href={`${BASE_URL_LOGO}events`} className="footer-mobile__link">
                    Events
                  </Link>
                </li>
                <li>
                  <Link href={`${BASE_URL_LOGO}gallery`} className="footer-mobile__link">
                    Gallery
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-mobile__social">
          <h3 className="footer-mobile__section-heading">Connect with us</h3>
          <ul className="footer-mobile__social-list">
            <li>
              <a
                href="https://twitter.com/tyi_official?ref_src=twsrc%5Egoogle%7Ctwcamp%5Eserp%7Ctwgr%5Eauthor"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-mobile__social-link"
                aria-label="Twitter"
              >
                <Image
                  src="/assets/footer/twitter.svg"
                  alt="Twitter icon"
                  width={24}
                  height={24}
                />
                {/* <span className="footer-mobile__social-text">X</span> */}
              </a>
            </li>
            <li>
              <a
                href="https://www.facebook.com/theyogainstituteofficial/."
                target="_blank"
                rel="noopener noreferrer"
                className="footer-mobile__social-link"
                aria-label="Facebook"
              >
                <Image
                  src="/assets/footer/fb.svg"
                  alt="Twitter icon"
                  width={24}
                  height={24}
                />
                {/* <span className="footer-mobile__social-text">Facebook</span> */}
              </a>
            </li>
            <li>
              <a
                href="https://www.youtube.com/c/theyogainstituteofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-mobile__social-link"
                aria-label="YouTube"
              >
                <Image
                  src="/assets/footer/yt.svg"
                  alt="Twitter icon"
                  width={24}
                  height={24}
                />
                {/* <span className="footer-mobile__social-text">Youtube</span> */}
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/theyogainstituteofficial/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-mobile__social-link"
                aria-label="Instagram"
              >
                <Image
                  src="/assets/footer/it.svg"
                  alt="Twitter icon"
                  width={24}
                  height={24}
                />
                {/* <span className="footer-mobile__social-text">Instagram</span> */}
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/company/theyogainstituteofficial/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-mobile__social-link"
                aria-label="LinkedIn"
              >
                <Image
                  src="/assets/footer/link.svg"
                  alt="Twitter icon"
                  width={24}
                  height={24}
                />
                {/* <span className="footer-mobile__social-text">LinkedIn</span> */}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="footer__copyright">
        <p className="footer__copyright-text">
          <span>(c) Copyright 2024 • The Yoga Institute</span>
        </p>
      </div>
    </footer>
  )
}

export default Footer
