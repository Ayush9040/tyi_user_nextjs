'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from './styles.module.scss';

export type CarouselItem = {
  id: string | number;
  img: string;
  title?: string;
  desc?: string;
  name?: string;
  titleLarge?: string;
  descriptionLarge?: string;
};

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

type Props = {
  items: CarouselItem[];
  autoplayInterval?: number;
  visibleCount?: number; // must be odd (3,5,7). default 5
  direction?: 'ltr' | 'rtl';
};

export default function CarouselClient({
  items = [],
  autoplayInterval = 5000,
  visibleCount = 5,
  direction = 'ltr'
}: Props) {
  const [active, setActive] = useState(0);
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

  const half = Math.floor(visibleCount / 2);
  const visible: number[] = [];
  for (let offset = -half; offset <= half; offset++) {
    const idx = direction === 'ltr' ? mod(active + offset, items.length) : mod(active - offset, items.length);
    visible.push(idx);
  }
  const positions = visible.map((idx, i) => ({ idx, pos: i - half }));

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === 'ArrowLeft') {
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
  role="button"
  tabIndex={0}

  /* ADD THIS BELOW */
  data-real-index={idx}

  onClick={(e) => {
    e.stopPropagation();
    const real = Number(e.currentTarget.dataset.realIndex);
    goTo(real);
  }}
>
                <div
                  className={styles.avatarWrap}
                  aria-label={`Go to ${item.name || item.title || 'slide'} ${idx + 1}`}
                >
                  <img src={item.img} alt={item.title || 'carousel image'} className={styles.avatar} />
                </div>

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

        {/* nav hit areas (left/right invisible big buttons) */}
        <button
          className={styles.navLeft}
          onClick={() => (direction === 'ltr' ? prev() : next())}
          aria-label="Previous"
        />
        <button
          className={styles.navRight}
          onClick={() => (direction === 'ltr' ? next() : prev())}
          aria-label="Next"
        />
      </div>

      <div className={styles.hero}>
        <p className={styles.heroDesc}>{activeItem.descriptionLarge || activeItem.desc || ''}</p>
      </div>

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
