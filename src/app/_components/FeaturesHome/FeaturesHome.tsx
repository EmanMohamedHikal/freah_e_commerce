"use client";

import { FaTruck, FaShieldAlt, FaUndo, FaHeadset } from "react-icons/fa";

const features = [
  {
    icon: FaTruck,
    title: "Free Shipping",
    desc: "On orders over 500 EGP",
    color: "blue",
  },
  {
    icon: FaShieldAlt,
    title: "Secure Payment",
    desc: "100% secure transactions",
    color: "emerald",
  },
  {
    icon: FaUndo,
    title: "Easy Returns",
    desc: "14-day return policy",
    color: "orange",
  },
  {
    icon: FaHeadset,
    title: "24/7 Support",
    desc: "Dedicated support team",
    color: "purple",
  },
];

const colorClasses = {
  blue: "bg-blue-50 text-blue-500",
  emerald: "bg-emerald-50 text-emerald-500",
  orange: "bg-orange-50 text-orange-500",
  purple: "bg-purple-50 text-purple-500",
};
export default function FeaturesHome() {
  return (
    <section className="py-8 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((item, i) => {
            const Icon = item.icon;

            return (
              <div
                key={i}
                className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              >
                {/* ICON */}
                <div
                  className={`${
                    colorClasses[item.color as keyof typeof colorClasses]
                  } w-12 h-12 rounded-full flex items-center justify-center shrink-0`}
                >
                  <Icon className="text-xl" />
                </div>

                {/* TEXT */}
                <div>
                  <h3 className="font-semibold text-gray-800 text-sm">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
