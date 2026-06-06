import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/autoplay'
import { Autoplay } from 'swiper'

export default function OwlSlider({ children, autoplay = true, autoplayTimeout = 3000, items = 3, responsive = null }) {
  const breakpoints = responsive || {
    0: { slidesPerView: 1 },
    640: { slidesPerView: 2 },
    1024: { slidesPerView: items }
  }

  return (
    <Swiper
      modules={[Autoplay]}
      spaceBetween={16}
      loop={true}
      autoplay={autoplay ? { delay: autoplayTimeout, disableOnInteraction: false } : false}
      breakpoints={breakpoints}
    >
      {React.Children.map(children, (child, i) => (
        <SwiperSlide key={i}>
          {child}
        </SwiperSlide>
      ))}
    </Swiper>
  )
}
