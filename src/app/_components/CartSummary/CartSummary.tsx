"use client";

import { useCart } from "@/app/_context/CartContext";
import Link from "next/link";
import {
  FaShoppingBag,
  FaTruck,
  FaTag,
  FaLock,
  FaShieldAlt,
  FaUser,
} from "react-icons/fa";

export default function CartSummary() {

  const { cart, totalQty, isLoggedIn } = useCart();
  if (!cart.length) return null;

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const shipping = subtotal >= 500 ? 0 : 50;
  const total = subtotal + shipping;

  const remaining = Math.max(0, 500 - subtotal);
  const progress = Math.min((subtotal / 500) * 100, 100);

  //  LOGIN CHECK
  return (
    <div className="lg:col-span-1">
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden   shadow-sm">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-brand-600 to-brand-700 px-6 py-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <FaShoppingBag />
            Order Summary
          </h2>
          <p className="text-green-100 text-sm mt-1">
            {totalQty} items in your cart
          </p>
        </div>

        <div className="p-6 space-y-5">

          {/* FREE SHIPPING */}
         {/* FREE SHIPPING */}
{subtotal >= 550 ? (
  <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 flex items-center gap-3">
    
    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
      <FaTruck className="text-green-600" />
    </div>

    <div>
      <p className="font-semibold text-green-700">
        Free Shipping!
      </p>
      <p className="text-sm text-green-600">
        You qualify for free delivery
      </p>
    </div>

  </div>
) : (
  <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-4">
    
    <div className="flex items-center gap-2 mb-2">
      <FaTruck className="text-orange-500" />
      <span className="text-sm font-medium text-gray-700">
        Add {remaining} EGP for free shipping
      </span>
    </div>

    <div className="h-2 bg-orange-100 rounded-full overflow-hidden">
      <div
        className="h-full bg-gradient-to-r from-orange-400 to-amber-400 rounded-full transition-all duration-500"
        style={{ width: `${progress}%` }}
      />
    </div>

  </div>
)}

          {/* PRICES */}
          <div className="space-y-3">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span className="font-medium text-gray-900">
                {subtotal} EGP
              </span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span className="font-medium text-gray-900">
                {shipping === 0 ? "Free" : `${shipping} EGP`}
              </span>
            </div>

            <div className="border-t border-dashed border-gray-200 pt-3 mt-3">
              <div className="flex justify-between items-baseline">
                <span className="text-gray-900 font-semibold">
                  Total
                </span>

                <div className="text-right">
                  <span className="text-2xl font-bold text-gray-900">
                    {total}
                  </span>
                  <span className="text-sm text-gray-500 ml-1">
                    EGP
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* PROMO */}
          <button className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-gray-300 rounded-xl text-gray-600 hover:border-brand-400 hover:text-brand-600 hover:bg-brand-50/50 transition-all">
            <FaTag />
            <span className="text-sm font-medium">
              Apply Promo Code
            </span>
          </button>

          {isLoggedIn ? (
            <Link
              href="/checkout"
              className="w-full bg-gradient-to-r from-brand-600 to-brand-700 text-white py-4 px-6 rounded-xl font-semibold hover:from-brand-700 hover:to-brand-800 transition-all flex items-center justify-center gap-3 shadow-lg shadow-brand-600/20 active:scale-[0.98]"
            >
              <FaLock />
              <span>Secure Checkout</span>
            </Link>
          ) : (
            <Link
              href="/login?redirect=/cart"
              className="w-full bg-gradient-to-r from-brand-600 to-brand-700 text-white py-4 px-6 rounded-xl font-semibold hover:from-brand-700 hover:to-brand-800 transition-all flex items-center justify-center gap-3 shadow-lg shadow-brand-600/20 active:scale-[0.98]"
            >
              <FaUser />
              <span>Login to Checkout</span>
            </Link>
          )}

          {/* FEATURES */}
          <div className="flex items-center justify-center gap-4 py-2">
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <FaShieldAlt className="text-green-500" />
              Secure Payment
            </div>

            <div className="w-px h-4 bg-gray-200" />

            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <FaTruck className="text-blue-500" />
              Fast Delivery
            </div>
          </div>

          {/* CONTINUE */}
          <Link
            href="/"
            className="block text-center text-brand-600 hover:text-brand-700 text-sm font-medium py-2"
          >
            ← Continue Shopping
          </Link>

        </div>
      </div>
    </div>
  );
}