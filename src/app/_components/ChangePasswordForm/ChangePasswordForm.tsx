"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { FaLock, FaEye } from "react-icons/fa";
import { changePassword } from "@/app/actions/changePassword";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-600 text-white font-semibold hover:bg-amber-700 transition-colors disabled:opacity-50 shadow-lg shadow-amber-600/25"
    >
      {pending && (
        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
      )}
      {pending ? "Changing..." : "Change Password"}
    </button>
  );
}

export default function ChangePasswordForm() {
  const [state, formAction] = useActionState(changePassword, null);

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">

      <div className="p-6 sm:p-8">

        {/* HEADER */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center">
            <FaLock className="text-2xl text-amber-600" />
          </div>

          <div>
            <h3 className="font-bold text-gray-900">
              Change Password
            </h3>
            <p className="text-sm text-gray-500">
              Update your account password
            </p>
          </div>
        </div>

        {/*  MESSAGE */}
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

          {/* CURRENT */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current Password
            </label>

            <div className="relative">
              <input
                name="currentPassword"
                type="password"
                placeholder="Enter your current password"
                className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                required
              />
              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              >
                <FaEye />
              </button>
            </div>
          </div>

          {/* NEW */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              New Password
            </label>

            <div className="relative">
              <input
                name="password"
                type="password"
                placeholder="Enter your new password"
                minLength={6}
                className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                required
              />
              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              >
                <FaEye />
              </button>
            </div>

            <p className="text-xs text-gray-500 mt-1">
              Must be at least 6 characters
            </p>
          </div>

          {/* CONFIRM */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Confirm New Password
            </label>

            <div className="relative">
              <input
                name="rePassword"
                type="password"
                placeholder="Confirm your new password"
                className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                required
              />
              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              >
                <FaEye />
              </button>
            </div>
          </div>

          {/* BUTTON */}
          <div className="pt-4">
            <SubmitButton />
          </div>

        </form>
      </div>
    </div>
  );
}