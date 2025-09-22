"use client";
import Link from "next/link";
import React, { useState } from "react";
import Image from "next/image";
import Logo from '@/public/midoz-logo.svg'
import SearchBar from "@/components/SearchBar";
import {
  SignInButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import { useSelector } from "react-redux";

export default function MainHeader() {
  const cartItems = useSelector((state) => state.cart.items);
  const cartItemCount = cartItems?.length;

  return (
    <header className="w-full bg-[#004745] shadow" style={{ padding: '15px 20px' }}>
      <div className="flex flex-wrap items-center max-w-screen-2xl mx-auto gap-4" >
        {/* Logo */}
        <div className="lg:w-2/12">
          <Link href="/">
            <Image
              src={Logo}
              alt="Logo"
              width={200}
              height={30}
              className="object-cover"
            />
          </Link>
        </div>

        {/* Delivery Column */}
        <div className="lg:w-2/12 flex items-center gap-2 border-2 rounded-md border-accent text-white" style={{ padding: '10px 20px' }}>
          <i className="ri-map-pin-2-line text-xl"></i>
          <span className="text-sm">Select Location</span>
        </div>

        {/* Search Bar */}
        <div className="lg:w-5/12 flex">
          <SearchBar />
        </div>

        {/* Cart */}
        <div>
          <Link href="/cart" className="relative">
            {cartItemCount !== 0 && (
              <div className="absolute -right-2 -top-1 bg-white text-primary rounded-full w-5 h-5 flex items-center justify-center text-xs border-primary">
                {cartItemCount}
              </div>
            )}
            <div className="text-2xl bg-white text-primary p-3 rounded-md" style={{ padding: '10px' }}>
              <i className="ri-shopping-cart-2-line"></i>
            </div>
          </Link>
        </div>

        {/* Wishlist */}
        <div>
          <Link href="/wishlist">
            <div className="text-2xl bg-white text-primary p-3 rounded-md cursor-pointer" style={{ padding: '10px' }}>
              <i className="ri-heart-line"></i>
            </div>
          </Link>
        </div>

        {/* User */}
        <div>
          <SignedIn>
            <UserButton />
          </SignedIn>
          <SignedOut>
            <SignInButton mode="modal">
              <div className="flex items-center gap-2 text-primary bg-white cursor-pointer rounded-md" style={{ padding: '10px' }}>
                <i className="ri-user-line text-xl"></i> Login
              </div>
            </SignInButton>
          </SignedOut>
        </div>
      </div>
    </header>
  );
}
