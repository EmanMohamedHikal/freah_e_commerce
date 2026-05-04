// app/_components/Footer.tsx

import Image from "next/image";
import Link from "next/link";
import {
  FaPhone,
  FaEnvelope,
  FaLocationDot,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaCreditCard,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* TOP */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* LOGO + INFO */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-6">
              <div className="bg-white rounded-lg px-4 py-2 inline-block">
                <Image
                  src="/freshcart-logo.49f1b44d.svg"
                  alt="FreshCart Logo"
                  width={140}
                  height={40}
                  className="h-8 w-auto object-contain"
                  priority
                />
              </div>
            </Link>

            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              FreshCart is your one-stop destination for quality products. From
              fashion to electronics, we bring you the best brands at
              competitive prices.
            </p>

            {/* CONTACT */}
            <div className="space-y-3 mb-6">
              <a className="flex items-center gap-3 text-gray-400 hover:text-emerald-400 transition text-sm">
                <FaPhone className="text-emerald-500" />
                <span>+1 (800) 123-4567</span>
              </a>

              <a className="flex items-center gap-3 text-gray-400 hover:text-emerald-400 transition text-sm">
                <FaEnvelope className="text-emerald-500" />
                <span>support@freshcart.com</span>
              </a>

              <div className="flex items-start gap-3 text-gray-400 text-sm">
                <FaLocationDot className="text-emerald-500 mt-0.5" />
                <span>123 Commerce Street, New York</span>
              </div>
            </div>

            {/* SOCIAL */}
            <div className="flex gap-3">
              {[FaFacebookF, FaTwitter, FaInstagram, FaYoutube].map(
                (Icon, i) => (
                  <a
                    key={i}
                    className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-emerald-600 hover:text-white transition"
                  >
                    <Icon />
                  </a>
                ),
              )}
            </div>
          </div>

          {/* LINKS */}
          <FooterCol
            title="Shop"
            links={["All Products", "Categories", "Brands", "Electronics"]}
          />

          <FooterCol
            title="Account"
            links={["My Account", "Orders", "Wishlist", "Cart"]}
          />

          <FooterCol
            title="Support"
            links={["Contact", "Help Center", "Shipping", "Returns"]}
          />

          <FooterCol
            title="Legal"
            links={["Privacy Policy", "Terms", "Cookies"]}
          />
        </div>
      </div>

      {/* BOTTOM */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Eman Mohamed. All rights reserved.
          </p>

          <div className="flex gap-4 text-gray-500 text-sm">
            {["Visa", "Mastercard", "PayPal"].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <FaCreditCard />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* 🔹 Column */
function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div className="lg:col-span-2">
      <h3 className="font-semibold text-lg mb-5">{title}</h3>

      <ul className="space-y-3">
        {links.map((link, i) => (
          <li key={i}>
            <a className="text-gray-400 hover:text-emerald-400 transition text-sm">
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
