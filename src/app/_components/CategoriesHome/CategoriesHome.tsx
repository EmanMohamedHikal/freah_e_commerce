"use client";

import Link from "next/link";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";

const categories = [
  {
    name: "Music",
    image:
      "https://ecommerce.routemisr.com/Route-Academy-categories/1681511964020.jpeg",
    href: "/categories/6439d61c0049ad0b52b90051",
  },
  {
    name: "Men's Fashion",
    image:
      "https://ecommerce.routemisr.com/Route-Academy-categories/1681511865180.jpeg",
    href: "/categories/6439d5b90049ad0b52b90048",
  },
  {
    name: "Women's Fashion",
    image:
      "https://ecommerce.routemisr.com/Route-Academy-categories/1681511818071.jpeg",
    href: "/categories/6439d58a0049ad0b52b9003f",
  },
  {
    name: "SuperMarket",
    image:
      "https://ecommerce.routemisr.com/Route-Academy-categories/1681511452254.png",
    href: "/categories/6439d41c67d9aa4ca97064d5",
  },
  {
    name: "Baby & Toys",
    image:
      "https://ecommerce.routemisr.com/Route-Academy-categories/1681511427130.png",
    href: "/categories/6439d40367d9aa4ca97064cc",
  },
  {
    name: "Home",
    image:
      "https://ecommerce.routemisr.com/Route-Academy-categories/1681511392672.png",
    href: "/categories/6439d3e067d9aa4ca97064c3",
  },
  {
    name: "Books",
    image:
      "https://ecommerce.routemisr.com/Route-Academy-categories/1681511368164.png",
    href: "/categories/6439d3c867d9aa4ca97064ba",
  },
  {
    name: "Beauty & Health",
    image:
      "https://ecommerce.routemisr.com/Route-Academy-categories/1681511179514.png",
    href: "/categories/6439d30b67d9aa4ca97064a8",
  },
  {
    name: "Mobiles",
    image:
      "https://ecommerce.routemisr.com/Route-Academy-categories/1681511156008.png",
    href: "/categories/6439d2f467d9aa4ca97064a8",
  },
  {
    name: "Electronics",
    image:
      "https://ecommerce.routemisr.com/Route-Academy-categories/1681511121316.png",
    href: "/categories/6439d2d167d9aa4ca970649f",
  },
];

export default function CategoriesHome() {
  return (
    <section id="categories" className="py-10">
      <div className="container mx-auto px-4">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-8">
          <div className="flex items-center gap-3 my-8">
            <div className="h-8 w-1.5 bg-gradient-to-b from-emerald-500 to-emerald-700 rounded-full"></div>

            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
              Shop By
              <span className="text-emerald-600">Category</span>
            </h2>
          </div>

          <Link
            href="/categories"
            className="text-emerald-600 self-end sm:self-auto hover:text-emerald-700 font-medium flex items-center"
          >
            View All Categories
            <FaArrowRight className="ml-2 text-sm" />
          </Link>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, i) => (
            <Link
              key={i}
              href={cat.href}
              className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-md transition group"
            >
              {/* IMAGE */}
              <div className="h-20 w-20 overflow-hidden bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-emerald-200 transition">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  width={80}
                  height={80}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* TITLE */}
              <h3 className="font-medium text-sm">{cat.name}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
