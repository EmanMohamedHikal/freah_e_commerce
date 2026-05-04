"use client";

import { useState, useTransition, useEffect } from "react";
import { FaHeart } from "react-icons/fa6";
import { addToWishlist, removeFromWishlist } from "@/app/actions/wishlist";
import { useWishlist } from "@/app/_context/WishlistContext";

export default function WishlistButton({
  productId,
  initialState = false,
  variant = "button", 
}: {
  productId: string;
  initialState?: boolean;
  variant?: "button" | "icon";
}) {
  const { loadWishlist } = useWishlist();
  const [isInWishlist, setIsInWishlist] = useState(initialState);
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
  startTransition(async () => {
    if (isInWishlist) {
      await removeFromWishlist(productId);
      setIsInWishlist(false);
    } else {
      await addToWishlist(productId);
      setIsInWishlist(true);
    }

    await loadWishlist();
  });
};

  if (variant === "icon") {
    return (
      <button
        onClick={handleToggle}
        disabled={isPending}
        className="bg-white h-8 w-8 rounded-full flex items-center justify-center shadow-sm transition"
      >
        {isPending ? (
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></span>
        ) : (
          <FaHeart
            className={`transition ${
              isInWishlist
                ? "text-red-500 scale-110"
                : "text-gray-400 hover:text-red-500"
            }`}
          />
        )}
      </button>
    );
  }

  return (
    <div className="flex gap-3 mb-6">
      <button
        onClick={handleToggle}
        disabled={isPending}
        className={`flex-1 border-2 py-3 px-4 rounded-xl font-medium transition flex items-center justify-center gap-2
          ${
            isInWishlist
              ? "border-red-200 text-red-600 bg-red-50"
              : "border-gray-200 text-gray-700 hover:border-primary-300 hover:text-primary-600"
          }`}
      >
        {isPending ? (
          <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></span>
        ) : (
          <FaHeart />
        )}

        {isPending
          ? "Loading..."
          : isInWishlist
            ? "In Wishlist"
            : "Add to Wishlist"}
      </button>

      {/* Share */}
      <button className="border-2 border-gray-200 text-gray-700 py-3 px-4 rounded-xl hover:border-primary-300 hover:text-primary-600 transition">
        <svg viewBox="0 0 512 512" className="w-5 h-5 fill-current">
          <path d="M384 192c53 0 96-43 96-96s-43-96-96-96-96 43-96 96c0 5.4 .5 10.8 1.3 16L159.6 184.1c-16.9-15-39.2-24.1-63.6-24.1-53 0-96 43-96 96s43 96 96 96c24.4 0 46.6-9.1 63.6-24.1L289.3 400c-.9 5.2-1.3 10.5-1.3 16 0 53 43 96 96 96s96-43 96-96-43-96-96-96c-24.4 0-46.6 9.1-63.6 24.1L190.7 272c.9-5.2 1.3-10.5 1.3-16s-.5-10.8-1.3-16l129.7-72.1c16.9 15 39.2 24.1 63.6 24.1z" />
        </svg>
      </button>
    </div>
  );
}
