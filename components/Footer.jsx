import React from "react";
import Image from "next/image";
import appDownloadIcons from "@/public/assets/footer/app dowload icon.png";

export default function Footer() {
  return (
    <footer className="w-full footer-section bg-[#004745]" style={{ padding: '50px 10px' }}>
      <div className="flex flex-wrap">
        <div className="lg:w-4/12 flex flex-col items-center">
          <h3 className="text-lg font-semibold mb-4 text-white ">Download Now</h3>
          <Image
            className="w-[200px]"
            src={appDownloadIcons}
            alt="App Download Icons"
          />
        </div>
        <div className="lg:w-2/12 text-white">
          <ul>
            <strong>Quick Links</strong>
            <li>Order Tracking </li>
            <li>Home</li>
            <li>About Us </li>
            <li>Shop </li>
            <li>Blog </li>
            <li>Contact </li>
          </ul>
        </div>
        <div className="lg:w-3/12 text-white">
          <ul>
            <strong>Let Us Help You</strong>
            <li>Accessibility Statement</li>
            <li>Returns & Replacements</li>
            <li>Shipping Rates & Policies</li>
            <li>Refund and Returns Policy</li>
            <li>Terms and Conditions</li>
            <li>Help Center</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div className="lg:w-3/12 text-white">
          <ul>
            <strong>Let Us Help You</strong>
            <li>Accessibility Statement</li>
            <li>Returns & Replacements</li>
            <li>Shipping Rates & Policies</li>
            <li>Refund and Returns Policy</li>
            <li>Terms and Conditions</li>
            <li>Help Center</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
