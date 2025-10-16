"use client";

import React from 'react';
import './style.scss';

interface HeadingProps {
  logo?: React.ReactNode;
  smallText?: string;
  largeText: string;
  className?: string;
}

export default function Heading({ logo, smallText, largeText, className }: HeadingProps) {
  const isHome = true;//typeof window !== 'undefined' && window.location?.pathname === '/';
  return (
    <div className={isHome ? "heading-container head-home" : "heading-container"}>
    <div className="heading-content">
      <div className="heading-logo">{logo}</div>
      <div className="heading-text">
        <h2>{smallText}</h2>
        <h1>{largeText}</h1>
      </div>
    </div>
    <div className="custom-border global-top-margin"></div>
  </div>
  );
}
