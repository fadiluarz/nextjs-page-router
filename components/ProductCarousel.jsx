"use client"

import Link from "next/link"
import React, { useEffect } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import { useDispatch, useSelector } from "react-redux"
import { fetchProducts, selectAllProducts } from "@/redux/reducers/products/productSlice";
import Product_Item from "./Product_Item"
export default function ProductCarousel({ title, description, category }) {
    const dispatch = useDispatch();
    const products = useSelector(selectAllProducts);
    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    { console.log(products) }
    return (
        <div className="bg-gradient-to-r from-blue-200 to-cyan-200 my-10 rounded-lg" style={{ padding: '30px 20px' }}>
            <div className="pb-5 w-full md:w-[55%] gap-[10vw]">
                <h1 className="text-2xl font-semibold py-2">{title}</h1>
                <p>{description}</p>
            </div>
            <Swiper
                modules={Navigation}
                spaceBetween={20}
                slidesPerView={1}
                loop={true}
                navigation
                pagination={{ clickable: true }}
                breakpoints={{
                    640: { slidesPerView: 2 }, // small tablets
                    768: { slidesPerView: 3 }, // tablets
                    1024: { slidesPerView: 5 }, // desktops
                    2024: { slidesPerView: 6 }, // big desktops
                }}
                style={{ padding: '20px 20px' }}
            >
                {products.map((product, index) => (
                    <SwiperSlide key={index}>
                        <Product_Item key={product.id} product={product} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    )
}
