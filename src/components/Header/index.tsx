'use client'

import React, { useState, type ReactNode } from 'react'
import ImageOriginal from 'next/image'
const Image = ImageOriginal as any
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import './styles.scss'
import { BASE_URL_BOOK_BUTTON, BASE_URL_LOGO, BASE_DEV_URL } from '@/lib/endpoints'
import baseDomain, { homeAssets } from '@/assets/images/imageAsset'

type NavSubLink = {
  id: string
  label: string
  href: string
  description?: string
}

type NavLink = {
  id: string
  label: string
  href: string
  subLinks?: NavSubLink[]
}

type QuickLink = {
  id: string
  label: string
  href: string
  icon:
  | 'subscribe'
  | 'volunteer'
  | 'donate'
  | 'corporate'
  | 'alumni'
  | 'shop'
}

const navLinks: NavLink[] = [
  {
    id: 'courses',
    label: 'Courses',
    href: `${BASE_DEV_URL}courses`,
    subLinks: [
      // {
      //   id: 'courses-ttc',
      //   label: 'Teachers Training',
      //   href: `${BASE_URL_LOGO}courses/teacher-training-course`,
      //   description: '200H · 500H · 900H certification pathways',
      // },
      // {
      //   id: 'courses-better-living',
      //   label: '21 Days Better Living',
      //   href: `${BASE_URL_LOGO}courses/21-days-better-living-course`,
      //   description: 'On-campus immersive foundation in classical yoga',
      // },
      // {
      //   id: 'courses-online',
      //   label: 'Online Offerings',
      //   href: `${BASE_URL_LOGO}courses?format=online`,
      //   description: 'Live & on-demand programs for remote learners',
      // },
    ],
  },
  {
    id: 'classes',
    label: 'Classes',
    href: `${BASE_DEV_URL}#`,
    subLinks: [
      // {
      //   id: 'classes-samatvam',
      //   label: 'Samattvam Wellness Check',
      //   href: `${BASE_URL_LOGO}samatvam`,
      //   description: 'Holistic diagnostics plus bespoke sadhana',
      // },
      // {
      //   id: 'classes-weekend',
      //   label: 'Weekend Intensives',
      //   href: `${BASE_URL_LOGO}courses/weekend-yoga-asana-classes`,
      //   description: 'Men & women specific batches during weekends',
      // },
      // {
      //   id: 'classes-personal',
      //   label: 'Personal Sessions',
      //   href: `${BASE_URL_LOGO}personal-counselling`,
      //   description: 'One-to-one practice curation & mentoring',
      // },
    ],
  },
  {
    id: 'events',
    label: 'Events',
    href: `${BASE_DEV_URL}#`,
    subLinks: [
      // {
      //   id: 'events-satsang',
      //   label: 'Daily Satsangs',
      //   href: `${BASE_URL_LOGO}satsang`,
      //   description: 'Free community practice & philosophy circles',
      // },
      // {
      //   id: 'events-retreats',
      //   label: 'Themed Retreats',
      //   href: `${BASE_URL_LOGO}retreats`,
      //   description: 'Weekend immersions led by senior teachers',
      // },
      // {
      //   id: 'events-special',
      //   label: 'Special Celebrations',
      //   href: `${BASE_URL_LOGO}events?type=celebration`,
      //   description: 'Festivals, legacy days & heritage gatherings',
      // },
    ],
  },
  {
    id: 'nutri',
    label: 'Nutri Clinic',
    href: `#`,
  },
  {
    id: 'blog',
    label: 'Blog',
    href: '/blogs',
  },
  {
    id: 'publications',
    label: 'Publications',
    href: '/publications',
  },
  {
    id: 'about',
    label: 'About',
    href: '/know-us-better',
  },
]

const quickLinks: QuickLink[] = [
  {
    id: 'subscribe',
    label: 'Subscribe',
    href: `${BASE_DEV_URL}#`,
    icon: 'subscribe',
  },
  {
    id: 'volunteer',
    label: 'Volunteer',
    href: `${BASE_DEV_URL}#`,
    icon: 'volunteer',
  },
  {
    id: 'donate',
    label: 'Donate',
    href: `${BASE_DEV_URL}#`,
    icon: 'donate',
  },
  {
    id: 'corporate',
    label: 'Corporate Workshops',
    href: '/corporate-workshops',
    icon: 'corporate',
  },
  {
    id: 'alumni',
    label: 'Alumni',
    href: `${BASE_DEV_URL}#`,
    icon: 'alumni',
  },
  {
    id: 'shop',
    label: 'Shop',
    href: '/shop',
    icon: 'shop',
  },
]

