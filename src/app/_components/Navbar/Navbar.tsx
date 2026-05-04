"use client";

import Link from "next/link";
import Image from "next/image";
import {
  FaSearch,
  FaChevronDown,
  FaHeadset,
  FaHeart,
  FaShoppingCart,
  FaBars,
  FaRegHeart,
} from "react-icons/fa";
import { FiUser } from "react-icons/fi";
import MobileMenu from "./../MobileMenu/MobileMenu";
import { useCart } from "@/app/_context/CartContext";
import { logout } from "@/app/actions/logout action";
import { useState, useRef, useEffect } from "react";
import { useWishlist } from "@/app/_context/WishlistContext";
import { useRouter } from "next/navigation";

type NavItem = {
  label: string;
  href: string;
};

type Category = {
  label: string;
  href: string;
};
type User = {
  name?: string;
  email?: string;
};
type NavbarProps = {
  logo?: string;
  navItems?: NavItem[];
  categories?: Category[];
  isLoggedIn?: boolean;
  user?: User | null;
};

const defaultNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products" },
  { label: "Brands", href: "/brands" },
];

const defaultCategories = [
  { label: "All Categories", href: "/categories" },

  {
    label: "Electronics",
    href: "/products?category=6439d2d167d9aa4ca970649f",
  },

  {
    label: "Men's Fashion",
    href: "/products?category=6439d5b90049ad0b52b90048",
  },

  {
    label: "Women's Fashion",
    href: "/products?category=6439d58a0049ad0b52b9003f",
  },

  {
    label: "Mobiles",
    href: "/products?category=6439d2f467d9aa4ca97064a8",
  },
];
export default function Navbar({
  logo = "/freshcart-logo.49f1b44d.svg",
  navItems = defaultNav,
  categories = defaultCategories,
  isLoggedIn = false,
  user,
}: NavbarProps) {
  const { totalQty, clear } = useCart();
  const [open, setOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { count, loadWishlist, clearWishlist } = useWishlist();
  const { resetCart } = useCart();
  useEffect(() => {
    if (isLoggedIn) {
      loadWishlist();
    }
  }, [isLoggedIn]);
  const router = useRouter();
  return (
    <>
      {open && (
        <div onClick={() => setOpen(false)} className="fixed inset-0 z-30" />
      )}
      <header className="sticky top-0 z-40 bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 lg:h-[72px] gap-4 lg:gap-8">
            {/* LOGO */}
            <Link href="/" className="shrink-0">
              <Image
                src={logo}
                alt="logo"
                width={160}
                height={40}
                className="h-6 lg:h-8 w-auto"
              />
            </Link>

            {/* SEARCH */}
            <form className="hidden lg:flex flex-1 max-w-2xl">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search for products, brands and more..."
                  className="w-full px-5 py-3 pr-12 rounded-full border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full  bg-brand-600 text-white flex items-center justify-center hover:bg-primary-700 transition-colors"
                >
                  <FaSearch className="text-sm" />
                </button>
              </div>
            </form>

            {/* NAV LINKS */}
            <nav className="hidden xl:flex items-center gap-6">
              {navItems.slice(0, 2).map((item, i) => (
                <Link
                  key={i}
                  href={item.href}
                  className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
                >
                  {item.label}
                </Link>
              ))}

              {/* DROPDOWN */}
              <div className="relative group">
                <button className="flex items-center gap-1.5 text-gray-700 hover:text-primary-600 font-medium transition-colors py-2">
                  Categories
                  <FaChevronDown className="text-[10px] transition-transform group-hover:rotate-180" />
                </button>

                <div className="absolute top-full left-0 pt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="bg-white border border-gray-100 rounded-xl shadow-xl py-2 min-w-[200px]">
                    {categories.map((cat, i) => (
                      <Link
                        key={i}
                        href={cat.href}
                        className="block px-4 py-2.5 text-gray-600 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                      >
                        {cat.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {navItems.slice(2).map((item, i) => (
                <Link
                  key={i}
                  href={item.href}
                  className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* RIGHT SIDE */}
            <div className="flex items-center gap-1 lg:gap-2">
              {/* SUPPORT */}
              <Link
                href="/contact"
                className="hidden lg:flex items-center gap-2 pr-3 mr-2 border-r border-gray-200 hover:opacity-80 transition-opacity"
              >
                <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center">
                  <FaHeadset className="text-brand-600" />
                </div>
                <div className="text-xs">
                  <div className="text-gray-400">Support</div>
                  <div className="font-semibold text-gray-700">24/7 Help</div>
                </div>
              </Link>

              {/* WISHLIST */}
              <Link
                href="/wishlist"
                className="relative p-2.5 rounded-full hover:bg-gray-100"
              >
                <FaRegHeart className="text-xl text-gray-500 hover:text-primary-600" />

                {isLoggedIn && count > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {count}
                  </span>
                )}
              </Link>
              {/* CART */}
              <Link
                href="/cart"
                className="relative p-2.5 rounded-full hover:bg-gray-100"
              >
                <FaShoppingCart className="text-xl text-gray-500 hover:text-primary-600" />

                {/* badge count add to cart */}
                {isLoggedIn && totalQty > 0 && (
  <span className="absolute -top-1 -right-1 bg-brand-500 font-semibold text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
    {totalQty}
  </span>
)}
              </Link>
              {/* LOGIN */}
              {!isLoggedIn ? (
                <Link
                  href="/login"
                  className="hidden lg:flex items-center bg-brand-600 gap-2 ml-2 px-5 py-2.5 rounded-full text-white text-sm font-semibold"
                >
                  <FiUser className="text-xs" />
                  Sign In
                </Link>
              ) : (
                <div className="hidden lg:block relative ml-2">
                  {/* ICON */}
                  <button
                    onClick={() => setOpen(!open)}
                    className="relative p-2.5 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <FiUser className="text-xl text-gray-500 hover:text-primary-600 transition-colors" />
                  </button>

                  {/* DROPDOWN */}
                  <div
                    className={`absolute right-0 top-full mt-2 w-64 bg-white border border-gray-100 rounded-2xl shadow-xl transition-all duration-200 origin-top-right z-40
${open ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"}`}
                  >
                    {/* HEADER */}
                    <div className="p-4 border-b border-gray-100">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                          <FiUser className="text-primary-600 text-lg" />
                        </div>

                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-gray-800 truncate">
                            {user?.name || "User"}
                          </p>

                          <p className="text-xs text-gray-400 truncate">
                            {user?.email || "No email"}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* LINKS */}
                    <div className="py-2">
                      <Link
                        onClick={() => setOpen(false)}
                        href="/profile/addresses"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                      >
                        My Profile
                      </Link>

                      <Link
                        onClick={() => setOpen(false)}
                        href="/orders"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                      >
                        My Orders
                      </Link>

                      <Link
                        onClick={() => setOpen(false)}
                        href="/wishlist"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                      >
                        My Wishlist
                      </Link>

                      <Link
                        onClick={() => setOpen(false)}
                        href="/profile/addresses"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                      >
                        Addresses
                      </Link>

                      <Link
                        onClick={() => setOpen(false)}
                        href="/profile/settings"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                      >
                        Settings
                      </Link>
                    </div>

                    {/* LOGOUT */}
                    <div className="border-t border-gray-100 py-2">
                      <button
                        onClick={async () => {
                          setOpen(false);
                          await logout();

                         resetCart(); 
                          await clearWishlist();
                          router.push("/");
                        }}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors w-full text-left"
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>
                </div>
              )}


              {/* MOBILE BUTTON */}
              <button
                onClick={() => setIsOpen(true)}
                className="lg:hidden w-10 h-10 rounded-full bg-brand-600 text-white flex items-center justify-center"
              >
                <FaBars />
              </button>
            </div>
          </div>
        </div>
      </header>
      <MobileMenu
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        logo={logo}
        navItems={navItems}
        isLoggedIn={isLoggedIn} 
        user={user} 
      />
    </>
  );
}
