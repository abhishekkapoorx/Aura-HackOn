"use client"

import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-[#232f3e] text-white">
      {/* Back to top */}
      <div className="bg-[#37475a] text-center py-4">
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-sm hover:underline">
          Back to top
        </button>
      </div>

      {/* Main footer content */}
      <div className="px-8 py-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <nav aria-label="Company Information">
            <h3 className="font-bold text-white mb-4" id="footer-know-us">Get to Know Us</h3>
            <ul className="space-y-2 text-sm" aria-labelledby="footer-know-us">
              <li><Link href="#" className="text-gray-300 hover:underline">Careers</Link></li>
              <li><Link href="#" className="text-gray-300 hover:underline">Blog</Link></li>
              <li><Link href="#" className="text-gray-300 hover:underline">About Amazon</Link></li>
              <li><Link href="#" className="text-gray-300 hover:underline">Investor Relations</Link></li>
              <li><Link href="#" className="text-gray-300 hover:underline">Amazon Devices</Link></li>
            </ul>
          </nav>

          <nav aria-label="Seller Information">
            <h3 className="font-bold text-white mb-4" id="footer-make-money">Make Money with Us</h3>
            <ul className="space-y-2 text-sm" aria-labelledby="footer-make-money">
              <li><Link href="/seller" className="text-gray-300 hover:underline">Sell products on Amazon</Link></li>
              <li><Link href="#" className="text-gray-300 hover:underline">Sell on Amazon Business</Link></li>
              <li><Link href="#" className="text-gray-300 hover:underline">Sell apps on Amazon</Link></li>
              <li><Link href="#" className="text-gray-300 hover:underline">Become an Affiliate</Link></li>
              <li><Link href="#" className="text-gray-300 hover:underline">Advertise Your Products</Link></li>
            </ul>
          </nav>

          <nav aria-label="Payment Information">
            <h3 className="font-bold text-white mb-4" id="footer-payment">Amazon Payment Products</h3>
            <ul className="space-y-2 text-sm" aria-labelledby="footer-payment">
              <li><Link href="#" className="text-gray-300 hover:underline">Amazon Business Card</Link></li>
              <li><Link href="#" className="text-gray-300 hover:underline">Shop with Points</Link></li>
              <li><Link href="#" className="text-gray-300 hover:underline">Reload Your Balance</Link></li>
              <li><Link href="#" className="text-gray-300 hover:underline">Amazon Currency Converter</Link></li>
            </ul>
          </nav>

          <nav aria-label="Help and Support">
            <h3 className="font-bold text-white mb-4" id="footer-help">Let Us Help You</h3>
            <ul className="space-y-2 text-sm" aria-labelledby="footer-help">
              <li><Link href="#" className="text-gray-300 hover:underline">Amazon and COVID-19</Link></li>
              <li><Link href="#" className="text-gray-300 hover:underline">Your Account</Link></li>
              <li><Link href="#" className="text-gray-300 hover:underline">Your Orders</Link></li>
              <li><Link href="#" className="text-gray-300 hover:underline">Shipping Rates & Policies</Link></li>
              <li><Link href="#" className="text-gray-300 hover:underline">Returns & Replacements</Link></li>
              <li><Link href="#" className="text-gray-300 hover:underline">Help</Link></li>
            </ul>
          </nav>
        </div>
      </div>

      {/* Bottom section */}
      <div className="border-t border-gray-600 py-6">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
            <div className="text-sm text-gray-300">© 1996-2025, Amazon.com, Inc. or its affiliates</div>
            <nav aria-label="Legal Policies">
              <div className="flex space-x-6 text-sm">
                <Link href="#" className="text-gray-300 hover:underline">Privacy Notice</Link>
                <Link href="#" className="text-gray-300 hover:underline">Your Ads Privacy Choices</Link>
                <Link href="#" className="text-gray-300 hover:underline">Conditions of Use</Link>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}