const quickLinkIcons: Record<QuickLink['icon'], ReactNode> = {
  subscribe: (
    <Image
      src="/assets/header/subscribe-icon.svg"
      alt=""
      width={16}
      height={16}
      aria-hidden="true"
      unoptimized
    />
  ),
  volunteer: (
    <Image
      src="/assets/header/volunteer-icon.svg"
      alt=""
      width={18}
      height={16}
      aria-hidden="true"
      unoptimized
    />
  ),
  donate: (
    <Image
      src="/assets/header/donate-icon.svg"
      alt=""
      width={14}
      height={14}
      aria-hidden="true"
      unoptimized
    />
  ),
  corporate: (
    <Image
      src="/assets/header/corporate-icon.svg"
      alt=""
      width={16}
      height={16}
      aria-hidden="true"
      unoptimized
    />
  ),
  alumni: (
    <Image
      src="/assets/header/alumni-icon.svg"
      alt=""
      width={18}
      height={18}
      aria-hidden="true"
      unoptimized
    />
  ),
  shop: (
    <Image
      src="/assets/header/shop-icon.svg"
      alt=""
      width={16}
      height={16}
      aria-hidden="true"
      unoptimized
    />
  ),
}

const DISABLED_HREF = '#'

const SmartLink = ({
  href,
  children,
  className,
}: {
  href: string
  className?: string
  children: ReactNode
}) => (
  <Link className={className} href={href}>
    {children}
  </Link>
)

import { useCart } from '@/context/CartContext';
import { useAppSelector, useAppDispatch } from '@/Redux/hooks';
import { logoutUser } from '@/Redux/authSlice';
import Cookies from 'js-cookie';

const QuickLinksRow = ({ className }: { className?: string }) => {
  const { cartCount } = useCart();

  return (
    <div className={className ? `tyi-header-quick-links ${className}` : 'tyi-header-quick-links'}>
      {quickLinks.map((item) => {
        const LinkComponent = item.href.startsWith('/') ? Link : SmartLink;
        return (
          <LinkComponent key={item.id} href={item.href} className="tyi-header-quick-link">
            <span aria-hidden="true">{quickLinkIcons[item.icon]}</span>
            <span>{item.label}</span>
          </LinkComponent>
        );
      })}

      <Link href="/shop/cart" className="tyi-header-cart-link">
        <div className="tyi-header-cart-icon-wrapper">
          <Image
            src="/shop/icon/blackcart.svg"
            alt="Cart"
            width={24}
            height={24}
            unoptimized
          />
          {cartCount > 0 && <span className="tyi-header-cart-badge">{cartCount}</span>}
        </div>
      </Link>
    </div>
  )
}

const ActionButtons = ({ className }: { className?: string }) => {
  const { isLoggedIn, user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('authorizationToken');
      localStorage.removeItem('AuthorizationToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('userData');
      localStorage.removeItem('userEmail');
      localStorage.removeItem('userAppId');
      localStorage.removeItem('tyi-cart');
      localStorage.removeItem('tyi-cart-id');
      localStorage.removeItem('cart_items');
      localStorage.removeItem('cart_total');
    }
    const domain = typeof window !== 'undefined' && window.location.hostname.includes('theyogainstitute.org')
      ? '.theyogainstitute.org'
      : undefined;
    try {
      Cookies.remove('authorizationToken', { path: '/', domain });
      Cookies.remove('refreshToken', { path: '/', domain });
    } catch {
      Cookies.remove('authorizationToken', { path: '/' });
      Cookies.remove('refreshToken', { path: '/' });
    }
    dispatch(logoutUser());
    // Stay on the same page after logout. 
    // If it's a protected page, the page's own guard will redirect to login with the correct redirect param.
    window.location.reload();
  };

  const userName = user?.firstName
    ? `${user.firstName}${user.lastName ? ' ' + user.lastName : ''}`
    : (user?.full_name || user?.name || "User");

  // Construct login URL with redirect parameter
  const loginUrl = pathname && pathname !== '/sign-in' 
    ? `/sign-in?redirect=${encodeURIComponent(pathname)}`
    : '/sign-in';

  return (
    <div className={className ? `tyi-header-actions ${className}` : 'tyi-header-actions'}>
      <SmartLink
        href={`${BASE_URL_BOOK_BUTTON}program-finder`}
        className="tyi-header-program-btn"
      >
        Program Finder
      </SmartLink>

      {isLoggedIn ? (
        <div className="tyi-header-profile-dropdown-container">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="tyi-header-profile-btn"
          >
            <div className="tyi-header-profile-avatar-wrapper">
              <Image src="/assets/header/user_login.svg" width={24} height={24} alt="" />
            </div>
            <div className="tyi-header-profile-text">
              <span className="tyi-header-greeting">Namaste</span>
              <span className="tyi-header-user-name">{userName}</span>
            </div>
            <Image
              src="/assets/header/chevron-down.svg"
              width={12}
              height={12}
              alt=""
              className={`tyi-header-profile-chevron ${dropdownOpen ? 'open' : ''}`}
            />
          </button>

          {dropdownOpen && (
            <div className="tyi-header-profile-menu">
              <span className="tyi-header-profile-menu-item" style={{ cursor: 'default', opacity: 0.7 }}>User Profile</span>
              <button onClick={handleLogout} className="tyi-header-profile-menu-item logout-btn">Logout</button>
            </div>
          )}
        </div>
      ) : (
        <Link href={loginUrl} className="tyi-header-login-btn">
          Login/Signup
        </Link>
      )}
    </div>
  );
}

