"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  { bg: "/assets/Hero-Slider/bg-1.jpg" },
  { bg: "/assets/Hero-Slider/bg-1.jpg" },
  { bg: "/assets/Hero-Slider/bg-1.jpg" },
];

export default function HeroSlider() {
  return (
    <section  style={{ padding: '20px' }}>
      <style jsx global>{`
        .swiper-button-prev::after,
        .swiper-button-next::after {
          color: #ffffffff !important;
          font-size: 1.5rem;
        }

        .swiper-pagination-bullet {
          background: rgba(255, 255, 255, 0.5) !important;
          border: 2px solid #ffffffff !important;
          opacity: 1 !important;
        }

        .swiper-pagination-bullet-active {
          background: #ffffffff !important;
          width: 30px !important;
          border-radius: 10px !important;
          transition: width 0.3s ease;
        }

        .swiper-slide > div {
          box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.3);
          background-repeat: no-repeat;
        }
      `}</style>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        loop
        className="rounded-xl z-20">
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div
              className="w-full h-[60vh] sm:h-[70vh] md:h-[80vh] bg-cover bg-center flex items-center"
              style={{ backgroundImage: `url(${slide.bg})`, }}
            ></div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
