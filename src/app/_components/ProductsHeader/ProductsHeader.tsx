"use client";

import Link from "next/link";
import {
  FaFolderOpen,
  FaUser,
  FaHeart,
  FaShoppingCart,
  FaTag,
  FaBox,
  FaReceipt,
} from "react-icons/fa";
import { useWishlist } from "@/app/_context/WishlistContext";
import { useCart } from "@/app/_context/CartContext";

type HeaderType =
  | "category"
  | "subcategory"
  | "brand"
  | "account"
  | "wishlist"
  | "cart"
  | "orders"
  | "checkout"
  | "all";

export default function ProductsHeader({
  title,
  type = "all",
  ordersCount,
}: {
  title: string;
  type?: HeaderType;
  ordersCount?: number;
}) {
  const isAccount = type === "account";
  const isWishlist = type === "wishlist";
  const isCart = type === "cart";
  const isCategory = type === "category";
  const isSubcategory = type === "subcategory";
  const isBrand = type === "brand";
  const isOrders = type === "orders";
  const isCheckout = type === "checkout";

  const { count } = useWishlist();
  const { totalQty } = useCart();

  
  if (isWishlist) {
    return (
      <div className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 py-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/">Home</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">{title}</span>
          </nav>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center">
              <FaHeart className="text-xl text-red-500" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
              <p className="text-gray-500 text-sm">
                {count} items saved
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  
  if (isCart) {
    return (
      <div className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 py-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-brand-600 transition">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">{title}</span>
          </nav>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <span className="bg-gradient-to-r from-brand-600 to-brand-700 text-white w-12 h-12 rounded-xl flex items-center justify-center">
                  <FaShoppingCart />
                </span>
                {title}
              </h1>

              <p className="text-gray-500 mt-2">
                You have{" "}
                <span className="font-semibold text-brand-600">
                  {totalQty}
                </span>{" "}
                items in your cart
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  
  if (isOrders) {
    return (
      <div className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 py-8">

          {/* BREADCRUMB */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-brand-600 transition">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">{title}</span>
          </nav>

          {/* HEADER */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center shadow-lg">
                <FaBox className="text-white text-2xl" />
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  {title}
                </h1>

                <p className="text-gray-500 text-sm mt-1">
                  Track and manage your{" "}
                  <span className="font-semibold text-brand-600">
                    {ordersCount ?? 0}
                  </span>{" "}
                  orders
                </p>
              </div>
            </div>

            <Link
              href="/"
              className="text-brand-600 hover:text-brand-700 font-medium flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-brand-50 transition-all text-sm"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  
  if (isCheckout) {
    return (
      <div className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 py-8">

          {/* BREADCRUMB */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/cart">Cart</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">{title}</span>
          </nav>

          {/* HEADER */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">

            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <span className="bg-gradient-to-br from-brand-600 to-brand-700 text-white w-12 h-12 rounded-xl flex items-center justify-center shadow-lg">
                  <FaReceipt />
                </span>

                {title}
              </h1>

              <p className="text-gray-500 mt-2">
                Review your items and complete your purchase
              </p>
            </div>

            <Link
              href="/cart"
              className="text-brand-600 hover:text-brand-700 font-medium flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-green-50 transition-all"
            >
              Back to Cart
            </Link>
          </div>
        </div>
      </div>
    );
  }

  

  return (
    <div className="bg-gradient-to-br from-[#169c47] via-[#1BB152] to-[#4ade80] text-white">
      <div className="container mx-auto px-4 py-10 sm:py-14">

        {/* BREADCRUMB */}
        <nav className="flex items-center gap-2 text-sm text-white/70 mb-6 flex-wrap">
          <Link href="/">Home</Link>

          {isCategory && (
            <>
              <span>/</span>
              <Link href="/categories">Categories</Link>
            </>
          )}

          {isSubcategory && (
            <>
              <span>/</span>
              <Link href="/categories">Categories</Link>
              <span>/</span>
              <span>Subcategories</span>
            </>
          )}

          {isBrand && (
            <>
              <span>/</span>
              <Link href="/brands">Brands</Link>
            </>
          )}

          {isAccount && (
            <>
              <span>/</span>
              <span>Account</span>
            </>
          )}

          <span>/</span>
          <span className="text-white font-medium">{title}</span>
        </nav>

        {/* HEADER */}
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
            {isAccount ? (
              <FaUser className="text-3xl" />
            ) : isBrand ? (
              <FaTag className="text-3xl" />
            ) : (
              <FaFolderOpen className="text-3xl" />
            )}
          </div>

          <div>
            <h1 className="text-3xl sm:text-4xl font-bold">{title}</h1>

            <p className="text-white/80 mt-1">
              {isAccount
                ? "Manage your account settings"
                : isBrand
                ? `Explore ${title} brand products`
                : `Browse ${title} products`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}