'use client';
import React from 'react';
import { useSelector } from 'react-redux';
import Image from 'next/image';
import Link from 'next/link';
import RemoveFromCart from '@/components/actions/removeFromCart'
export default function Page() {
  const cartItems = useSelector((state) => state.cart.items);

  return (
    <div className="p-4">
      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-auto">
          <h1 className="font-semibold text-center text-[40px] mb-4">Your cart is empty</h1>
          <Image
            className="w-60 h-auto"
            src="https://cdn-icons-png.flaticon.com/512/11329/11329060.png"
            alt="Empty cart"
            width={200}
            height={200}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" style={{ padding: '20px' }}>
          {cartItems.map((product) => (
            <div key={product.id} className="product-grid-item relative border rounded-lg shadow-sm bg-accent" style={{ padding: '10px' }}>
              <div className="flex justify-between mb-2">
                <div className="text-red-500 font-semibold">
                  {product.regular_price && product.price && product.regular_price !== product.price ? (
                    `${Math.round(((product.regular_price - product.price) / product.regular_price) * 100)}% OFF`
                  ) : null}
                </div>
                <div className="text-gray-400"><i className="ri-heart-add-line"></i></div>
              </div>

              <div className="product-grid-image mb-3">
                <Image
                  className="w-full h-auto object-cover rounded-md"
                  src={product.images[0]?.src || "https://cdn.shopify.com/s/files/1/0533/2089/files/placeholder-images-image_large.png?v=1530129081"}
                  alt={product.name}
                  width={800}
                  height={450}
                />
              </div>

              <div className="product-grid-details mb-3">
                <h3 className="text-lg font-medium">{product.name}</h3>
                <div className="text-gray-700 mt-1">
                  <span className="text-xl font-bold text-black mr-2">₹{product.price}</span>
                  {product.regular_price && product.price !== product.regular_price && (
                    <span className="line-through text-sm text-gray-500">₹{product.regular_price}</span>
                  )}
                </div>
              </div>

              <div className="product-grid-actions flex justify-around">
                <RemoveFromCart product={product.id} />
                <Link href={`/products/${product.id}`} className="default_btn">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
