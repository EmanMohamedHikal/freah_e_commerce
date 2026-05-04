"use client";

import { Product } from "@/types/product";
import {
  FaStar,
  FaRegStar,
  FaBolt,
} from "react-icons/fa";
import Link from "next/link";
import { useState } from "react";
import AddToCartButton from "@/app/_components/AddToCartButton/AddToCartButton";
import WishlistButton from "./../../_components/WishlistButton/WishlistButton";

type Props = {
  product: Product;
  isInWishlist: boolean;
};

export default function ProductInfo({ product, isInWishlist }: Props) {
  const [qty, setQty] = useState(1);

  const totalPrice = product.price * qty;

  const fullStars = Math.floor(product.ratingsAverage);
  const emptyStars = 5 - fullStars;

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      {/* CATEGORY + BRAND */}
      <div className="flex flex-wrap gap-2 mb-4">
        <Link
          href={`/categories/${product.category._id}`}
          className="bg-green-50 text-green-700 text-xs px-3 py-1.5 rounded-full hover:bg-green-100 transition"
        >
          {product.category.name}
        </Link>

        <span className="bg-gray-100 text-gray-700 text-xs px-3 py-1.5 rounded-full">
          {product.brand.name}
        </span>
      </div>
      {/* TITLE */}
      <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
        {product.title}
      </h1>
      {/*  RATING */}
      <div className="flex items-center gap-3 mb-4">
        <div className="text-yellow-400 flex gap-1">
          {Array(fullStars)
            .fill(0)
            .map((_, i) => (
              <FaStar key={i} />
            ))}

          {Array(emptyStars)
            .fill(0)
            .map((_, i) => (
              <FaRegStar key={i} />
            ))}
        </div>

        <span className="text-sm text-gray-600">
          {product.ratingsAverage} ({product.ratingsQuantity} reviews)
        </span>
      </div>
      {/*  PRICE */}
      <div className="flex items-center gap-3 mb-6">
        <span className="text-3xl font-bold text-gray-900">
          {product.price} EGP
        </span>
      </div>
      {/* STOCK */}
      <div className="flex items-center gap-2 mb-6">
        <span className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full bg-green-50 text-green-700">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          In Stock
        </span>
      </div>
      {/* DESCRIPTION */}
      <div className="border-t border-gray-100 pt-5 mb-6">
        <p className="text-gray-600 leading-relaxed">{product.description}</p>
      </div>
      {/*  QUANTITY */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Quantity
        </label>

        <div className="flex items-center gap-4">
          <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => setQty((prev) => prev - 1)}
              disabled={qty === 1}
              className={`px-4 py-3 transition ${
                qty === 1
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "hover:bg-gray-100 text-gray-700"
              }`}
            >
              -
            </button>

            <input
              value={qty}
              readOnly
              className="w-16 text-center outline-none"
            />

            <button
              onClick={() => setQty((prev) => prev + 1)}
              className="px-4 py-3 hover:bg-gray-100"
            >
              +
            </button>
          </div>

          <span className="text-sm text-gray-500">
            {product.quantity} available
          </span>
        </div>
      </div>
      {/*  TOTAL */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Total Price:</span>
          <span className="text-2xl font-bold text-green-600">
            {totalPrice} EGP
          </span>
        </div>
      </div>
      {/*  BUTTONS */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <AddToCartButton
          product={product}
          quantity={qty}
          variant="full"
          className="flex-1"
        />

        <button className="flex-1 bg-gray-900 text-white py-3.5 px-6 rounded-xl font-medium hover:bg-gray-800 flex items-center justify-center gap-2">
          <FaBolt />
          Buy Now
        </button>
      </div>
      {/*  WISHLIST */}
      <WishlistButton
        productId={product._id}
        initialState={isInWishlist}
      />{" "}
      {/*  FEATURES */}
      <div className="border-t border-gray-100 pt-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Feature title="Free Delivery" desc="Orders over $50" />
          <Feature title="30 Days Return" desc="Money back" />
          <Feature title="Secure Payment" desc="100% Protected" />
        </div>
      </div>
    </div>
  );
}

/*  Feature Component */
function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-10 w-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
        ✔
      </div>

      <div>
        <h4 className="font-medium text-sm">{title}</h4>
        <p className="text-xs text-gray-500">{desc}</p>
      </div>
    </div>
  );
}
