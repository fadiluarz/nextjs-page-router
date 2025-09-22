'use client';
import React from 'react';
import { useDispatch } from 'react-redux';
import { addToWishlist } from '@/redux/reducers/wishlist/wishlistSlice';

export default function AddToWishList({ product }) {
    const dispatch = useDispatch();
    return (
        <button
            className=""
            onClick={() => {
                dispatch(addToWishlist(product));
                alert('Product added to wishlist!');
            }}>
            <i className="ri-heart-add-line"></i>
        </button>
    );
}
