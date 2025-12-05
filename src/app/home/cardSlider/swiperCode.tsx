'use client'

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper modules
import { Autoplay, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import CardSlider from './index';
import type { WhatsNewCard } from '../whats-new/api';
import styles from './styles.module.scss';

interface CardSliderSwiperProps {
  cards: WhatsNewCard[];
}

export default function CardSliderSwiper({ cards }: CardSliderSwiperProps) {
  if (!cards || cards.length === 0) {
    return null;
  }

  return (
    <div className={styles.swiperWrapper}>
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={30}
        slidesPerView={1}
        centeredSlides={true}
        breakpoints={{
          768: {
            slidesPerView: 2,
            spaceBetween: 30,
            centeredSlides: false,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 30,
            centeredSlides: false,
          },
        }}
        slidesPerGroup={1}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        loop={true}
      >
        {cards.map((card: WhatsNewCard) => (
          <SwiperSlide key={card.id}>
            <CardSlider card={card} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};