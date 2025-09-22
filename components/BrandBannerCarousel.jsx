"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const BannerCarousel = () => {
    const slides = [
        { title: "Category 1", img: "/assets/brand-carousel/1.webp", url: "/category1" },
        { title: "Category 2", img: "/assets/brand-carousel/2.webp", url: "/category2" },
        { title: "Category 3", img: "/assets/brand-carousel/3.webp", url: "/category3" },
        { title: "Category 4", img: "/assets/brand-carousel/4.webp", url: "/category4" },
        { title: "Category 5", img: "/assets/brand-carousel/5.webp", url: "/category5" },
        { title: "Category 6", img: "/assets/brand-carousel/6.webp", url: "/category6" },
    ];

    return (
        <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            loop={true}
            breakpoints={{
                640: { slidesPerView: 2 },   // small tablets
                768: { slidesPerView: 3 },   // tablets
                1024: { slidesPerView: 4 },  // desktops
            }}
            style={{ padding: '20px' }}
        >
            {slides.map(({ img }, index) => (
                <SwiperSlide key={index}>
                    <div className="rounded-xl overflow-hidden shadow-lg">
                        <img
                            src={img}
                            alt={`Slide ${index + 1}`}
                            className="w-full object-cover block"
                        />
                    </div>
                </SwiperSlide>
            ))}
        </Swiper>
    );
};

export default BannerCarousel;
