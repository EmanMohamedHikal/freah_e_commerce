"use client";

import Image from "next/image";
import { FaShoppingBag, FaTruck, FaBox, FaShieldAlt } from "react-icons/fa";

type CartItem = {
  _id: string;
  title: string;
  price: number;
  count: number;
  imageCover: string;
};

export default function ShippingAddress({
  cartItems,
}: {
  cartItems: CartItem[];
}) {
  const shipping = 50;

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.count,
    0,
  );

  const total = subtotal + shipping;

  return (
    <div className="lg:col-span-1">
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm sticky top-4">
        {/* HEADER */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 px-6 py-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <FaShoppingBag />
            Order Summary
          </h2>

          <p className="text-primary-100 text-sm mt-1">
            {cartItems.length} item
          </p>
        </div>

        <div className="p-5">
          {/* ITEMS */}
          <div className="space-y-3 max-h-56 overflow-y-auto mb-5 pr-1">
            {cartItems.map((item) => (
              <div
                key={item._id}
                className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="w-14 h-14 rounded-lg bg-white p-1 border border-gray-100 shrink-0">
                  <Image
                    src={item.imageCover}
                    alt={item.title}
                    width={300}
                    height={300}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {item.title}
                  </p>

                  <p className="text-xs text-gray-500 mt-0.5">
                    {item.count} × {item.price} EGP
                  </p>
                </div>

                <p className="text-sm font-bold text-gray-900 shrink-0">
                  {item.price * item.count}
                </p>
              </div>
            ))}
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
                <span className="text-2xl font-bold text-primary-600">
                  {total}
                </span>
                <span className="text-sm text-gray-500 ml-1">EGP</span>
              </div>
            </div>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full mt-6 bg-gradient-to-r from-primary-600 to-primary-700 text-white py-4 rounded-xl font-bold hover:from-primary-700 hover:to-primary-800 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary-600/20 active:scale-[0.98]"
          >
            <FaBox />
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
