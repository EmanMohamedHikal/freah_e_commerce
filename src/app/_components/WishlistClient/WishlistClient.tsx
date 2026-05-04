"use client";

import { useState, useTransition } from "react";
import { removeFromWishlist, addToWishlist } from "@/app/actions/wishlist";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FaTrash } from "react-icons/fa6";
import { FaShoppingCart } from "react-icons/fa";
import Image from "next/image";
import { useWishlist } from "@/app/_context/WishlistContext";
import EmptyWishlist from "../EmptyWishlist/EmptyWishlist";
import AddToCartButton from "../AddToCartButton/AddToCartButton";
import Swal from "sweetalert2"; 
import { Metadata } from "next";

type WishlistItem = {
  _id: string;
  title: string;
  imageCover: string;
  price: number;
  priceAfterDiscount?: number;
  category?: {
    name: string;
  };
};
export const metadata: Metadata = {
  title: "FreshCart | WishList"
};
export default function WishlistClient({
  initialData = [],
}: {
  initialData: WishlistItem[];
}) {
  const [addedItems, setAddedItems] = useState<string[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>(initialData || []);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const { loadWishlist } = useWishlist();


  // REMOVE WITH ALERT
  const handleRemove = async (id: string) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This item will be removed from your wishlist",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, remove it",
    });
    if (!result.isConfirmed) return;

    Swal.fire({
      title: "Removing...",
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading(),
    });

    startTransition(async () => {
      try {
        setWishlist((prev) => prev.filter((item) => item._id !== id));

        await removeFromWishlist(id);

        await loadWishlist();

        Swal.fire({
          icon: "success",
          title: "Removed!",
          timer: 1200,
          showConfirmButton: false,
        });
      } catch {
        Swal.fire({
          icon: "error",
          title: "Error",
        });
      }
    });
  };

  //add
  const handleAdd = (id: string) => {
    startTransition(async () => {
      await addToWishlist(id);

      await loadWishlist();
    });
  };

  if (!wishlist.length) {
    return <EmptyWishlist />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {/* HEADER */}
        <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-100 text-sm font-medium text-gray-500">
          <div className="col-span-6">Product</div>
          <div className="col-span-2 text-center">Price</div>
          <div className="col-span-2 text-center">Status</div>
          <div className="col-span-2 text-center">Actions</div>
        </div>

        {/* ITEMS */}
        <div className="divide-y divide-gray-100">
          {wishlist.map((item) => (
            <div
              key={item._id}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 md:px-6 md:py-5 items-center hover:bg-gray-50/50 transition-colors"
            >
              {/* PRODUCT */}
              <div className="md:col-span-6 flex items-center gap-4">
                <Link
                  href={`/products/${item._id}`}
                  className="w-20 h-20 rounded-xl bg-gray-50 border border-gray-100 overflow-hidden shrink-0"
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
                    className="font-medium text-gray-900 hover:text-primary-600 transition-colors line-clamp-2"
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
                {addedItems.includes(item._id) ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-green-700">
                    <FaShoppingCart className="text-xs" />
                    Added to Cart
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                    In Stock
                  </span>
                )}
              </div>

              {/* ACTIONS */}
              <div className="md:col-span-2 flex items-center gap-2 md:justify-center">
                {addedItems.includes(item._id) ? (
                  <Link
                    href="/cart"
                    className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
                  >
                    <span className="text-green-600 text-xs">✔</span>
                    <span className="md:hidden lg:inline">View Cart</span>
                  </Link>
                ) : (
                  <AddToCartButton
                    product={{
                      _id: item._id,
                      title: item.title,
                      price: item.price,
                      images: [item.imageCover],
                    }}
                    quantity={1}
                    variant="full"
                    className="flex-1"
                    onSuccess={() => {
                      setAddedItems((prev) => [...prev, item._id]);
                    }}
                  />
                )}

                {/* 🗑 DELETE */}
                <button
                  onClick={() => handleRemove(item._id)}
                  disabled={isPending}
                  className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-all disabled:opacity-50"
                >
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
          className="text-gray-500 hover:text-brand-600 text-sm font-medium transition-colors"
        >
          ← Continue Shopping
        </Link>
      </div>
    </div>
  );
}
