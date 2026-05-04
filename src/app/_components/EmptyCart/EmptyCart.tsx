import Link from "next/link";
import { FaBoxOpen, FaArrowRight } from "react-icons/fa";

export default function EmptyCart() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center px-4">
      <div className="max-w-md text-center">

        {/* ICON */}
        <div className="relative mb-8">
          <div className="w-32 h-32 rounded-full bg-gray-100 flex items-center justify-center mx-auto">
            <FaBoxOpen className="text-5xl text-gray-300" />
          </div>
        </div>

        {/* TITLE */}
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Your cart is empty
        </h2>

        {/* DESC */}
        <p className="text-gray-500 mb-8 leading-relaxed">
          Looks like you haven’t added anything to your cart yet.
          <br />
          Start exploring our products!
        </p>

        {/* BUTTON */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-green-600 text-white py-3.5 px-8 rounded-xl font-semibold hover:bg-green-700 transition-all shadow-lg active:scale-[0.98]"
        >
          Start Shopping
          <FaArrowRight className="text-sm" />
        </Link>

      </div>
    </div>
  );
}