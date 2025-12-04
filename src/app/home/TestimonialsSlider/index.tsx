'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from './styles.module.scss';

export type CarouselItem = {
  id: string | number;
  img: string;
  title?: string;           // small title shown under avatar when center
  desc?: string;            // small desc shown under avatar when center
  name?: string;            // name shown below the carousel (always for active)
  titleLarge?: string;      // big title shown below the carousel (always for active)
  descriptionLarge?: string;// big description shown below the carousel (always for active)
};

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

type Props = {
  items: CarouselItem[];
  autoplayInterval?: number;
  visibleCount?: number; // must be odd (3,5,7). default 5
  direction?: 'ltr' | 'rtl'; // ltr moves left-to-right active progression; rtl reverses autoplay and navigation
};

export default function CarouselClient({
  items = [],
  autoplayInterval = 5000,
  visibleCount = 5,
  direction = 'ltr'
}: Props) {
  const [active, setActive] = useState(0);
  // window.setInterval returns number in browser
  const timerRef = useRef<number | null>(null);
  const itemsRef = useRef(items);

  useEffect(() => {
    itemsRef.current = items;
    if (active >= items.length) {
      setActive(items.length - 1 >= 0 ? items.length - 1 : 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items]);

  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, items.length, autoplayInterval, direction]);

  function startAutoplay() {
    stopAutoplay();
    if (!itemsRef.current || itemsRef.current.length === 0) return;
    const step = direction === 'ltr' ? 1 : -1;
    timerRef.current = window.setInterval(() => {
      setActive(prev => mod(prev + step, itemsRef.current.length || 1));
    }, autoplayInterval);
  }

  function stopAutoplay() {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }

  function goTo(index: number) {
    setActive(mod(index, items.length));
    startAutoplay();
  }

  function prev() {
    setActive(prev => mod(prev - 1, items.length));
    startAutoplay();
  }
  function next() {
    setActive(prev => mod(prev + 1, items.length));
    startAutoplay();
  }

  // compute visible indices centered on active
  const half = Math.floor(visibleCount / 2);
  const visible: number[] = [];
  for (let offset = -half; offset <= half; offset++) {
    // For rtl we invert offset so the visual order flips
    const idx = direction === 'ltr' ? mod(active + offset, items.length) : mod(active - offset, items.length);
    visible.push(idx);
  }
  const positions = visible.map((idx, i) => ({ idx, pos: i - half }));

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === 'ArrowLeft') {
      // arrow left should move carousel visually left; interpret relative to direction
      if (direction === 'ltr') prev(); else next();
    } else if (e.key === 'ArrowRight') {
      if (direction === 'ltr') next(); else prev();
    }
  }

  if (!items.length) return null;

  const activeItem = items[active];

  return (
    <div className={styles.wrapper}>
      <div
        className={styles.carousel}
        onMouseEnter={stopAutoplay}
        onMouseLeave={startAutoplay}
        tabIndex={0}
        onKeyDown={handleKey}
        aria-roledescription="carousel"
      >
        <div className={styles.viewport}>
          {positions.map(({ idx, pos }) => {
            const item = items[idx];
            const isCenter = pos === 0;
            const slotClass = styles[`slot${pos + half}` as keyof typeof styles] || '';
            return (
              <div
                key={String(item.id)}
                className={`${styles.card} ${slotClass} ${isCenter ? styles.center : ''}`}
                aria-hidden={!isCenter}
              >
                <div className={styles.avatarWrap}>
                  <img src={item.img} alt={item.title || 'carousel image'} className={styles.avatar} />
                </div>

                {/* Only render small content for the center card */}
                {isCenter && (
                  <div className={styles.cardContent}>
                    <p>{item.name}</p>
                    <h3>{item.title}</h3>
                    
                  </div>
                )}
              </div>
            );
          })}
        </div>

        
      </div>

      {/* Big title + description area for the active card */}
      <div className={styles.hero}>
        {/* <p>{activeItem.name}</p> */}
        {/* <h1 className={styles.heroTitle}>{activeItem.titleLarge || activeItem.title || ''}</h1> */}
        <p className={styles.heroDesc}>{activeItem.descriptionLarge || activeItem.desc || ''}</p>
      </div>

      {/* simple prev/next controls (optional) */}
      <button className={styles.navLeft} onClick={() => (direction === 'ltr' ? prev() : next())} aria-label="Previous" />
        <button className={styles.navRight} onClick={() => (direction === 'ltr' ? next() : prev())} aria-label="Next" />

        <div className={styles.dots}>
          {items.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === active ? styles.activeDot : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
    </div>
  );
}
