"use client";

import { useRouter } from "next/navigation";
import { FaTriangleExclamation } from "react-icons/fa6";

export default function EmptyCheckout() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md text-center">
        {/* ICON */}
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center mx-auto mb-6">
          <FaTriangleExclamation className="text-amber-500! text-4xl" />
        </div>

        {/* TITLE */}
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Your cart is empty
        </h2>

        {/* DESCRIPTION */}
        <p className="text-gray-500 mb-6">
          Add some items to your cart before checking out.
        </p>

        {/* BUTTON */}
        <button
          onClick={() => router.push("/products")}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-600 to-brand-700 text-white py-3.5 px-8 rounded-xl font-semibold hover:from-brand-700 hover:to-green-800 transition-all shadow-lg shadow-green-600/20"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}
