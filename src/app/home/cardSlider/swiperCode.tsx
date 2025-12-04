'use client'

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper modules
import { Autoplay, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import CardSlider from './index';
import { whatsNewCardsMobile, type WhatsNewCard } from '../whats-new/data';
import styles from './styles.module.scss';

export default function CardSliderSwiper() {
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
            centeredSlides: false, // Disable centered slides on tablet and above
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 30,
            centeredSlides: false, // Disable centered slides on desktop
          },
        }}
        // Ensure cards are sized correctly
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
        {whatsNewCardsMobile.map((card: WhatsNewCard) => (
          <SwiperSlide key={card.id}>
            <CardSlider card={card} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};