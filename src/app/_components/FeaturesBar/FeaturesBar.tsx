// app/_components/FeaturesBar.tsx

import { ReactNode } from "react";
import {
  FaTruck,
  FaArrowRotateLeft,
  FaShieldHalved,
  FaHeadset,
} from "react-icons/fa6";

type FeatureItemProps = {
  icon: ReactNode;
  title: string;
  desc: string;
};

export default function FeaturesBar() {
  return (
    <div className="bg-emerald-50 border-y border-emerald-100">
      <div className="container mx-auto px-4 py-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          <FeatureItem
            icon={<FaTruck />}
            title="Free Shipping"
            desc="On orders over 500 EGP"
          />

          <FeatureItem
            icon={<FaArrowRotateLeft />}
            title="Easy Returns"
            desc="14-day return policy"
          />

          <FeatureItem
            icon={<FaShieldHalved />}
            title="Secure Payment"
            desc="100% secure checkout"
          />

          <FeatureItem
            icon={<FaHeadset />}
            title="24/7 Support"
            desc="Contact us anytime"
          />

        </div>
      </div>
    </div>
  );
}

function FeatureItem({ icon, title, desc }: FeatureItemProps) {
  return (
    <div className="flex items-center gap-3">

      {/* ICON */}
      <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
        <span className="text-emerald-600 text-lg">
          {icon}
        </span>
      </div>

      {/* TEXT */}
      <div>
        <h4 className="font-semibold text-gray-900 text-sm">
          {title}
        </h4>
        <p className="text-gray-500 text-xs">
          {desc}
        </p>
      </div>

    </div>
  );
}