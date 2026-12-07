import Image from "next/image";
import Link from "next/link";
import React from "react";
import { AccountPopover } from "./navbarLoginPopover";

const AMAZON_LOGO_SVG = "/logo.svg";
const AMAZON_CART_SVG = "/image.png";

export default function Navbar() {
  return (
    <nav className="flex items-center px-4 py-2 gap-2 bg-[#131921] text-white">
      {/* Logo */}
      <Link href="/" className="flex items-center">
        <Image
          src={AMAZON_LOGO_SVG}
          alt="Amazon.in"
          height={40}
          width={98}
          className="h-11 w-auto"
          style={{ minWidth: 98 }}
        />
        <span className="text-xs font-bold -ml-2 text-[#ffffff]">.in</span>
      </Link>
      {/* Location */}
      <div className="flex items-center px-2 hover:border hover:border-white rounded">
        <svg
          className="text-[#fffffff] mt-2"
          width="20"
          height="20"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M10 2C6.13 2 3 5.13 3 9c0 5.25 7 11 7 11s7-5.75 7-11c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 10 6a2.5 2.5 0 0 1 0 5.5z" />
        </svg>
        <div className="leading-tight -space-y-1">
          <span className="block text-xs text-gray-300">Deliver to</span>
          <span className="block text-sm font-bold">Select your address</span>
        </div>
      </div>
      {/* Search Bar */}
      <form className="flex flex-1 mx-4 rounded overflow-hidden bg-white">
        <select className="bg-gray-200 border-r border-gray-400 text-gray-700 text-xs px-2 py-2 w-14 focus:outline-none">
          <option>All</option>
          <option>All Categories</option>
          <option>Amazon Fashion</option>
          <option>Amazon Fresh</option>
          <option>Books</option>
          <option>Beauty</option>
          <option>Car and Motorbike</option>
          <option>Electronics</option>
          <option>GiftCards</option>
          <option>Furniture</option>
          <option>Jewellery</option>
          <option>Kindle Store</option>
          <option>Luggage and Bags</option>
          <option>Pet Supplies</option>
          <option>Prime Video</option>
          <option>Shoes and Handbags</option>
          <option>Softwares</option>
          <option>Subscribe & Save</option>
          <option>Under ₹500</option>
          <option>Watches</option>
          {/* ...other categories */}
        </select>
        <input
          type="text"
          placeholder="Search Amazon.in"
          className="flex-1 px-2 py-2 text-black outline-none"
        />
        <button
          type="submit"
          className="bg-[#febd69] px-3 flex items-center hover:bg-[#f3a847]"
        >
          {/* Search Icon */}
          <svg width="20" height="20" fill="black" viewBox="0 0 20 20">
            <path d="M12.9 14.32a8 8 0 1 1 1.41-1.41l4.38 4.38a1 1 0 0 1-1.41 1.41l-4.38-4.38zM8 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12z" />
          </svg>
        </button>
      </form>
      {/* Language Selector */}
      <div className="relative group inline-block text-white text-xs font-bold">
        {/* Trigger */}
        <div className="flex items-center px-2 py-1 hover:border hover:border-white rounded cursor-pointer">
          <Image
            src="https://flagcdn.com/in.svg"
            alt="IN"
            width={16}
            height={16}
            className="h-4 w-4 mr-2"
          />
          <span>English - EN</span>
        </div>

        {/* Dropdown on hover */}
        <div className="absolute left-0 mt-1 bg-gray-800 text-white rounded shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-opacity duration-200 z-50">
          <div className="flex flex-col p-3 space-y-1">
            {[
              { label: "हिन्दी - HI", value: "HI" },
              { label: "தமிழ் - TA", value: "TA" },
              { label: "తెలుగు - TE", value: "TE" },
              { label: "ಕನ್ನಡ - KN", value: "KN" },
              { label: "മലയാളം - ML", value: "ML" },
              { label: "বাংলা - BN", value: "BN" },
              { label: "मराठी - MR", value: "MR" },
            ].map((lang) => (
              <label
                key={lang.value}
                className="flex items-center space-x-2 cursor-pointer hover:text-yellow-400"
              >
                <input
                  type="radio"
                  name="language"
                  value={lang.value}
                  className="form-radio text-yellow-500"
                />
                <span>{lang.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Account Info */}
      <AccountPopover />
      {/* Returns & Orders */}
      <div className="px-2 hover:border hover:border-white rounded leading-tight -space-y-1">
        <span className="block text-xs">Returns</span>
        <span className="block text-sm font-bold">& Orders</span>
      </div>
      {/* Cart */}
      <Link
        href="/cart"
        className="flex items-end px-2 hover:border hover:border-white rounded relative"
      >
        <Image
          src={AMAZON_CART_SVG}
          alt="Cart"
          height={40}
          width={40}
          className="h-10 w-12 bg-transparent  mix-blend-screen"
        />
        <span className="text-[#f08804] absolute top-0 left-7.5">0</span>
        <span className="-ml-1.5 mb-1 text-sm font-bold">Cart</span>
      </Link>
    </nav>
  );
}
