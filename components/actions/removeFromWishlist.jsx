import React from 'react';
import { useDispatch } from 'react-redux';
import { removeFromWishlist } from '@/redux/reducers/wishlist/wishlistSlice';

export default function RemoveFromWishList({ product }) {
    const dispatch = useDispatch();
    const handleRemoveWishlist = () => {
        dispatch(removeFromWishlist(product));
        alert('Product removed from wishlist!');
    };
    return (
        <button className="default_btn" onClick={handleRemoveWishlist}>
            <i className="ri-close-fill"></i>
        </button>
    );
}
