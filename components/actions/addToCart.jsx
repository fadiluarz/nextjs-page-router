'use client';
import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/redux/reducers/cart/cartSlice';

export default function AddToCart({ product }) {
    const dispatch = useDispatch();

    return (
        <button
            className="default_btn"
            onClick={() => {
                dispatch(addToCart(product));
                alert('Product added to cart!');
            }}>
            <i className="ri-shopping-cart-line"></i>
        </button>
    );
}
