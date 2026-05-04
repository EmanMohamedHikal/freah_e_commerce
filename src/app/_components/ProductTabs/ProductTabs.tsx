"use client";

import { useState } from "react";
import { Product } from "@/types/product";
import { FaBox } from "react-icons/fa";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { FaTruck, FaCheck, FaUndoAlt, FaShieldAlt } from "react-icons/fa";
type Props = {
  product: Product;
};
type TabButtonProps = {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
};
export default function ProductTabs({ product }: Props) {
  const [activeTab, setActiveTab] = useState("details");

  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          {/* 🔵 TABS */}
          <div className="border-b border-gray-200">
            <div className="flex overflow-x-auto">
              <TabButton
                active={activeTab === "details"}
                onClick={() => setActiveTab("details")}
                icon={<FaBox />}
                label="Product Details"
              />

              <TabButton
                active={activeTab === "reviews"}
                onClick={() => setActiveTab("reviews")}
                icon={<FaStar />}
                label={`Reviews (${product.ratingsQuantity})`}
              />

              <TabButton
                active={activeTab === "shipping"}
                onClick={() => setActiveTab("shipping")}
                icon={<FaTruck />}
                label="Shipping & Returns"
              />
            </div>
          </div>

          {/*  CONTENT */}
          <div className="p-6">
            {/* DETAILS */}
            {activeTab === "details" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">
                    About this Product
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* INFO */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-medium mb-3">Product Information</h4>

                    <ul className="space-y-2 text-sm">
                      <li className="flex justify-between">
                        <span className="text-gray-500">Category</span>
                        <span className="font-medium">
                          {product.category.name}
                        </span>
                      </li>
                      {product.subcategory?.length && (
                        <li className="flex justify-between">
                          <span className="text-gray-500">Subcategory</span>
                          <span className="font-medium">
                            {product.subcategory[0].name}
                          </span>
                        </li>
                      )}
                      <li className="flex justify-between">
                        <span className="text-gray-500">Brand</span>
                        <span className="font-medium">
                          {product.brand.name}
                        </span>
                      </li>

                      <li className="flex justify-between">
                        <span className="text-gray-500">Sold</span>
                        <span className="font-medium">{product.sold}+</span>
                      </li>
                    </ul>
                  </div>

                  {/* FEATURES */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-medium mb-3">Key Features</h4>

                    <ul className="space-y-2 text-sm text-gray-600">
                      <Feature text="Premium Quality Product" />
                      <Feature text="100% Authentic Guarantee" />
                      <Feature text="Fast & Secure Packaging" />
                      <Feature text="Quality Tested" />
                    </ul>
                  </div>
                </div>
              </div>
            )}
            {/* review */}
            {activeTab === "reviews" && (
              <div className="space-y-6">
                {/* 🔝 TOP */}
                <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                  {/* ⭐ AVG */}
                  <div className="text-center">
                    <div className="text-5xl font-bold text-gray-900 mb-2">
                      {product.ratingsAverage}
                    </div>

                    <RatingStars rating={product.ratingsAverage} />
                    <p className="text-sm text-gray-500 mt-2">
                      Based on {product.ratingsQuantity} reviews
                    </p>
                  </div>

                  {/*  BARS */}
                  <div className="flex-1 w-full space-y-5 ">
                    {[
                      { star: 5, percent: 25 },
                      { star: 4, percent: 60 },
                      { star: 3, percent: 25 },
                      { star: 2, percent: 5 },
                      { star: 1, percent: 5 },
                    ].map((item) => (
                      <div key={item.star} className="flex items-center gap-3">
                        <span className="text-sm text-gray-600 w-12">
                          {item.star} star
                        </span>

                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-yellow-400 transition-all duration-300"
                            style={{ width: `${item.percent}%` }}
                          />
                        </div>

                        <span className="text-sm text-gray-500 w-10">
                          {item.percent}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ⬇ EMPTY */}
                <div className="border-t border-gray-200 pt-6 text-center py-8">
                  <div className="text-4xl text-gray-300 mb-3">★</div>

                  <p className="text-gray-500">
                    Customer reviews will be displayed here.
                  </p>

                  <button className="mt-4 text-primary-600 hover:text-primary-700 font-medium">
                    Write a Review
                  </button>
                </div>
              </div>
            )}

            {/* SHIPPING */}
            {activeTab === "shipping" && (
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">


                  {/*  SHIPPING */}
                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-12 w-12 bg-green-600 text-white rounded-full flex items-center justify-center">
                        <FaTruck className="text-lg" />
                      </div>
                      <h4 className="font-semibold text-gray-900">
                        Shipping Information
                      </h4>
                    </div>

                    <ul className="space-y-3 text-sm text-gray-700">
                      {[
                        "Free shipping on orders over $50",
                        "Standard delivery: 3-5 business days",
                        "Express delivery available (1-2 business days)",
                        "Track your order in real-time",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <FaCheck className="text-primary-600 mt-1 text-xs" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/*  RETURNS */}
                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-12 w-12 bg-green-600 text-white rounded-full flex items-center justify-center">
                        <FaUndoAlt className="text-lg" />
                      </div>
                      <h4 className="font-semibold text-gray-900">
                        Returns & Refunds
                      </h4>
                    </div>

                    <ul className="space-y-3 text-sm text-gray-700">
                      {[
                        "30-day hassle-free returns",
                        "Full refund or exchange available",
                        "Free return shipping on defective items",
                        "Easy online return process",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <FaCheck className="text-green-600 mt-1 text-xs" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* PROTECTION */}
                <div className="bg-gray-50 rounded-lg p-6 flex items-center gap-4">
                  <div className="h-14 w-14 bg-gray-200 text-gray-600 rounded-full flex items-center justify-center shrink-0">
                    <FaShieldAlt className="text-xl" />
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Buyer Protection Guarantee
                    </h4>

                    <p className="text-sm text-gray-600">
                      Get a full refund if your order doesn t arrive or isn t as
                      described. We ensure your shopping experience is safe and
                      secure.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/*  Tab Button */
function TabButton({ active, onClick, icon, label }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-6 py-4 font-medium whitespace-nowrap transition-all duration-200 border-b-2 ${
        active
          ? "text-primary-600 border-primary-600 bg-primary-50/50"
          : "text-gray-600 border-transparent hover:text-primary-600 hover:bg-gray-50"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
/*  Feature Item */
function Feature({ text }: { text: string }) {
  return (
    <li className="flex items-center">
      <FaCheck className="text-green-600 mr-2 w-4" />
      {text}
    </li>
  );
}

function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1.5 text-yellow-400">
      {[1, 2, 3, 4, 5].map((star) => {
        if (rating >= star) {
          return <FaStar key={star} />;
        } else if (rating >= star - 0.5) {
          return <FaStarHalfAlt key={star} />;
        } else {
          return <FaRegStar key={star} className="text-gray-300" />;
        }
      })}
    </div>
  );
}
