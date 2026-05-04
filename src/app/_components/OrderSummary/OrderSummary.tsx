"use client";

import Image from "next/image";
import { FaShoppingBag, FaTruck, FaBox, FaShieldAlt } from "react-icons/fa";
import { useRouter } from "next/navigation";

import { CartItem } from "@/types/cart";
import { useState } from "react";
export default function OrderSummary({
  cartItems,
  isAddressValid,
  paymentMethod,
  shippingAddress,
  cartId,
}: {
  cartItems: CartItem[];
  isAddressValid: boolean;
  paymentMethod: "cash" | "card";
  shippingAddress: {
    city: string;
    details: string;
    phone: string;
  };
  cartId: string;
}) {
  const shipping = 50;
  const [loading, setLoading] = useState(false);
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.count,
    0,
  );
  const router = useRouter();

  const total = subtotal + shipping;
  const handlePlaceOrder = async () => {
    console.log("CLICKED");
    if (!isAddressValid || loading) return;

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cartId,
          shippingAddress,
          paymentMethod,
        }),
      });

      const data = await res.json();

      // CARD (Stripe)
      if (paymentMethod === "card") {
        if (data?.session?.url) {
          location.href = data.session.url;
        } else {
        }
      }

      //  CASH
      else {
        router.push("/orders");
      }
    } catch (err) {
      throw new Error("Order failed");
    }
  };
  console.log("isAddressValid:", isAddressValid);
  return (
    <div className="lg:col-span-1">
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm sticky top-4">
        {/* HEADER */}
        <div className="bg-gradient-to-r from-brand-600 to-brand-700 px-6 py-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <FaShoppingBag />
            Order Summary
          </h2>

          <p className="text-green-100 text-sm mt-1">{cartItems.length} item</p>
        </div>

        <div className="p-5">
          {/* ITEMS */}
          <div className="space-y-3 max-h-56 overflow-y-auto mb-5 pr-1">
            {cartItems.length > 0 ? (
              cartItems.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  {/* IMAGE */}
                  <div className="w-14 h-14 rounded-lg bg-white p-1 border border-gray-100 shrink-0">
                    <Image
                      src={item.product.imageCover}
                      alt={item.product.title}
                      width={56}
                      height={56}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* INFO */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {item.product.title}
                    </p>

                    <p className="text-xs text-gray-500 mt-0.5">
                      {item.count} × {item.price} EGP
                    </p>
                  </div>

                  {/* PRICE */}
                  <p className="text-sm font-bold text-gray-900 shrink-0">
                    {item.price * item.count}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-400 text-sm py-4">
                Your cart is empty
              </p>
            )}
          </div>

          <hr className="border-gray-100 my-4" />

          {/* TOTAL */}
          <div className="space-y-3">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span className="font-medium">{subtotal} EGP</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span className="flex items-center gap-2">
                <FaTruck className="text-gray-400" />
                Shipping
              </span>
              <span className="font-medium">{shipping} EGP</span>
            </div>

            <hr className="border-gray-100" />

            <div className="flex justify-between items-center">
              <span className="text-lg font-bold text-gray-900">Total</span>

              <div className="text-right">
                <span className="text-2xl font-bold text-brand-600">
                  {total}
                </span>
                <span className="text-sm text-gray-500 ml-1">EGP</span>
              </div>
            </div>
          </div>

          {/* BUTTON */}
          <button
            onClick={handlePlaceOrder}
            disabled={cartItems.length === 0 || !isAddressValid}
            className={`w-full mt-6 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] ${
              cartItems.length === 0 || !isAddressValid
                ? "bg-gray-300 text-gray-500 cursor-not-allowed shadow-none"
                : "bg-gradient-to-r from-brand-600 to-brand-700 text-white hover:from-brand-700 hover:to-green-800 shadow-brand-600/20"
            }`}
          >
            {loading ? "Processing..." : "Place Order"}
            <FaShieldAlt />
            Place Order
          </button>
          {/* FOOTER */}
          <div className="flex items-center justify-center gap-4 mt-4 py-3 border-t border-gray-100">
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <FaShieldAlt className="text-green-500" />
              <span>Secure</span>
            </div>

            <div className="w-px h-4 bg-gray-200"></div>

            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <FaTruck className="text-blue-500" />
              <span>Fast Delivery</span>
            </div>

            <div className="w-px h-4 bg-gray-200"></div>

            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <FaBox className="text-orange-500" />
              <span>Easy Returns</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
