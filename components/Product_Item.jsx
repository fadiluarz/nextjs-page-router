import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import AddToCart from '@/components/actions/addToCart'
import AddToWishList from "@/components/actions/addToWishlist";

export default function Product_Item({ product }) {
    return (
        <div className="flex flex-col justify-between border rounded-lg shadow-sm bg-white h-full" style={{ padding: '10px' }}>

            {/* Image with Absolute Labels */}
            <div className="relative">
                {/* Discount Badge */}
                {product.regular_price && product.price && (
                    <div className="absolute top-2 left-2 bg-[#004745] text-white px-2 py-1 rounded-md text-sm font-medium shadow">
                        {`${Math.round(
                            ((product.regular_price - product.price) / product.regular_price) * 100
                        )}% Off`}
                    </div>
                )}

                {/* Wishlist Icon */}
                <div className="absolute top-2 right-2 text-primary text-2xl cursor-pointer bg-white rounded-full p-1 shadow">
                    <AddToWishList product={product} />
                </div>

                {/* Product Image */}
                <Image
                    className="w-full h-auto aspect-square object-cover rounded-md"
                    src={
                        product.images[0]?.src ||
                        "https://cdn.shopify.com/s/files/1/0533/2089/files/placeholder-images-image_large.png?v=1530129081"
                    }
                    alt={product.name}
                    width={800}
                    height={450}
                />
            </div>

            {/* Product Details */}
            <div className="text-center mt-3 flex-1 flex flex-col justify-between">
                <h3 className="text-base font-normal line-clamp-2 leading-snug min-h-[48px]">
                    {product.name}
                </h3>

                <div className="flex justify-center items-center gap-4 mt-2">
                    <span className="text-xl font-bold text-red-600 leading-none">
                        ₹{product.price}
                    </span>

                    {product.regular_price && (
                        <span className="text-gray-500 text-lg line-through leading-none">
                            ₹{product.regular_price}
                        </span>
                    )}
                </div>
            </div>

            {/* Actions */}
            <div className="flex justify-around" style={{marginTop:'10px'}}>
                <AddToCart product={product} />
                <Link scroll={true}
                    href={`/products/${product.id}`}
                    className="default_btn"
                >
                    View Details
                </Link>
            </div>
        </div>

    );
}
