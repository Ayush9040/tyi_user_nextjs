'use client'

import React, { useState, useEffect, type ReactNode } from 'react'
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
    subLinks: [],
  },
  {
    id: 'classes',
    label: 'Classes',
    href: `${BASE_DEV_URL}#`,
    subLinks: [],
  },
  {
    id: 'events',
    label: 'Events',
    href: `${BASE_DEV_URL}#`,
    subLinks: [],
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
<<<<<<< HEAD
=======
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();
>>>>>>> origin/dev_likhi_27-03-2026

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
        <button onClick={handleLogout} className="tyi-header-logout-btn">
          Logout
        </button>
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
  const [menuOpen, setMenuOpen] = useState(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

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

          {/* Burger button — React controlled, replaces the old checkbox/label */}
          <button
            type="button"
            className="tyi-header-burger"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Image
              src="/assets/header/menu_mob_button.svg"
              alt="Open navigation menu"
              width={40}
              height={40}
              aria-hidden="true"
              unoptimized
            />
          </button>

          {/* Nav — gets .open class from React state */}
          <nav
            className={`tyi-header-nav${menuOpen ? ' open' : ''}`}
            aria-label="Primary navigation"
          >
            <div className="tyi-header-nav-mobile-head">
              <Link href="/" aria-label="The Yoga Institute home">
                <Image
                  src="/assets/header/logo.svg"
                  alt="The Yoga Institute logo"
                  width={131}
                  height={48}
                  priority
                  unoptimized
                />
              </Link>
              <button
                type="button"
                className="tyi-header-nav-close"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
              >
                ×
              </button>
            </div>

            <ul>
              {navLinks.map((link) => (
                <li
                  key={link.id}
                  className={`tyi-header-nav-item${link.subLinks && link.subLinks.length > 0 ? ' has-children' : ''}`}
                >
                  {link.subLinks && link.subLinks.length > 0 && (
                    <input
                      id={`tyi-submenu-${link.id}`}
                      type="checkbox"
                      className="tyi-header-submenu-toggle"
                      aria-label={`Toggle ${link.label} menu`}
                    />
                  )}
                  <div className="tyi-header-nav-label">
                    {link.subLinks && link.subLinks.length > 0 ? (
                      <SmartLink href={link.href}>{link.label}</SmartLink>
                    ) : (
                      <Link href={link.href}>{link.label}</Link>
                    )}
                    {link.subLinks && link.subLinks.length > 0 && (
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
                  {link.subLinks && link.subLinks.length > 0 && (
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

          {/* Scrim — React controlled overlay behind the nav */}
          <div
            className={`tyi-header-mobile-scrim${menuOpen ? ' open' : ''}`}
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
          />

          <ActionButtons className="desktop-only" />
        </div>
      </div>
    </header>
  )
}

export default Header
