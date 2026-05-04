"use client";

import Link from "next/link";
import Image from "next/image";
import { FaLayerGroup, FaArrowRight } from "react-icons/fa";

const categories = [
  {
    id: "6439d61c0049ad0b52b90051",
    name: "Music",
    image:
      "https://ecommerce.routemisr.com/Route-Academy-categories/1681511964020.jpeg",
  },
  {
    id: "6439d5b90049ad0b52b90048",
    name: "Men's Fashion",
    image:
      "https://ecommerce.routemisr.com/Route-Academy-categories/1681511865180.jpeg",
  },
  {
    id: "6439d58a0049ad0b52b9003f",
    name: "Women's Fashion",
    image:
      "https://ecommerce.routemisr.com/Route-Academy-categories/1681511818071.jpeg",
  },
  {
    id: "6439d41c67d9aa4ca97064d5",
    name: "SuperMarket",
    image:
      "https://ecommerce.routemisr.com/Route-Academy-categories/1681511452254.png",
  },
  {
    id: "6439d40367d9aa4ca97064cc",
    name: "Baby & Toys",
    image:
      "https://ecommerce.routemisr.com/Route-Academy-categories/1681511427130.png",
  },
  {
    id: "6439d3e067d9aa4ca97064c3",
    name: "Home",
    image:
      "https://ecommerce.routemisr.com/Route-Academy-categories/1681511392672.png",
  },
  {
    id: "6439d3c867d9aa4ca97064ba",
    name: "Books",
    image:
      "https://ecommerce.routemisr.com/Route-Academy-categories/1681511368164.png",
  },
  {
    id: "6439d30b67d9aa4ca97064b1",
    name: "Beauty & Health",
    image:
      "https://ecommerce.routemisr.com/Route-Academy-categories/1681511179514.png",
  },
  {
    id: "6439d2f467d9aa4ca97064a8",
    name: "Mobiles",
    image:
      "https://ecommerce.routemisr.com/Route-Academy-categories/1681511156008.png",
  },
  {
    id: "6439d2d167d9aa4ca970649f",
    name: "Electronics",
    image:
      "https://ecommerce.routemisr.com/Route-Academy-categories/1681511121316.png",
  },
];

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* 🔵 HEADER */}
      <div className="bg-gradient-to-br from-[#169c47] via-[#1BB152] to-[#4ade80] text-white">
        {" "}
        <div className="container mx-auto px-4 py-12 sm:py-16">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-white/70 mb-6">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <span className="text-white font-medium">Categories</span>
          </nav>

          {/* Title */}
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center shadow-xl">
              <FaLayerGroup className="text-3xl" />
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl font-bold">All Categories</h1>
              <p className="text-white/80 mt-1">
                Browse our wide range of product categories
              </p>
            </div>
          </div>
        </div>
      </div>

      {/*  GRID */}
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.id}`}
              className="group bg-white rounded-2xl border border-gray-100 p-4 sm:p-6 shadow-sm hover:shadow-xl hover:border-emerald-200 transition-all duration-300 hover:-translate-y-1"
            >
              {/* IMAGE */}
              <div className="aspect-square rounded-xl overflow-hidden bg-gray-50 mb-4">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  width={300}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* TITLE */}
              <h3 className="font-bold text-gray-900 text-center group-hover:text-emerald-600 transition-colors">
                {cat.name}
              </h3>

              {/* HOVER */}
              <div className="flex justify-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs text-emerald-600 flex items-center gap-1">
                  View Subcategories
                  <FaArrowRight className="text-[10px]" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
