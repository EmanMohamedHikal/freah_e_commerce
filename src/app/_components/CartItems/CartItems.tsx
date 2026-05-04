"use client";

import { useCart } from "@/app/_context/CartContext";
import { FaPlus, FaMinus, FaTrash, FaCheck } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import Swal from "sweetalert2";
import { useState } from "react";

export default function CartItems() {
  const { cart, increase, decrease, remove, clear } = useCart();
  const [loadingId, setLoadingId] = useState<string | null>(null);

  if (cart.length === 0) return null;

  async function handleClear() {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This will remove all items from your cart",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, clear it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      await clear();

      Swal.fire({
        title: "Cleared!",
        text: "Your cart is now empty",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  }

  async function handleRemove(id: string) {
    const result = await Swal.fire({
      title: "Remove item?",
      text: "This item will be removed from your cart",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#9ca3af",
      confirmButtonText: "Remove",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      setLoadingId(id);
      await remove(id);
      setLoadingId(null);

      Swal.fire({
        title: "Removed!",
        icon: "success",
        timer: 1200,
        showConfirmButton: false,
      });
    }
  }

  return (
    <div className="lg:col-span-2">
      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item._id}
            className="relative bg-white rounded-2xl shadow-sm hover:shadow-md border border-gray-100 transition-all duration-300"
          >
            {/* LOADING OVERLAY */}
            {loadingId === item._id && (
              <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center rounded-2xl z-10">
                <div className="flex flex-col items-center gap-2">
                  <span className="w-6 h-6 border-2 border-brand-600 border-t-transparent rounded-full animate-spin" />
                  <span className="text-xs text-gray-600 font-medium">
                    Updating...
                  </span>
                </div>
              </div>
            )}
            <div className="relative">
              <div className="p-4 sm:p-5">
                <div className="flex gap-4 sm:gap-6">
                  {/* IMAGE */}
                  <Link
                    href={`/products/${item._id}`}
                    className="relative shrink-0 group"
                  >
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-xl bg-gradient-to-br from-gray-50 via-white to-gray-100 p-3 border border-gray-100 overflow-hidden">
                      <Image
                        src={item.images?.[0] || "/placeholder.png"}
                        alt={item.title}
                        width={200}
                        height={200}
                        className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>

                    <div className="absolute -bottom-1 -right-1 bg-green-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <FaCheck className="text-[8px]" />
                      In Stock
                    </div>
                  </Link>

                  {/* INFO */}
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="mb-3">
                      <Link
                        href={`/products/${item._id}`}
                        className="group/title"
                      >
                        <h3 className="font-semibold text-gray-900 group-hover/title:text-brand-600 transition-colors leading-relaxed text-base sm:text-lg">
                          {item.title}
                        </h3>
                      </Link>

                      <div className="flex items-center gap-2 mt-2">
                        <span className="inline-block px-2.5 py-1 bg-gradient-to-r from-green-50 to-emerald-50 text-brand-700 text-xs font-medium rounded-full">
                          {item.category || "Product"}
                        </span>

                        <span className="text-xs text-gray-400">•</span>

                        <span className="text-xs text-gray-500">
                          SKU: {item._id.slice(-6).toUpperCase()}
                        </span>
                      </div>
                    </div>

                    {/* PRICE */}
                    <div className="mb-4">
                      <div className="flex items-baseline gap-2">
                        <span className="text-brand-600 font-bold text-lg">
                          {item.price} EGP
                        </span>
                        <span className="text-xs text-gray-400">per unit</span>
                      </div>
                    </div>

                    {/* ACTIONS */}
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                      {/* QUANTITY */}
                      <div className="flex items-center">
                        <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-200">
                          <button
                            disabled={
                              item.quantity === 1 || loadingId === item._id
                            }
                            onClick={async () => {
                              setLoadingId(item._id);
                              await decrease(item._id);
                              setLoadingId(null);
                            }}
                            className="h-8 w-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-gray-500 hover:text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none transition-all"
                          >
                            <FaMinus className="text-xs" />
                          </button>

                          <span className="w-12 text-center font-bold text-gray-900">
                            {item.quantity}
                          </span>

                          <button
                            disabled={loadingId === item._id}
                            onClick={async () => {
                              setLoadingId(item._id);
                              await increase(item._id);
                              setLoadingId(null);
                            }}
                            className="h-8 w-8 rounded-lg bg-brand-600 shadow-sm shadow-green-600/30 flex items-center justify-center text-white hover:bg-brand-700 transition-all disabled:opacity-50"
                          >
                            <FaPlus className="text-xs" />
                          </button>
                        </div>
                      </div>

                      {/* TOTAL + REMOVE */}
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-xs text-gray-400 mb-0.5">Total</p>
                          <p className="text-xl font-bold text-gray-900">
                            {item.price * item.quantity}
                            <span className="text-sm font-medium text-gray-400">
                              {" "}
                              EGP
                            </span>
                          </p>
                        </div>

                        <button
                          onClick={() => handleRemove(item._id)}
                          disabled={loadingId === item._id}
                          className="h-10 w-10 rounded-xl border border-red-200 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white hover:border-red-500 flex items-center justify-center transition-all duration-200 disabled:opacity-50"
                        >
                          <FaTrash className="text-sm" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <div className="mt-6 pt-6 border-t border-gray-200 flex items-center justify-between">
        <Link
          href="/"
          className="text-brand-600 hover:text-brand-700 font-medium text-sm flex items-center gap-2"
        >
          ← Continue Shopping
        </Link>

        <button
          onClick={handleClear}
          className="group flex items-center gap-2 text-sm text-gray-400 hover:text-red-500 transition-colors"
        >
          <FaTrash className="text-xs group-hover:scale-110 transition-transform" />
          <span>Clear all items</span>
        </button>
      </div>
    </div>
  );
}
