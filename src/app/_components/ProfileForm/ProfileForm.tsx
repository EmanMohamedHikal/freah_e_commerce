"use client";

import { updateProfile } from "@/app/actions/settings";
import { useFormStatus } from "react-dom";
import { useActionState } from "react";
import { FaUser } from "react-icons/fa";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 text-white font-semibold hover:bg-brand-700 transition-colors shadow-lg shadow-primary-600/25 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {pending && (
        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
      )}

      {pending ? "Saving..." : "Save Changes"}
    </button>
  );
}

type User = {
  _id: string;
  name: string;
  email: string;
  phone: string;
};

export default function ProfileForm({ user }: { user: User }) {
  const [state, formAction] = useActionState(updateProfile, null);

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 sm:p-8 border-b border-gray-100">
        {/* HEADER */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center">
            <FaUser className="text-2xl text-brand-600" />
          </div>

          <div>
            <h3 className="font-bold text-gray-900">Profile Information</h3>
            <p className="text-sm text-gray-500">
              Update your personal details
            </p>
          </div>
        </div>
        {state?.success && (
          <div className="mb-6 p-4 rounded-xl text-sm font-medium bg-green-50 text-green-700 border border-green-200">
            {state.success}
          </div>
        )}

        {state?.error && (
          <div className="mb-6 p-4 rounded-xl text-sm font-medium bg-red-50 text-red-700 border border-red-200">
            {state.error}
          </div>
        )}
        {/* FORM */}
        <form action={formAction} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>
            <input
              name="name"
              defaultValue={user?.name}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              name="email"
              defaultValue={user?.email}
              className="w-full px-4 py-3 rounded-xl border border-gray-200"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <input
              name="phone"
              defaultValue={user?.phone}
              className="w-full px-4 py-3 rounded-xl border border-gray-200"
              required
            />
          </div>

          
          {/* BUTTON */}
          <div className="pt-4">
            <SubmitButton />
          </div>
        </form>
      </div>

      {/* BOTTOM */}
      <div className="p-6 sm:p-8 bg-gray-50">
        <h3 className="font-bold text-gray-900 mb-4">Account Information</h3>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">User ID</span>
            <span className="font-mono text-gray-700">{user?._id}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Role</span>
            <span className="px-3 py-1 rounded-lg bg-green-100 text-brand-700 font-medium">
              user
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