const Header = () => {
  const pathname = usePathname();
  const isSpecialPage = pathname?.startsWith('/corporate') || pathname?.startsWith('/our-branches');

  return (
    <header className={`tyi-header ${isSpecialPage ? 'variant-two-tone' : ''}`} role="banner">
      <div className="tyi-header-inner">
        {/* First Row: Quick Links Only */}
        <div className="tyi-header-quick-links-row">
          <QuickLinksRow className="desktop-only" />
        </div>

        {/* Second Row: Logo, Navigation, Buttons */}
        <div className="tyi-header-main-row">
          <div className="tyi-header-brand">
            <Link href='/' aria-label="The Yoga Institute home">
              <Image
                src="/assets/header/logo.svg"
                alt="The Yoga Institute logo"
                width={131}
                height={48}
                priority
                unoptimized
              />
            </Link>
          </div>

          <input
            id="tyi-header-nav-toggle"
            type="checkbox"
            className="tyi-header-nav-toggle"
            aria-label="Toggle navigation menu"
          />

          <label
            htmlFor="tyi-header-nav-toggle"
            className="tyi-header-burger"
            aria-label="Open navigation menu"
          >
            <Image
              src="/assets/header/menu_mob_button.svg"
              alt="Open navigation menu"
              width={40}
              height={40}
              aria-hidden="true"
              unoptimized
            />
          </label>

          <nav className="tyi-header-nav" aria-label="Primary navigation">
            <div className="tyi-header-nav-mobile-head">
              <Link href={DISABLED_HREF} aria-label="The Yoga Institute home">
                <Image
                  src="/assets/header/logo.svg"
                  alt="The Yoga Institute logo"
                  width={131}
                  height={48}
                  priority
                  unoptimized
                />
              </Link>
              <label
                htmlFor="tyi-header-nav-toggle"
                className="tyi-header-nav-close"
                aria-label="Close navigation menu"
              >
                ×
              </label>
            </div>



            <ul>
              {navLinks.map((link) => (
                <li
                  key={link.id}
                  className={`tyi-header-nav-item${link.subLinks ? ' has-children' : ''
                    }`}
                >
                  {link.subLinks && (
                    <input
                      id={`tyi-submenu-${link.id}`}
                      type="checkbox"
                      className="tyi-header-submenu-toggle"
                      aria-label={`Toggle ${link.label} menu`}
                    />
                  )}
                  <div className="tyi-header-nav-label">
                    {link.subLinks ? (
                      <SmartLink href={link.href}>{link.label}</SmartLink>
                    ) : (
                      <Link href={link.href}>{link.label}</Link>
                    )}
                    {link.subLinks && (
                      <label
                        htmlFor={`tyi-submenu-${link.id}`}
                        className="tyi-header-nav-chevron"
                        aria-hidden="true"
                      >
                        <Image
                          src="/assets/header/chevron-down.svg"
                          alt=""
                          width={16}
                          height={16}
                          aria-hidden="true"
                        />
                      </label>
                    )}
                  </div>
                  {link.subLinks && (
                    <div className="tyi-header-submenu">
                      <SmartLink
                        href={link.href}
                        className="tyi-header-submenu-entry highlight"
                      >
                        <span className="tyi-header-submenu-title">
                          Explore {link.label}
                        </span>
                        <span className="tyi-header-submenu-desc">
                          View the complete {link.label.toLowerCase()} overview
                        </span>
                      </SmartLink>
                      {link.subLinks.map((sub) => (
                        <SmartLink
                          key={sub.id}
                          href={sub.href}
                          className="tyi-header-submenu-entry"
                        >
                          <span className="tyi-header-submenu-title">
                            {sub.label}
                          </span>
                          {sub.description && (
                            <span className="tyi-header-submenu-desc">
                              {sub.description}
                            </span>
                          )}
                        </SmartLink>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>

            <QuickLinksRow className="mobile-only" />
            <ActionButtons className="mobile-only" />
          </nav>

          <label
            htmlFor="tyi-header-nav-toggle"
            className="tyi-header-mobile-scrim"
            aria-hidden="true"
          />

          <ActionButtons className="desktop-only" />
        </div>
      </div>
    </header>
  )
}

export default Header

