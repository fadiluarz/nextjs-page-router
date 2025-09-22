import React from 'react';
import { useDispatch } from 'react-redux';
import { removeFromCart } from '@/redux/reducers/cart/cartSlice';

export default function RemoveFromCart({ product }) {
    const dispatch = useDispatch();
    const handleRemoveCart = () => {
        dispatch(removeFromCart(product));
        alert('Product removed from cart!');
    };
    return (
        <button className="default_btn" onClick={handleRemoveCart}>
            <i className="ri-close-fill"></i>
        </button>
    );
}
