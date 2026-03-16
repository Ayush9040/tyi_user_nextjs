"use client";

import React, { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import './style.scss';
import {
  Hamburger,
  User,
  CommonHamburger,
  CommonHamburger1,
  CommonUser,
  CommonUser1,
  MainLogo,
  MainLogo1,
  Search,
  SearchBlack,
  SearchWhite,
  Cart,
  CartBlack,
  CartWhite,
} from '@/assets/icons/icon';

interface MenuItem {
  title: string;
  name: string;
  url: string;
  innerTitle?: string;
}

interface InnerNavComponentProps {
  abc: {
    color?: 'black' | 'white' | 'orange';
    menuColor?: 'black' | 'white';
    title?: string;
    menuItems: MenuItem[];
  };
}

const InnerNavComponent = ({ abc }: InnerNavComponentProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const [nav, setNav] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const [bold, setBold] = useState(0);
  const [cartItems, setCartItems] = useState(0);
  const [showSearch, setShowSearch] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');

  // Mock cart data - replace with actual cart state
  const cart: any[] = [];
  const hasItems = cart && cart.length > 0;

  const truncatedName = userName && userName.length > 10
    ? `${userName.slice(0, 12)}...`
    : userName;

  const getTotal = () => {
    if (cart?.length === 0) return 0;
    let sum = 0;
    cart?.forEach(item => {
      sum += item.quantity;
    });
    return sum;
  };

  useEffect(() => {
    setCartItems(getTotal());
    if (pathname === '/media/video-gallery') {
      setBold(1);
    } else {
      setBold(0);
    }
  }, [cart, pathname]);

  const isNutriDietLanding = pathname.includes("/nutri-diet");

  useEffect(() => {
    if (pathname === '/blogs') {
      setShowSearch(true);
    } else {
      setShowSearch(false);
    }
  }, [pathname]);

  // Icons are now imported from public/icons/icon.js

  const handleLogout = async () => {
    localStorage.removeItem('authorizationToken');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('userData');
    localStorage.removeItem('tyi-cart-id');
    setIsLoggedIn(false);
    setUserName('');
    router.push('/sign-in');
  };

  return (
    <>
      <div className="inner-nav-container">
        <div className="mega-nav">
          <div className="hamburger" onClick={() => setNav(!nav)}>
            {abc.color === 'black'
              ? CommonHamburger1
              : abc.color === 'white'
                ? CommonHamburger
                : Hamburger}
          </div>

          <div className={isLoggedIn ? 'main-logo main-logo-2' : 'main-logo'} id={`${abc.color}`}>
            {isNutriDietLanding && (
              <div className='nutri_diet_nav_modify'>
                <Link href="/">
                  {/* {abc.color === 'orange'
                    ? <legacy1 />
                    : abc.color === 'black'
                      ? <MainLogo1 />
                      : <MainLogo />} */}
                  {abc.color === 'black'
                    ? MainLogo1
                    : MainLogo}
                </Link>

                <div className='vertical_line'></div>

                <div style={{ width: '117px', flexShrink: '0' }}>
                  <img src='/images/nutri_diet_logo.svg' alt="" style={{ width: '100%' }} />
                </div>
              </div>
            )}

            <span className='mobile-search' onClick={() => { router.push('/') }}>
              {abc.color === 'orange' ? Search : abc.color === 'black' ? SearchBlack : SearchWhite}
            </span>

            <Link className='mobile-search mobile-cart' style={{ marginLeft: '15px' }} href='/shop/cart'>
              {abc.color === 'orange' ? Cart : abc.color === 'white' ? CartWhite : CartBlack}
              <span style={{ color: '#CA4625' }} className='cart-count'>{cartItems}</span>
            </Link>

            {!isNutriDietLanding && (
              <Link href="/">
                {/* {abc.color === 'orange'
                  ? <legacy1 />
                  : abc.color === 'black'
                    ? <MainLogo1 />
                    : <MainLogo />} */}
                {abc.color === 'black'
                  ? MainLogo1
                  : MainLogo}
              </Link>
            )}
          </div>

          <div className="career-navigation-sm">
            <ul>
              {abc.menuItems.map((items) => {
                return (
                  <Link key={items.title} href={items.url}>
                    <li
                      className={abc?.title === items.innerTitle ? 'nav-active' : ''}
                      style={
                        abc.menuColor === 'black'
                          ? { color: 'black', borderRight: '1px solid black' }
                          : { color: 'white', borderRight: '1px solid white' }
                      }
                    >
                      {items.name}
                    </li>
                  </Link>
                );
              })}
            </ul>
          </div>

          <div className="user-container">
            {!isNutriDietLanding && showSearch && (
              <div onClick={() => { router.push('/search') }}>
                <img src='/images/search.svg' alt='' loading='lazy' />
              </div>
            )}

            {hasItems && (
              <Link href='/shop/cart'>
                {abc.color === 'orange' ? Cart : abc.color === 'white' ? CartWhite : CartBlack}
                <span style={{ color: '#CA4625' }} className='cart-count'>{cartItems}</span>
              </Link>
            )}

            {isLoggedIn ? (
              <div
                className='profile-container'
                onMouseOver={() => setDropdown(true)}
                onMouseOut={() => setDropdown(false)}
              >
                <div className='wrapper_logo'>
                  <div>
                    <img src="/images/user_login.svg" alt="primary-logo" loading="lazy" />
                  </div>
                  <div className='namastetext'>
                    <p style={{ fontSize: '10px', fontWeight: '400', color: '#CA4625' }}>Namaste</p>
                    <p style={{
                      fontSize: '14px', fontWeight: '700', color: '#CA4625', whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      maxWidth: '110px'
                    }}>{truncatedName}</p>
                  </div>
                  <div className='icon-rotate chevr-bd' style={{ width: '22px' }}>
                    <img src='/images/Chevron down.svg' alt='' loading='lazy' />
                  </div>
                </div>

                <div style={dropdown && isLoggedIn ? { display: 'block', zIndex: 1000 } : { zIndex: 1000 }} className='user-dropdown'>
                  <ul style={{ borderRadius: '8px', boxShadow: '0px -2px 2px 0px rgba(0, 0, 0, 0.1)' }}>
                    <li
                      style={{ borderRadius: '8px 8px 0px 0px' }}
                      onClick={() => router.push('/user/profile')}
                    >
                      User Profile
                    </li>
                    <li
                      style={{ borderRadius: '0px 0px 8px 8px' }}
                      onClick={handleLogout}
                    >
                      Logout
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              isNutriDietLanding ? (
                <Link href={'/sign-in'}>
                  <img src='/images/user_nutri_diet.svg' alt="user" />
                </Link>
              ) : (
                <Link href={'/sign-in'}>
                  {User}
                </Link>
              )
            )}
          </div>
        </div>

        {abc.menuItems.length !== 0 && (
          <div
            className={'career-navigation-lg'}
            id={abc?.title === 'gallery' ? 'toggles' : ''}
          >
            <ul>
              {abc.menuItems.map((items) => {
                return (
                  <Link key={items.title} href={items.url}>
                    <li
                      className={abc?.title === items.innerTitle ? 'nav-active' : ''}
                      style={
                        abc.menuColor === 'black'
                          ? { color: 'black', borderRight: '1px solid black' }
                          : { color: 'white', borderRight: '1px solid white' }
                      }
                    >
                      {items.name}
                    </li>
                  </Link>
                );
              })}
            </ul>
          </div>
        )}
      </div>
      {nav && (
        <div
          style={{
            position: 'absolute',
            top: '0',
            left: '0',
            width: '100vw',
            height: '100vh',
            zIndex: '200',
          }}
        >
          {/* MegaMenu component would go here */}
          <div>MegaMenu</div>
        </div>
      )}
    </>
  );
};

export default InnerNavComponent;
