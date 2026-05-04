"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaUser, FaChevronRight } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

export default function ProfileSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full lg:w-72 shrink-0">
      <nav className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        
        <div className="p-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-900">My Account</h2>
        </div>

        <ul className="p-2">

          {/* ADDRESSES */}
          <li>
            <Link
              href="/profile/addresses"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                pathname === "/profile/addresses"
                  ? "bg-green-50 text-brand-700"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                  pathname === "/profile/addresses"
                    ? "bg-brand-500 text-white"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                <FaLocationDot />
              </div>

              <span className="flex-1 font-medium">
                My Addresses
              </span>

              <FaChevronRight
                className={`text-xs ${
                  pathname === "/profile/addresses"
                    ? "text-brand-500"
                    : ""
                }`}
              />
            </Link>
          </li>

          {/* SETTINGS */}
          <li>
            <Link
              href="/profile/settings"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                pathname === "/profile/settings"
                  ? "bg-green-50 text-brand-700"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                  pathname === "/profile/settings"
                    ? "bg-brand-500 text-white"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                <FaUser />
              </div>

              <span className="flex-1 font-medium">
                Settings
              </span>

              <FaChevronRight
                className={`text-xs ${
                  pathname === "/profile/settings"
                    ? "text-brand-500"
                    : ""
                }`}
              />
            </Link>
          </li>

        </ul>
      </nav>
    </aside>
  );
}