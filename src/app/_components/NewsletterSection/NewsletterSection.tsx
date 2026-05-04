
import { ReactNode } from "react";
import {
  FaEnvelope,
  FaLeaf,
  FaTruck,
  FaTag,
  FaApple,
  FaGooglePlay,
  FaArrowRight,
} from "react-icons/fa";

type FeatureProps = {
  icon: ReactNode;
  text: string;
};

type StoreButtonProps = {
  icon: ReactNode;
  title: string;
  name: string;
};

export default function NewsletterSection() {
  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      {" "}
      <div className="container mx-auto px-4">
        <div className="relative">
          <div className="bg-gradient-to-br from-emerald-50 via-white to-teal-50 rounded-[2.5rem] border border-emerald-100/50 shadow-2xl shadow-emerald-500/10 overflow-hidden">
            {/* BG Effects */}
            <div className="absolute -top-32 -right-32 w-80 h-80 bg-gradient-to-br from-emerald-200/40 to-transparent rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-gradient-to-tr from-teal-200/30 to-transparent rounded-full blur-3xl" />
            <div className="relative grid lg:grid-cols-5 gap-8 p-8 lg:p-14">
              {/* LEFT */}
              <div className="lg:col-span-3 space-y-6">
                {/* Header */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
                    <FaEnvelope className="text-white text-xl" />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-emerald-600 uppercase tracking-wide">
                      Newsletter
                    </h3>
                    <p className="text-xs text-gray-500">50,000+ subscribers</p>
                  </div>
                </div>

                {/* Title */}
                <div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-snug">
                    Get the Freshest Updates{" "}
                    <span className="text-emerald-600">Delivered Free</span>
                  </h2>

                  <p className="text-gray-500 mt-3 text-lg">
                    Weekly offers & exclusive perks.
                  </p>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-3">
                  <Feature icon={<FaLeaf />} text="Fresh Picks Weekly" />
                  <Feature icon={<FaTruck />} text="Free Delivery Codes" />
                  <Feature icon={<FaTag />} text="Members Deals" />
                </div>

                {/* Form */}
                <form className="pt-2">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      placeholder="you@example.com"
                      required
                      className="flex-1 pl-5 pr-5 py-4 bg-white border-2 border-gray-200 rounded-2xl text-gray-800 placeholder-gray-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition"
                    />

                    <button
                      type="submit"
                      className="group flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-semibold bg-gradient-to-r from-emerald-600 to-emerald-500 text-white hover:from-emerald-500 hover:to-teal-500 transition shadow-lg"
                    >
                      Subscribe
                      <FaArrowRight className="group-hover:translate-x-1 transition" />
                    </button>
                  </div>

                  <p className="text-xs text-gray-400 mt-3">
                    ✨ No spam, ever.
                  </p>
                </form>
              </div>

              {/* RIGHT */}
              <div className="lg:col-span-2 lg:border-l lg:border-emerald-100 lg:pl-8">
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 text-white relative overflow-hidden">
                  <h3 className="text-2xl font-bold">Shop Faster on Our App</h3>

                  <p className="text-gray-400 mt-2 text-sm">
                    Get app-exclusive deals.
                  </p>

                  <div className="mt-4 space-y-3">
                    <StoreButton
                      icon={<FaApple />}
                      title="Download on"
                      name="App Store"
                    />

                    <StoreButton
                      icon={<FaGooglePlay />}
                      title="Get it on"
                      name="Google Play"
                    />
                  </div>

                  <div className="mt-4 text-sm text-gray-400">
                    ⭐⭐⭐⭐⭐ 4.9 • 100K+ downloads
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Feature */
function Feature({ icon, text }: FeatureProps) {
  return (
    <div className="flex items-center gap-2.5 bg-white/80 border border-emerald-100 px-4 py-2.5 rounded-full shadow-sm">
      <div className="w-7 h-7 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 text-xs">
        {icon}
      </div>
      <span className="text-sm font-medium text-gray-700">{text}</span>
    </div>
  );
}

/*  Store Button */
function StoreButton({ icon, title, name }: StoreButtonProps) {
  return (
    <div className="flex items-center gap-3 bg-white/10 hover:bg-white/15 backdrop-blur-sm border border-white/10 px-4 py-3 rounded-xl transition-all hover:scale-[1.02]">
      <div className="text-xl">{icon}</div>
      <div>
        <div className="text-[10px] text-gray-400 uppercase tracking-wide">
          {title}
        </div>
        <div className="text-sm font-semibold -mt-0.5">{name}</div>
      </div>
    </div>
  );
}
