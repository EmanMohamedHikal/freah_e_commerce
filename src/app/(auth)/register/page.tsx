"use client";

import Image from "next/image";
import {
  FaStar,
  FaTruck,
  FaShieldAlt,
  FaGoogle,
  FaFacebook,
  FaUserPlus,
} from "react-icons/fa";
import Link from "next/link";
import PasswordInput from "@/components/ui/password-input";
import { useActionState, useState, useEffect } from "react";
import { registerAction } from "@/app/actions/register";
import { useRouter } from "next/navigation";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { registerSchema } from "../../../../lib/validations/register";
import { startTransition } from "react";
import { Metadata } from "next";
type FormData = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const reviewText = `"FreshCart has transformed my shopping experience. The quality of the products is outstanding."`;

  const [state, formAction, isPending] = useActionState(registerAction, null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
      terms: false,
    },
  });

  const password = watch("password");
  const confirm = watch("rePassword");

  const isMatch = !!password && !!confirm && password === confirm;
  const isError = !!confirm && password !== confirm;

  useEffect(() => {
    if (state?.success) {
      router.push("/login");
    }
  }, [state, router]);

  return (
    <main className="py-10">
      <div className="container max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 p-4">
        {/* LEFT */}
        <div>
          <h1 className="text-4xl font-bold">
            Welcome to <span className="text-green-600">FreshCart</span>
          </h1>

          <p className="text-xl mt-2 mb-4">
            Join thousands of happy customers who enjoy fresh groceries
            delivered right to their doorstep.
          </p>

          <ul className="space-y-6 my-8">
            <li className="flex items-start gap-4">
              <div className="size-12 bg-green-100 text-green-600 rounded-full flex justify-center items-center">
                <FaStar />
              </div>
              <div>
                <h2 className="text-lg font-semibold">Premium Quality</h2>
                <p className="text-gray-600">
                  Premium quality products sourced from trusted suppliers.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <div className="size-12 bg-green-100 text-green-600 rounded-full flex justify-center items-center">
                <FaTruck />
              </div>
              <div>
                <h2 className="text-lg font-semibold">Fast Delivery</h2>
                <p className="text-gray-600">
                  Same-day delivery available in most areas
                </p>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <div className="size-12 bg-green-100 text-green-600 rounded-full flex justify-center items-center">
                <FaShieldAlt />
              </div>
              <div>
                <h2 className="text-lg font-semibold">Secure Shopping</h2>
                <p className="text-gray-600">
                  Your data and payments are completely secure
                </p>
              </div>
            </li>
          </ul>

          <div className="bg-white shadow-sm p-4 rounded-md">
            <div className="flex items-center gap-4 mb-4">
              <Image
                src="/7be87acff8878d0ff905ef9dcd5bf7d2fd7a6c6f (1).png"
                alt="author"
                width={48}
                height={48}
                className="rounded-full"
              />

              <div>
                <h3>Sarah Johnson</h3>

                <div className="flex text-yellow-400">
                  {Array(5)
                    .fill(0)
                    .map((_, i) => (
                      <FaStar key={i} />
                    ))}
                </div>
              </div>
            </div>

            <blockquote>
              <p className="italic text-gray-600">{reviewText}</p>
            </blockquote>
          </div>
        </div>

        {/* RIGHT */}
        <div className="bg-white rounded-2xl shadow-lg px-6 py-10">
          <h2 className="text-center text-3xl font-semibold mb-2">
            Create Your Account
          </h2>

          <p className="text-center">Start your fresh journey with us today</p>

          {/* SOCIAL */}
          <div className="flex gap-2 my-10">
            <button
              type="button"
              className="flex-1 border p-3 flex justify-center items-center gap-2 hover:bg-gray-100"
            >
              <FaGoogle className="text-red-600" />
              Google
            </button>

            <button
              type="button"
              className="flex-1 border p-3 flex justify-center items-center gap-2 hover:bg-gray-100"
            >
              <FaFacebook className="text-blue-600" />
              Facebook
            </button>
          </div>

          {/* DIVIDER */}
          <div className="relative w-full h-[1px] bg-gray-200 my-6">
            <span className="absolute left-1/2 -translate-x-1/2 -top-3 bg-white px-4 text-sm">
              or
            </span>
          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit(
              (data) => {
                console.log("SUBMIT ✅", data);

                const formData = new FormData();
                Object.entries(data).forEach(([key, value]) => {
                  formData.append(key, String(value));
                });

                startTransition(() => {
                  formAction(formData);
                });
              },
              (errors) => {
                console.log("ERRORS ❌", errors);
              },
            )}
            className="space-y-7"
          >
            {/* NAME */}
            <div className="flex flex-col gap-2">
              <label htmlFor="name">Name*</label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                className="border p-3 rounded"
                placeholder="Ali"
                {...register("name")}
                aria-invalid={!!errors.name}
              />
              {(errors.name || state?.error?.name) && (
                <p className="text-red-500 text-sm">
                  {errors.name?.message || state?.error?.name?.[0]}
                </p>
              )}
            </div>

            {/* EMAIL */}
            <div className="flex flex-col gap-2">
              <label htmlFor="email">Email*</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                className="border p-3 rounded"
                placeholder="ali@example.com"
                {...register("email")}
                aria-invalid={!!errors.email}
              />
              {(errors.email || state?.error?.email) && (
                <p className="text-red-500 text-sm">
                  {errors.email?.message || state?.error?.email?.[0]}
                </p>
              )}
            </div>

            {/* PASSWORD */}
            <div className="flex flex-col gap-2">
              <label>Password*</label>

              <Controller
                control={control}
                name="password"
                render={({ field }) => <PasswordInput {...field} />}
              />

              {(errors.password || state?.error?.password) && (
                <p className="text-red-500 text-sm">
                  {errors.password?.message || state?.error?.password?.[0]}
                </p>
              )}

              <p className="text-xs text-gray-500">
                Must be at least 8 characters and include uppercase, lowercase,
                number, and special character (@$!%*?&){" "}
              </p>
            </div>

            {/* CONFIRM */}
            <div className="flex flex-col gap-2">
              <label>Confirm Password*</label>

              <Controller
                control={control}
                name="rePassword"
                render={({ field }) => <PasswordInput {...field} />}
              />
            </div>

            {isError && (
              <p className="text-red-500 text-sm">Passwords do not match ❌</p>
            )}
            {isMatch && (
              <p className="text-green-600 text-sm">Passwords match ✅</p>
            )}

            {/* PHONE */}
            <div className="flex flex-col gap-2">
              <label htmlFor="phone">Phone*</label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                className="border p-3 rounded"
                {...register("phone")}
                aria-invalid={!!errors.phone}
              />
              {(errors.phone || state?.error?.phone) && (
                <p className="text-red-500 text-sm">
                  {errors.phone?.message || state?.error?.phone?.[0]}
                </p>
              )}
            </div>

            {/* TERMS */}
            <div className="flex items-center gap-2">
              <input type="checkbox" {...register("terms")} />
              <span className="text-sm">I agree to Terms</span>
            </div>

            {/* SERVER ERROR */}
            {state?.message && (
              <p className="text-red-500 text-center text-sm">
                {state.message}
              </p>
            )}

            {/* BUTTON */}
            <button
              disabled={isPending}
              className="w-full bg-green-600 text-white py-3 rounded flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <FaUserPlus />
              {isPending ? "Creating..." : "Create My Account"}
            </button>
          </form>

          <p className="text-center mt-6">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-green-600 hover:underline font-medium"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
