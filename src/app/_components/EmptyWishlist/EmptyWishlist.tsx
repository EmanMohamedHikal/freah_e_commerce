"use client";

import Link from "next/link";
import { FaHeart, FaArrowRight } from "react-icons/fa";

export default function EmptyWishlist() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-gray-50/50">
      <div className="container mx-auto px-4">
        <div className="max-w-sm mx-auto text-center">
          {/* ICON */}
          <div className="w-20 h-20 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-6">
            <FaHeart className="text-3xl text-gray-400" />
          </div>

          {/* TITLE */}
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Your wishlist is empty
          </h2>

          {/* DESC */}
          <p className="text-gray-500 text-sm mb-6">
            Browse products and save your favorites here.
          </p>

          {/* BUTTON */}
          <div className="flex flex-col gap-3">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-600 text-white font-semibold hover:bg-primary-700 transition-colors"
            >
              Browse Products
              <FaArrowRight className="text-sm" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
