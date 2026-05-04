"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaGoogle,
  FaFacebook,
  FaEye,
  FaEyeSlash,
  FaEnvelope,
  FaLock,
  FaTruck,
  FaShieldAlt,
  FaClock,
  FaUsers,
  FaStar,
} from "react-icons/fa";

import { useState, useEffect, startTransition } from "react";
import { useActionState } from "react";
import { loginAction } from "@/app/actions/auth";
import { useSearchParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../../../../lib/validations/auth";
import { z } from "zod";
import { mergeLocalCartWithServer } from "@/utils/mergeCart";
import { useCart } from '@/app/_context/CartContext';
import { useAuth } from "@/app/_context/AuthContext";
import { useWishlist } from "@/app/_context/WishlistContext";
import { Metadata } from "next";
type FormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
const { setLoggedIn } = useAuth();
  const [state, formAction, isPending] = useActionState(loginAction, null);
const { loadWishlist } = useWishlist();

  const params = useSearchParams();
  const router = useRouter();
const { loadCart } = useCart();


const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    const message = params.get("message");
    if (message === "password-changed") {
      toast.success("Password changed successfully 👌");
    }
  }, [params]);

  const redirect = params.get("redirect") || "/";

useEffect(() => {
  async function handleLogin() {
    if (state?.success) {

      setLoggedIn(true);

      await mergeLocalCartWithServer();

      await loadCart();
      await loadWishlist();
      router.push(state.redirect || "/");

    }
  }

  handleLogin();
}, [state]);
  


  return (
    <>
      <section className="container py-16 mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">

          {/* LEFT */}
          <div className="hidden lg:block">
            <div className="text-center space-y-6">
              <Image
                src="/loginPhoto.png"
                alt="freshcart"
                width={500}
                height={400}
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />

              <div className="space-y-4">
                <h2 className="text-3xl font-bold text-gray-800">
                  FreshCart - Your One-Stop Shop for Fresh Products
                </h2>

                <p className="text-lg text-gray-600">
                  Join thousands of happy customers who trust FreshCart
                </p>

                <div className="flex items-center justify-center gap-8 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <FaTruck className="text-green-600" />
                    Free Delivery
                  </div>

                  <div className="flex items-center gap-2">
                    <FaShieldAlt className="text-green-600" />
                    Secure Payment
                  </div>

                  <div className="flex items-center gap-2">
                    <FaClock className="text-green-600" />
                    24/7 Support
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="w-full">
            <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">

              {/* LOGO */}
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-green-600">
                  Fresh<span className="text-gray-800">Cart</span>
                </h1>

                <h2 className="text-2xl font-bold text-gray-800 mt-4">
                  Welcome Back!
                </h2>

                <p className="text-gray-600">
                  Sign in to continue your shopping
                </p>
              </div>

              {/* SOCIAL */}
              <div className="space-y-3 mb-6">
                <button type="button" className="w-full flex items-center justify-center gap-3 py-3 border-2 rounded-xl hover:bg-green-50">
                  <FaGoogle className="text-red-500" />
                  Continue with Google
                </button>

                <button type="button" className="w-full flex items-center justify-center gap-3 py-3 border-2 rounded-xl hover:bg-green-50">
                  <FaFacebook className="text-blue-600" />
                  Continue with Facebook
                </button>
              </div>

              {/* DIVIDER */}
              <div className="relative my-6">
                <div className="border-t"></div>
                <span className="absolute left-1/2 -translate-x-1/2 -top-3 bg-white px-3 text-sm text-gray-500">
                  OR CONTINUE WITH EMAIL
                </span>
              </div>

              {/* FORM */}
              <form
                onSubmit={handleSubmit((data) => {
                  const formData = new FormData();
                  formData.append("email", data.email);
                  formData.append("password", data.password);
                  formData.append("redirect", redirect);

                  startTransition(() => {
                    formAction(formData);
                  });
                })}
                className="space-y-6"
              >

                {/* EMAIL */}
                <div>
                  <label className="text-sm font-semibold">Email</label>

                  <div className="relative mt-2">
                    <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                    <input
                      {...register("email")}
                      className="w-full pl-10 py-3 border-2 rounded-xl focus:ring-2 focus:ring-green-100"
                      placeholder="Enter your email"
                    />
                  </div>

                  {(errors.email || state?.error?.email) && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.email?.message || state?.error?.email?.[0]}
                    </p>
                  )}
                </div>

                {/* PASSWORD */}
                <div>
                  <div className="flex justify-between">
                    <label className="text-sm font-semibold">Password</label>

                    <Link href="#" className="text-green-600 text-sm">
                      Forgot Password?
                    </Link>
                  </div>

                  <div className="relative mt-2">
                    <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                    <input
                      {...register("password")}
                      type={showPassword ? "text" : "password"}
                      className="w-full pl-10 pr-10 py-3 border-2 rounded-xl"
                      placeholder="Enter your password"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>

                  {(errors.password || state?.error?.password) && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.password?.message || state?.error?.password?.[0]}
                    </p>
                  )}
                </div>

                {/* SERVER ERROR */}
                {state?.message && (
                  <p className="text-red-500 text-center text-sm">
                    {state.message}
                  </p>
                )}

                {/* REMEMBER */}
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" />
                  Keep me signed in
                </label>

                {/* BUTTON */}
                <button
                  disabled={isPending}
                  className="w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 disabled:opacity-50"
                >
                  {isPending ? "Signing in..." : "Sign In"}
                </button>
              </form>

              {/* FOOTER */}
              <div className="text-center mt-6">
                <p>
                  New to FreshCart?
                  <Link href="/register" className="text-green-600 ml-2">
                    Create an account
                  </Link>
                </p>
              </div>

              {/* STATS */}
              <div className="flex justify-center gap-6 mt-6 text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <FaLock /> SSL Secured
                </div>

                <div className="flex items-center gap-1">
                  <FaUsers /> 50K+ Users
                </div>

                <div className="flex items-center gap-1">
                  <FaStar /> 4.9 Rating
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}