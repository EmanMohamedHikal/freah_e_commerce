"use client";

import Link from "next/link";
import {
  FaAppleAlt,
  FaCarrot,
  FaLemon,
  FaSeedling,
  FaShoppingCart,
  FaHome,
  FaArrowLeft,
} from "react-icons/fa";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#fafbfc] flex items-center justify-center px-4 py-16 relative overflow-hidden">
      {/*  BACKGROUND ICONS */}
      <div className="absolute inset-0 overflow-hidden">
        <Floating icon={<FaAppleAlt />} className="top-[10%] left-[5%]" />
        <Floating icon={<FaCarrot />} className="top-[20%] right-[10%]" />
        <Floating icon={<FaLemon />} className="bottom-[25%] left-[8%]" />
        <Floating icon={<FaSeedling />} className="bottom-[15%] right-[15%]" />

        {/* BLUR */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-green-100/30 rounded-full blur-3xl" />
      </div>

      {/* 🔵 CONTENT */}
      <div className="relative z-10 max-w-xl w-full text-center">
        {/* 🛒 ICON */}
        <div className="flex justify-center mb-10">
          <div className="relative">
            <div className="absolute inset-0 w-72 h-60 bg-green-100/50 rounded-[32px] blur-2xl" />

            <div className="relative w-72 h-60">
              <div className="absolute inset-0 m-auto w-60 h-44 bg-white rounded-3xl shadow-xl flex items-center justify-center">
                <FaShoppingCart className="text-7xl text-green-400/80" />
              </div>

              {/* 404 */}
              <div className="absolute -top-2 -right-2">
                <div className="w-20 h-20 rounded-full bg-green-600 flex items-center justify-center text-white font-black text-2xl shadow-lg">
                  404
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TEXT */}
        <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
          Oops! Nothing Here
        </h1>

        <p className="text-gray-500 text-lg mb-10">
          Looks like this page went out of stock! Don&apos;t worry, there&apos;s
          plenty more fresh content to explore.
        </p>

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 bg-green-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-green-700 transition"
          >
            <FaHome />
            Go To Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="flex items-center justify-center gap-2 bg-white border px-8 py-4 rounded-2xl font-bold hover:bg-gray-50 transition"
          >
            <FaArrowLeft />
            Go Back
          </button>
        </div>

        {/*  POPULAR DESTINATIONS */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
          <p className="text-center text-sm font-medium text-gray-400 uppercase tracking-wider mb-4">
            Popular Destinations
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/products"
              className="px-5 py-2.5 rounded-xl bg-green-50 text-green-700 font-semibold text-sm hover:bg-green-100 transition-colors"
            >
              All Products
            </Link>

            <Link
              href="/categories"
              className="px-5 py-2.5 rounded-xl bg-gray-100 text-gray-700 font-semibold text-sm hover:bg-gray-200 transition-colors"
            >
              Categories
            </Link>

            <Link
              href="/deals"
              className="px-5 py-2.5 rounded-xl bg-gray-100 text-gray-700 font-semibold text-sm hover:bg-gray-200 transition-colors"
            >
              Today&apos;s Deals
            </Link>

            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-xl bg-gray-100 text-gray-700 font-semibold text-sm hover:bg-gray-200 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function Floating({
  icon,
  className,
}: {
  icon: React.ReactNode;
  className: string;
}) {
  return (
    <div
      className={`absolute text-green-200 text-3xl animate-bounce ${className}`}
    >
      {icon}
    </div>
  );
}