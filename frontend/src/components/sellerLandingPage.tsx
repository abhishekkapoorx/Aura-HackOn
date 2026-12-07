"use client";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

export default function AmazonSellerHero() {
  const { status } = useSession();
  const router = useRouter();
  useEffect(() => {
      if (status === "loading") return

      if (status === "authenticated") {
        router.push("/seller/dashboard")
        return
      }
    }, [status, router])
  return (
    <div className="w-full font-Ember p-2 ">
      {/* Navigation Bar */}
      <div className="px-20 py-6 w-full bg-white mt-28 ">
        <nav className="flex items-center justify-between mx-20 ">
        <div className="flex items-center">
          <Image
            src="https://m.media-amazon.com/images/G/01/sell/navigation/logos/amazon-in-half-logo.svg"
            alt="Amazon Seller"
            width={98}
            height={40}
            className="h-8"
          />
        </div>
        <Link
          href="seller-login"
          className="bg-[#ff9900] hover:shadow-2xl text-[#232f3e] font-semibold px-6 py-2 rounded-full shadow transition text-base"
        >
          Start Selling
        </Link>
      </nav>
      </div>

      {/* Hero Section */}
      <section className="flex flex-col lg:flex-row items-center justify-between px-28 py-12 bg-[url('https://m.media-amazon.com/images/G/01/sell/images/bg/squid-mid-bg-50.svg')] bg-[#131921] bg-center">
        {/* Left Content */}
        <div className="flex-1 max-w-xl">
          <h2 className="text-2xl text-white font-semibold mb-2">
            Announced:
          </h2>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            ZERO referral fee on over 1.2 crore products
          </h1>
          <h3 className="text-xl text-white font-medium mb-4">
            Highest-ever seller fee reduction
          </h3>
          <Link
            href="https://sell.amazon.in/fees-and-pricing/fee-schedule?...ref=consumerapp"
            className="text-[#ffd814] underline font-semibold mb-8 inline-block"
            aria-label="Click to know more details about seller fee drop"
            target="_blank"
            rel="noopener noreferrer"
          >
            Know more
          </Link>
          <div className="flex items-center gap-4 mt-8">
            <Link
              href="/seller/login"
              className="bg-[#ff9900] hover:bg-scale-105 duration-150 text-[#232f3e] font-bold px-8 py-3 rounded-full shadow text-lg transition border-4 border-white"
              aria-label="Sign up to sell with zero referral fee"
            >
              Sign up
            </Link>
          </div>
        </div>
        {/* Right Image */}
        <div className="flex-1 flex justify-center mt-8 lg:mt-0">
          <Image
            src="https://m.media-amazon.com/images/G/31/amazonservices/Selling_fee_drop_GIF.gif"
            alt="Woman announcing selling fee drop"
            width={500}
            height={500}
            title="Woman announcing selling fee drop"
            className="h-[350px] md:h-[500px] w-auto rounded-lg "
          />
        </div>
      </section>

    </div>
  );
}
