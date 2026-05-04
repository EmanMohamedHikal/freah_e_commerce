"use client";

import { useEffect, useState } from "react";
import {
  FaHome,
  FaBookmark,
  FaMapMarkerAlt,
  FaPhone,
  FaCity,
  FaPlus,
  FaMoneyBill,
  FaCreditCard,
  FaCheck,
  FaShieldAlt,
} from "react-icons/fa";
import { FaCcVisa, FaCcMastercard } from "react-icons/fa";
import { LiaCcAmex } from "react-icons/lia";

type Address = {
  _id: string;
  name: string;
  details: string;
  phone: string;
  city: string;
};

export default function CheckoutClient({
  addresses,
  onAddressValidChange,
  onPaymentChange,
  onAddressChange,
}: {
  addresses: Address[];
  onAddressValidChange: (val: boolean) => void;

  onPaymentChange: (val: "cash" | "card") => void;
  onAddressChange: (val: {
    city: string;
    details: string;
    phone: string;
  }) => void;
}) {
  const [selectedAddress, setSelectedAddress] = useState<string | null>(null);
  const [payment, setPayment] = useState<"cash" | "card">("cash");

  const [formData, setFormData] = useState({
    city: "",
    details: "",
    phone: "",
  });
  useEffect(() => {
    onAddressChange(formData);
  }, [formData]);
  const [errors, setErrors] = useState({
    city: "",
    details: "",
    phone: "",
  });
  useEffect(() => {
    onPaymentChange(payment);
  }, [payment]);
  const [touched, setTouched] = useState({
    city: false,
    details: false,
    phone: false,
  });
  const [isEdited, setIsEdited] = useState(false);
  const [isManual, setIsManual] = useState(false);

  const validateForm = () => {
    const newErrors = {
      city: "",
      details: "",
      phone: "",
    };

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    } else if (formData.city.trim().length < 2) {
      newErrors.city = "City name must be at least 2 characters";
    }

    if (!formData.details.trim()) {
      newErrors.details = "Address is required";
    } else if (formData.details.trim().length < 10) {
      newErrors.details = "Address details must be at least 10 characters";
    }

    const phoneRegex = /^01[0125][0-9]{8}$/;

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Please enter a valid Egyptian phone number";
    }

    setErrors(newErrors);

    return !newErrors.city && !newErrors.details && !newErrors.phone;
  };

  const isFormValid =
    !errors.city &&
    !errors.details &&
    !errors.phone &&
    formData.city &&
    formData.details &&
    formData.phone;
const isAddressValid =

(!!selectedAddress && !isEdited) ||


(!selectedAddress && isFormValid) ||


