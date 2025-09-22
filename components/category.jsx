"use client"

import Link from "next/link"
import React from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

export default function Category() {
    const productCategory = [
        { title: "Category 1", img: "/assets/brand-carousel/1.webp", url: "/category1" },
        { title: "Category 2", img: "/assets/brand-carousel/2.webp", url: "/category2" },
        { title: "Category 3", img: "/assets/brand-carousel/3.webp", url: "/category3" },
        { title: "Category 4", img: "/assets/brand-carousel/4.webp", url: "/category4" },
        { title: "Category 5", img: "/assets/brand-carousel/5.webp", url: "/category5" },
        { title: "Category 6", img: "/assets/brand-carousel/6.webp", url: "/category6" },
    ]


    return (
        <div style={{padding:'20px'}}>
            <Swiper
                modules={[Navigation, Pagination]}
                spaceBetween={20}
                slidesPerView={1}
                loop={true}
                pagination={{ clickable: true }}
                breakpoints={{
                    640: { slidesPerView: 2 }, // small tablets
                    768: { slidesPerView: 3 }, // tablets
                    1024: { slidesPerView: 4 }, // desktops
                }}
            >
                {productCategory.map((category, index) => (
                    <SwiperSlide key={index}>
                        <Link
                            href={category.url}
                            className="flex flex-col items-center rounded-xl shadow-md hover:shadow-lg transition bg-white"
                        >
                            <img
                                src={category.img}
                                alt={category.title}
                                className="h-[100%] object-cover rounded-lg mb-2"
                            />
                            <h4>{category.title}</h4>
                        </Link>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    )
}
