import Link from "next/link";
import { FaBoxOpen, FaShoppingBag } from "react-icons/fa";

export default function EmptyOrders() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="max-w-sm text-center">

        {/* ICON */}
        <div className="w-24 h-24 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-6">
          <FaBoxOpen className="text-4xl text-gray-400" />
        </div>

        {/* TITLE */}
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          No orders yet
        </h2>

        {/* DESCRIPTION */}
        <p className="text-gray-500 mb-8 text-sm leading-relaxed">
          When you place orders, they ll appear here
          <br />
          so you can track them.
        </p>

        {/* BUTTON */}
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white py-3.5 px-8 rounded-xl font-semibold transition-all shadow-lg shadow-brand-600/20 w-full sm:w-auto"
        >
          <FaShoppingBag />
          Start Shopping
        </Link>
      </div>
    </div>
  );
}