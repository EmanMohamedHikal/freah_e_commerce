"use client";

import { logout } from "@/app/actions/logout action";
import Link from "next/link";
import { FaTruck, FaGift, FaSignOutAlt,   } from "react-icons/fa";
import { FiUser, FiUserPlus } from "react-icons/fi";
import { FaPhone } from "react-icons/fa6";

type User = {
  name?: string;
  email?: string;
};

export default function TopBar({ user }: { user: User | null }) {
  return (
    <div className="hidden lg:block text-sm border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-10">
          {/* LEFT */}
          <div className="flex items-center gap-6 text-gray-500">
            <span className="flex items-center gap-2">
              <FaTruck className="text-primary-600 text-xs" />
              Free Shipping on Orders 500 EGP
            </span>

            <span className="flex items-center gap-2">
              <FaGift className="text-primary-600 text-xs" />
              New Arrivals Daily
            </span>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-6">
            {/* CONTACT */}
            <div className="flex items-center gap-4 text-gray-500">
              <a
                href="tel:+1(800) 123-4567"
                className="flex items-center gap-1.5 hover:text-primary-600"
              >

                <FaPhone className="text-xs" />
                +1 (800) 123-4567
              </a>

              <a
                href="mailto:support@freshcart.com"
                className="hover:text-primary-600"
              >
                support@freshcart.com
              </a>
            </div>

            <span className="w-px h-4 bg-gray-200"></span>

            {/* USER */}
            {user ? (
              <div className="flex items-center gap-4">
                <Link
                  href="/profile"
                  className="flex items-center gap-1.5 text-gray-600 hover:text-primary-600"
                >
                  <FiUser className="text-xs" />
                  {user.name}
                </Link>

                <form action={logout}>
                  <button
                    type="submit"
                    className="flex items-center gap-1.5 text-gray-600 hover:text-red-500"
                  >
                    <FaSignOutAlt className="text-xs" />
                    Sign Out
                  </button>
                </form>
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="flex items-center gap-1.5 text-gray-600 hover:text-primary-600 transition-colors"
                >
                  <FiUser className="text-xs" />
                  Sign In
                </Link>

                <Link
                  href="/register"
                  className="flex items-center gap-1.5 text-gray-600 hover:text-primary-600 transition-colors"
                >
                  <FiUserPlus className="text-xs" />
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
