"use client";
import Link from 'next/link';

export default function Header() {
  return (
    <div className="text-primary py-2 px-4">
      <div className="flex flex-wrap justify-between" style={{ padding: '5px 20px' }}>

        {/* Left Links */}
        <ul className="flex flex-wrap items-center gap-4 2xl:w-6/12">
          <li>
            <Link href="/" className="flex items-center gap-1">
              <i className="ri-box-3-line"></i> Order Status
            </Link>
          </li>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/about-us">About Us</Link></li>
          <li><Link href="/">Blogs</Link></li>
          <li><Link href="/contact-us">Contact Us</Link></li>
        </ul>

        {/* Right Info */}
        <ul className="flex flex-wrap items-center gap-4 2xl:w-6/12 justify-end text-bold">
          <li>
            <Link href="/" className="flex items-center gap-4">
              We deliver to you every day from <i className="ri-truck-line"></i>
              <span className="bg-[#004745] text-white rounded-sm text-sm" style={{ padding: '5px 15px' }}>8:00 AM to 10:00 PM</span>
            </Link>
          </li>
          <li><Link href="/">IND</Link></li>
          <li><Link href="/">ENG</Link></li>
        </ul>

      </div>
    </div>
  );
}
