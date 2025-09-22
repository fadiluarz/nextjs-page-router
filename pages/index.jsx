import React from "react";
import HeroSlider from "@/components/HeroSlider";
import Category from "@/components/category";
import BrandBannerCarousel from "@/components/BrandBannerCarousel";
import Products from "@/pages/products/index";
import ProductCarousel from "@/components/ProductCarousel";
export default function page() {
  return (git remote add origin https://git.upcode.in/upcode/fadilulla-mk.git
    <div className="lg:px-10">
      <HeroSlider />
      <Category />
      <ProductCarousel
        title={"Best Selling Products"}
        description={
          "Discover our most popular picks that customers love the most. Handpicked for their quality, style, and value, these top-rated products are trusted favorites you can’t go wrong with."
        }
      />
      <BrandBannerCarousel />
      <ProductCarousel
        title={"Trending Products"}
        description={
          "Stay ahead with the latest and most loved items everyone is talking about. Explore what’s hot right now and grab the trends before they’re gone!"
        }
      />

      <Products />
    </div>
  );
}
