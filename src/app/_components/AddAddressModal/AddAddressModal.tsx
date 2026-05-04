"use client";

import { FaTimes } from "react-icons/fa";
import { addAddress } from "@/app/actions/addressActions";
import SubmitButton from "../SubmitButton/SubmitButton";
import { updateAddress } from "@/app/actions/updateAddress";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

type Address = {
  _id: string;
  name: string;
  details: string;
  phone: string;
  city: string;
};

export default function AddAddressModal({
  onClose,
  initialData,
}: {
  onClose: () => void;
  initialData?: Address;
}) {
  const isEdit = !!initialData;
  const router = useRouter();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* OVERLAY */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      ></div>

      {/* CARD */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg p-6 sm:p-8 animate-in zoom-in-95 duration-200">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            {isEdit ? "Edit Address" : "Add Address"}
          </h2>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 flex items-center justify-center transition-colors"
          >
            <FaTimes />
          </button>
        </div>

        {/* FORM */}
        <form
          action={async (formData) => {
            try {
              if (isEdit) {
                await updateAddress(initialData._id, formData);
              } else {
                await addAddress(formData);
              }

              onClose();

              router.refresh();
            } catch (err) {
              toast.error("Something went wrong");
            }
          }}
          className="space-y-5"
        >
          {/* NAME */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Address Name
            </label>

            <input
              name="name"
              defaultValue={initialData?.name || ""}
              placeholder="e.g. Home, Office"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
              required
            />
          </div>

          {/* DETAILS */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Address
            </label>

            <textarea
              name="details"
              rows={3}
              defaultValue={initialData?.details || ""}
              placeholder="Street, building, apartment..."
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all resize-none"
              required
            />
          </div>

          {/* PHONE + CITY */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>

              <input
                name="phone"
                defaultValue={initialData?.phone || ""}
                placeholder="01xxxxxxxxx"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                City
              </label>

              <input
                name="city"
                defaultValue={initialData?.city || ""}
                placeholder="Cairo"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                required
              />
            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex items-center gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-6 rounded-xl bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>

            <SubmitButton text={isEdit ? "Update" : "Add"} />
          </div>
        </form>
      </div>
    </div>
  );
}
