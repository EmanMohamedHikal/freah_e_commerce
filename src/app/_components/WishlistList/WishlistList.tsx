"use client";

import Link from "next/link";
import Image from "next/image";
import { FaTrash, FaShoppingCart } from "react-icons/fa";
type Product = {
  _id: string;
  title: string;
  imageCover: string;
  category: { name: string };
  price: number;
  priceAfterDiscount?: number;
};

export default function WishlistTable({ products }: { products: Product[] }) {
  if (!products.length) {
    return (
      <div className="text-center py-20 text-gray-500">
        Wishlist is empty 😢
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        
        {/* HEADER */}
        <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b text-sm font-medium text-gray-500">
          <div className="col-span-6">Product</div>
          <div className="col-span-2 text-center">Price</div>
          <div className="col-span-2 text-center">Status</div>
          <div className="col-span-2 text-center">Actions</div>
        </div>

        {/* ITEMS */}
        <div className="divide-y">
          {products.map((item) => (
            <div
              key={item._id}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 md:px-6 md:py-5 items-center hover:bg-gray-50/50 transition"
            >
              {/* PRODUCT */}
              <div className="md:col-span-6 flex items-center gap-4">
                <Link
                  href={`/products/${item._id}`}
                  className="w-20 h-20 rounded-xl bg-gray-50 border overflow-hidden shrink-0"
                >
                  <Image
                    src={item.imageCover}
                    alt={item.title}
                    width={80}
                    height={80}
                    className="w-full h-full object-contain p-2"
                  />
                </Link>

                <div className="min-w-0">
                  <Link
                    href={`/products/${item._id}`}
                    className="font-medium text-gray-900 hover:text-primary-600 line-clamp-2"
                  >
                    {item.title}
                  </Link>

                  <p className="text-sm text-gray-400 mt-1">
                    {item.category?.name}
                  </p>
                </div>
              </div>

              {/* PRICE */}
              <div className="md:col-span-2 flex md:justify-center items-center gap-2">
                <span className="md:hidden text-sm text-gray-500">Price:</span>

                <div className="text-right md:text-center">
                  <div className="font-semibold text-gray-900">
                    {item.price} EGP
                  </div>

                  {item.priceAfterDiscount && (
                    <div className="text-sm text-gray-400 line-through">
                      {item.priceAfterDiscount} EGP
                    </div>
                  )}
                </div>
              </div>

              {/* STATUS */}
              <div className="md:col-span-2 flex md:justify-center">
                <span className="md:hidden text-sm text-gray-500 mr-2">
                  Status:
                </span>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  In Stock
                </span>
              </div>

              {/* ACTIONS */}
              <div className="md:col-span-2 flex items-center gap-2 md:justify-center">
                <button className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-primary-600 text-white hover:bg-primary-700 transition">
                  <FaShoppingCart className="text-xs" />
                  <span className="md:hidden lg:inline">
                    Add to Cart
                  </span>
                </button>

                <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition">
                  <FaTrash className="text-sm" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <div className="mt-8 flex items-center justify-between">
        <Link
          href="/products"
          className="text-gray-500 hover:text-primary-600 text-sm font-medium transition"
        >
          ← Continue Shopping
        </Link>
      </div>
    </div>
  );
}