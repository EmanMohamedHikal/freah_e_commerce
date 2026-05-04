"use client";

import Link from "next/link";
import {
  FaHeadset,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPaperPlane,
  FaQuestionCircle,
} from "react-icons/fa";

export default function ContactPage() {
  return (
    <>
    <div className="min-h-screen bg-gray-50/50">

      {/* HEADER */}
      <div className="bg-gradient-to-br from-green-600 via-green-500 to-green-400 text-white">
        <div className="container mx-auto px-4 py-10 sm:py-14">

          {/* BREADCRUMB */}
          <nav className="flex items-center gap-2 text-sm text-white/70 mb-6 flex-wrap">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <span className="text-white font-medium">Contact Us</span>
          </nav>

          {/* TITLE */}
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center shadow-xl">
              <FaHeadset className="text-3xl" />
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl font-bold">
                Contact Us
              </h1>
              <p className="text-white/80 mt-1">
                We d love to hear from you. Get in touch with our team.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT */}
          <div className="space-y-6">

            {/* PHONE */}
            <Card icon={<FaPhone />} title="Phone">
              <p className="text-gray-500 text-sm mb-2">
                Mon-Fri from 8am to 6pm
              </p>
              <a href="tel:+201234567890" className="text-green-600 font-medium">
                +20 123 456 7890
              </a>
            </Card>

            {/* EMAIL */}
            <Card icon={<FaEnvelope />} title="Email">
              <p className="text-gray-500 text-sm mb-2">
                We ll respond within 24 hours
              </p>
              <a href="mailto:support@freshcart.com" className="text-green-600 font-medium">
                support@freshcart.com
              </a>
            </Card>

            {/* LOCATION */}
            <Card icon={<FaMapMarkerAlt />} title="Office">
              <p className="text-gray-500 text-sm">
                Cairo, Egypt <br />
                Nasr City <br />
                FreshCart HQ
              </p>
            </Card>

            {/* HOURS */}
            <Card icon={<FaClock />} title="Business Hours">
              <p className="text-gray-500 text-sm">
                Mon - Fri: 8am - 6pm <br />
                Sat: 9am - 4pm <br />
                Sunday: Closed
              </p>
            </Card>

            {/* SOCIAL */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-semibold mb-4">Follow Us</h3>

              <div className="flex gap-3">
                <Social icon={<FaFacebookF />} />
                <Social icon={<FaTwitter />} />
                <Social icon={<FaInstagram />} />
                <Social icon={<FaLinkedinIn />} />
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-2">

            {/* FORM */}
            <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <FaHeadset className="text-green-600" />
                </div>

                <div>
                  <h2 className="text-xl font-bold">
                    Send us a Message
                  </h2>
                  <p className="text-gray-500 text-sm">
                    Fill out the form and we ll get back to you
                  </p>
                </div>
              </div>

              <form className="space-y-5">

                <div className="grid md:grid-cols-2 gap-5">
                  <Input label="Full Name" placeholder="John Doe" />
                  <Input label="Email Address" placeholder="john@example.com" type="email" />
                </div>

                <select className="w-full p-3 border rounded-xl">
                  <option>Select a subject</option>
                  <option>General Inquiry</option>
                  <option>Order Support</option>
                  <option>Shipping</option>
                </select>

                <textarea
                  rows={5}
                  placeholder="How can we help you?"
                  className="w-full p-3 border rounded-xl"
                />

                <button className="flex items-center gap-2 bg-green-600 text-white px-8 py-3 rounded-xl hover:bg-green-700 transition">
                  <FaPaperPlane />
                  Send Message
                </button>
              </form>
            </div>

            {/* HELP */}
            <div className="mt-6 bg-green-50 p-6 rounded-2xl">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                  <FaQuestionCircle className="text-green-600" />
                </div>

                <div>
                  <h3 className="font-semibold mb-1">
                    Looking for quick answers?
                  </h3>

                  <p className="text-gray-600 text-sm mb-3">
                    Check our Help Center for FAQs
                  </p>

                  <Link href="/help" className="text-green-600 font-medium">
                    Visit Help Center →
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  </>
  );

}

/*  COMPONENTS */

function Card({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex gap-4">
        <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
          {icon}
        </div>
        <div>
          <h3 className="font-semibold mb-1">{title}</h3>
          {children}
        </div>
      </div>
    </div>
  );
}

function Social({ icon }: { icon: React.ReactNode }) {
  return (
    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-green-600 hover:text-white cursor-pointer transition">
      {icon}
    </div>
  );
}

function Input({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>
      <label className="block mb-2 text-sm font-medium">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full p-3 border rounded-xl"
      />
    </div>
  );
}