(!!selectedAddress && isEdited && isFormValid);
  useEffect(() => {
    onAddressValidChange(!!isAddressValid);
  }, [isAddressValid, onAddressValidChange]);

  return (
    <div className="lg:col-span-2 space-y-6">
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="bg-gradient-to-r from-brand-600 to-brand-700 px-6 py-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <FaHome />
            Shipping Address
          </h2>
          <p className="text-green-100 text-sm mt-1">
            Where should we deliver your order?
          </p>
        </div>

        <div className="p-6 space-y-5">
          <div className="pb-5 border-b border-gray-100">
            <div className="flex items-center gap-2 mb-3">
              <FaBookmark className="text-brand-500 text-sm" />
              <span className="font-semibold text-gray-800">
                Saved Addresses
              </span>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-medium text-gray-600">
                Select a saved address or enter a new one below
              </p>

              {addresses?.map((addr) => (
                <button
                  key={addr._id}
                  onClick={() => {
                    setSelectedAddress(addr._id);
                    setIsEdited(false); 

                    setIsManual(false);
                    setFormData({
                      city: addr.city,
                      details: addr.details,
                      phone: addr.phone,
                    });
                  }}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                    selectedAddress === addr._id
                      ? "border-brand-500 bg-green-50"
                      : "border-gray-200 hover:border-green-200 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-gray-100 text-gray-500">
                      <FaMapMarkerAlt />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900">{addr.name}</p>
                      <p className="text-sm text-gray-600 mt-0.5 line-clamp-1">
                        {addr.details}
                      </p>

                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <FaPhone className="text-[10px]" />
                          {addr.phone}
                        </span>
                        <span className="flex items-center gap-1">
                          <FaCity className="text-[10px]" />
                          {addr.city}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}

              <button
                type="button"
                onClick={() => {
                  setSelectedAddress(null);
                  setIsManual(true);
                  setIsEdited(true); 

                  setFormData({ city: "", details: "", phone: "" });
                }}
                className="w-full p-4 rounded-xl border-2 border-dashed border-brand-500 bg-green-50 text-left transition-all duration-200"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-brand-500 text-white">
                    <FaPlus />
                  </div>

                  <div>
                    <p className="font-semibold text-brand-700">
                      Use a different address
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Enter a new shipping address manually
                    </p>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* CITY */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              City <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              {/* ICON */}
              <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                <FaCity className="text-gray-500 text-sm" />
              </div>

              {/* INPUT */}
              <input
                value={formData.city}
                onBlur={() => {
                  setTouched({ ...touched, city: true });
                  validateForm();
                }}
                onChange={(e) => {
                  setIsManual(true);
                  setIsEdited(true); 

                  setFormData({ ...formData, city: e.target.value });
                }}
                className={`w-full px-4 py-3.5 pl-16 border-2 rounded-xl focus:outline-none transition-all ${
                  touched.city && errors.city
                    ? "border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                    : "border-gray-200 focus:border-brand-500"
                }`}
                placeholder="e.g. Cairo, Alexandria, Giza"
                type="text"
                name="city"
              />
            </div>

            {/* ERROR */}
            {touched.city && errors.city && (
              <p className="text-sm text-red-600 mt-2 flex items-center gap-1">
                <span className="inline-block w-1 h-1 rounded-full bg-red-500"></span>
                {errors.city}
              </p>
            )}
          </div>
          {/* DETAILS */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Street Address <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              {/* ICON */}
              <div className="absolute left-4 top-4 w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                <FaMapMarkerAlt className="text-gray-500 text-sm" />
              </div>

              {/* TEXTAREA */}
              <textarea
                rows={3}
                value={formData.details}
                onBlur={() => {
                  setTouched({ ...touched, details: true });
                  validateForm();
                }}
                onChange={(e) => {
                  setIsManual(true);
                  setIsEdited(true); 

                  setFormData({ ...formData, details: e.target.value });
                }}
                className={`w-full px-4 py-3.5 pl-14 border-2 rounded-xl focus:outline-none transition-all resize-none ${
                  touched.details && errors.details
                    ? "border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                    : "border-gray-200 focus:border-brand-500"
                }`}
                placeholder="Street name, building number, floor, apartment..."
                name="details"
              />
            </div>

            {/* ERROR */}
            {touched.details && errors.details && (
              <p className="text-sm text-red-600 mt-2 flex items-center gap-1">
                <span className="inline-block w-1 h-1 rounded-full bg-red-500"></span>
                {errors.details}
              </p>
            )}
          </div>
          {/* PHONE */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Phone Number <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              {/* ICON */}
              <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                <FaPhone className="text-gray-500 text-sm" />
              </div>

              {/* INPUT */}
              <input
                value={formData.phone}
                onBlur={() => {
                  setTouched({ ...touched, phone: true });
                  validateForm();
                }}
                onChange={(e) => {
                  setIsManual(true);
                  setIsEdited(true);
                  setFormData({ ...formData, phone: e.target.value });
                }}
                className={`w-full px-4 py-3.5 pl-14 pr-40 border-2 rounded-xl focus:outline-none transition-all ${
                  touched.phone && errors.phone
                    ? "border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                    : "border-gray-200 focus:border-brand-500"
                }`}
                placeholder="01xxxxxxxxx"
                type="tel"
                name="phone"
              />

              {/* RIGHT TEXT */}
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                Egyptian numbers only
              </span>
            </div>

            {/* ERROR */}
            {touched.phone && errors.phone && (
              <p className="text-sm text-red-600 mt-2 flex items-center gap-1">
                <span className="inline-block w-1 h-1 rounded-full bg-red-500"></span>
                {errors.phone}
              </p>
            )}
          </div>
        </div>
      </div>
      {/* ================= PAYMENT ================= */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="bg-gradient-to-r from-brand-600 to-brand-700 px-6 py-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <FaMoneyBill />
            Payment Method
          </h2>
          <p className="text-green-100 text-sm mt-1">
            Choose how you d like to pay
          </p>
        </div>

        <div className="p-6 space-y-4">
          {/* CASH */}
          <button
            onClick={() => setPayment("cash")}
            className={`w-full p-5 rounded-xl border-2 flex items-center gap-4 transition-all ${
              payment === "cash"
                ? "border-brand-500 bg-green-50"
                : "border-gray-200 hover:border-green-200 hover:bg-gray-50"
            }`}
          >
            <div
              className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                payment === "cash"
                  ? "bg-brand-500 text-white"
                  : "bg-gray-100 text-gray-400"
              }`}
            >
              <FaMoneyBill className="text-xl" />
            </div>

            <div className="flex-1 text-left">
              <h3 className="font-bold text-brand-700">Cash on Delivery</h3>
              <p className="text-sm text-gray-500">
                Pay when your order arrives
              </p>
            </div>

            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center ${
                payment === "cash"
                  ? "bg-brand-600 text-white"
                  : "border-2 border-gray-200"
              }`}
            >
              {payment === "cash" && <FaCheck className="text-xs" />}
            </div>
          </button>

          {/* CARD */}
          <button
            onClick={() => setPayment("card")}
            className={`w-full p-5 rounded-xl border-2 flex items-center gap-4 transition-all ${
              payment === "card"
                ? "border-brand-500 bg-green-50"
                : "border-gray-200 hover:border-green-200 hover:bg-gray-50"
            }`}
          >
            <div
              className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                payment === "card"
                  ? "bg-brand-500 text-white"
                  : "bg-gray-100 text-gray-400"
              }`}
            >
              <FaCreditCard />
            </div>

            <div className="flex-1 text-left">
              <h3 className="font-bold text-gray-900">Pay Online</h3>
              <p className="text-sm text-gray-500">
                Credit/Debit Card via Stripe
              </p>

              <div className="flex items-center gap-2 mt-2 text-l">
                <FaCcVisa className="text-blue-600" />
                <FaCcMastercard className="text-red-500" />
                <LiaCcAmex className="text-blue-600" />
              </div>
            </div>

            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center ${
                payment === "card"
                  ? "bg-brand-600 text-white"
                  : "border-2 border-gray-200"
              }`}
            >
              {payment === "card" && <FaCheck className="text-xs" />}
            </div>
          </button>

          {/* SECURITY */}
          <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
              <FaShieldAlt className="text-brand-600" />
            </div>

            <div>
              <p className="text-sm font-medium text-green-800">
                Secure & Encrypted
              </p>
              <p className="text-xs text-green-600">256-bit SSL protection</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
