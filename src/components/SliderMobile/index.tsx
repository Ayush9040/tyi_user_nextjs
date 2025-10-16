'use client';
import React, { useRef, useEffect } from 'react';
import Slider from 'react-slick';
import Image from 'next/image';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import CourseCard from '../CourseCard';
import useOnScreen from '../../helpers/useOnScreen';
import './styles.scss';

interface SliderMobileProps {
  data: any[];
  title: string;
}

const SliderMobile: React.FC<SliderMobileProps> = ({ data, title }) => {
  const activityRef = useRef<HTMLDivElement>(null);
  const activitySliderRef = useRef<Slider>(null);
  const isInteracting = useOnScreen(activityRef, { threshold: 0.75 });

  useEffect(() => {
    if (!activitySliderRef.current) return;
    if (isInteracting) {
      if (typeof activitySliderRef.current.slickPlay === 'function') {
        activitySliderRef.current.slickPlay();
      }
    } else {
      if (typeof activitySliderRef.current.slickPause === 'function') {
        activitySliderRef.current.slickPause();
      }
      if (typeof activitySliderRef.current.slickGoTo === 'function') {
        activitySliderRef.current.slickGoTo(0);
      }
    }
  }, [isInteracting]);

  const settings = {
    dots: true,
    arrows: false,
    infinite: data.length > 1,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 3000,
    initialSlide: 0,
    pauseOnHover: true,
    centerPadding: '0px',
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerPadding: '0px',
        },
      },
      {
        breakpoint: 900,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerPadding: '0px',
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerPadding: '0px',
        },
      },
    ],
    appendDots: (dots: React.ReactNode) => (
      <div className="custom-dots-wrapper-mobile">
        <ul style={{ display: 'flex', justifyContent: 'center', margin: 0, padding: 0 }}>
          {dots}
        </ul>
      </div>
    ),
  };

  const selectColor = (i: number, title: string) => {
    if (title === 'Yoga Teacher Training Courses (YTTC)') {
      return '#c8705f';
    } else if (title === 'Certified Yoga Courses') {
      return '#edbe66';
    } else if (title === 'Regular Yoga Classes') {
      return '#b77e7e';
    } else if (title === 'Most Popular Yoga Courses') {
      return '#6e9596';
    } else if (title === 'Camps & Workshops') {
      return '#ce9b51';
    } else if (title === 'Special Certificate Courses (For Yoga Teachers)') {
      return '#ba7e7e';
    } else if (title === 'Special Events') {
      return '#c8705f';
    } else if (title === 'Additional Certifications') {
      return 'rgba(117, 159, 128, 1)';
    } else {
      return '';
    }
  };

  return (
    <div className="slider_course_mobile">
      <div className="activity-card-container" ref={activityRef}>
        <Image
          src="/images/Arrow_Left.svg"
          alt="Previous"
          onClick={() => activitySliderRef.current?.slickPrev()}
          className="custom-arrow-left-mobile"
          width={40}
          height={40}
        />
        <Slider
          {...settings}
          ref={activitySliderRef}
        >
          {data.map((item, i) => {
            return (
              <CourseCard
                key={i}
                color={selectColor(i, title)}
                courseTitle={item?.title}
                description={item?.metaDescription}
                path={item?.key}
                img={item?.cardImage}
                tenure={item?.tenure}
                language={item?.language}
                online={item?.online}
                onCampus={item?.onCampus}
                dates={item?.dates}
              />
            );
          })}
        </Slider>
        <Image
          src="/images/Arrow_Right.svg"
          alt="Next"
          onClick={() => activitySliderRef.current?.slickNext()}
          className="custom-arrow-right-mobile"
          width={40}
          height={40}
        />
      </div>
    </div>
  );
};

export default SliderMobile;

