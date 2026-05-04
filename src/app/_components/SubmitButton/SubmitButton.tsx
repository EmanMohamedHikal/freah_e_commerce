"use client";

import { useFormStatus } from "react-dom";

export default function SubmitButton({
  text = "Add Address",
}: {
  text?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="flex-1 py-3 px-6 rounded-xl disabled:cursor-not-allowed bg-brand-600 text-white font-semibold hover:bg-brand-700 transition-colors shadow-lg shadow-primary-600/25 disabled:opacity-50"
    >
      {pending ? "Saving..." : text}
    </button>
  );
}