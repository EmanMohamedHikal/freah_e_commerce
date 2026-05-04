"use client";

import Link from "next/link";
import Image from "next/image";
import { FaSearch, FaHeart, FaShoppingCart, FaHeadset } from "react-icons/fa";
import { Dispatch, SetStateAction } from "react";
import { logout } from "@/app/actions/logout action";
import { FiUser } from "react-icons/fi";

type NavItem = {
  label: string;
  href: string;
};

type User = {
  name?: string;
  email?: string;
};

type Props = {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  logo: string;
  navItems: NavItem[];
  isLoggedIn?: boolean;
  user?: User | null;
};
export default function MobileMenu({
  isOpen,
  setIsOpen,
  logo,
  navItems,
  isLoggedIn,
  user,
}: Props) {
  return (
    <>
      {/* Overlay */}
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl z-50 transition-transform duration-300 overflow-y-auto lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between p-4 border-b bg-gray-50/50">
          <Image
            src={logo}
            alt="logo"
            width={160}
            height={40}
            className="h-8 w-auto"
          />

          <button
            onClick={() => setIsOpen(false)}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        {/* SEARCH */}
        <form className="p-4 border-b">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full px-4 py-3 pr-12 rounded-xl border bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            />

            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-brand-600 text-white rounded-lg flex items-center justify-center"
            >
              <FaSearch />
            </button>
          </div>
        </form>

        {/* NAV */}
        <nav className="p-4 space-y-1">
          {navItems.map((item, i) => (
            <Link
              key={i}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="flex items-center px-4 py-3 rounded-xl font-medium text-gray-700 hover:text-brand-600 hover:bg-brand-50 transition-colors"
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/categories"
            onClick={() => setIsOpen(false)}
            className="flex items-center px-4 py-3 rounded-xl font-medium text-gray-700 hover:text-brand-600 hover:bg-brand-50"
          >
            Categories
          </Link>
        </nav>

        <div className="mx-4 border-t" />

        {/* WISHLIST & CART */}
        <div className="p-4 space-y-2">
          <Link
            onClick={() => setIsOpen(false)} 

            href="/wishlist"
            className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-brand-50"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center">
                <FaHeart className="text-red-500" />
              </div>
              Wishlist
            </div>
          </Link>

          <Link
            onClick={() => setIsOpen(false)} 

            href="/cart"
            className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-brand-50"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-brand-50 flex items-center justify-center">
                <FaShoppingCart className="text-brand-600" />
              </div>
              Cart
            </div>
          </Link>
        </div>

        <div className="mx-4 border-t" />

        {/* AUTH */}
        {!isLoggedIn ? (
          <div className="p-4 grid grid-cols-2 gap-3">
            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center px-4 py-3 rounded-xl bg-brand-600 text-white font-semibold"
            >
              Sign In
            </Link>

            <Link
              href="/register"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center px-4 py-3 rounded-xl border-2 border-brand-600 text-brand-600 font-semibold"
            >
              Sign Up
            </Link>
          </div>
        ) : (
          <div className="p-4 space-y-1">
            {/* USER */}
            <Link
              href="/profile"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-primary-50 transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
                <FiUser className="text-gray-500" />
              </div>

              <span className="font-medium text-gray-700">
                {user?.name || "User"}
              </span>
            </Link>

            {/* LOGOUT */}
            <button
              onClick={async () => {
                setIsOpen(false);
                await logout();
              }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 transition-colors w-full text-left"
            >
              <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center">
                <FaHeadset className="text-red-500" />
              </div>

              <span className="font-medium text-red-600">Sign Out</span>
            </button>
          </div>
        )}
        {/* SUPPORT */}
        <Link
          onClick={() => setIsOpen(false)} 

          href="/contact"
          className="mx-4 mt-2 p-4 rounded-xl bg-gray-50 border flex items-center gap-3 hover:bg-brand-50"
        >
          <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center">
            <FaHeadset className="text-brand-600" />
          </div>

          <div>
            <div className="text-sm font-semibold">Need Help?</div>
            <div className="text-sm text-brand-600">Contact Support</div>
          </div>
        </Link>
      </div>
    </>
  );
}
