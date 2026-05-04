"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import Link from "next/link";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function HeroSlider() {
  return (
    <div className="relative">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        loop
        autoplay={{ delay: 4000 }}
        pagination={{ clickable: true }}
        navigation={{
          prevEl: ".custom-prev",
          nextEl: ".custom-next",
        }}
        className="h-[400px]"
      >
        {/* SLIDE 1 */}
        <SwiperSlide>
          <div
            className="h-100 flex items-center justify-center bg-cover bg-center"
            style={{ backgroundImage: "url(/sliderPhoto.png)" }}
          >
            <div className="w-full h-full bg-linear-to-r from-green-500/90 to-green-400/50 py-20 text-white p-4">
              <div className="container mx-auto h-full flex flex-col justify-center pl-4 md:pl-10 lg:pl-20">
                <h2 className="text-3xl font-bold mb-4 max-w-96">
                  Fresh Products Delivered to your Door
                </h2>
                <p>Get 20% off your first order</p>
                <div className="mt-4 flex gap-2">
                  <Link
                    href="/products"
                    className="bg-white border-2 border-white/50 text-green-500 px-6 py-2 rounded-lg font-semibold hover:scale-105 transition"
                  >
                    Shop Now
                  </Link>

                  <Link
                    href="/deals"
                    className="bg-transparent border-2 border-white/50 text-white px-6 py-2 rounded-lg font-semibold hover:scale-105 transition"
                  >
                    View Deals
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* SLIDE 2 */}
        <SwiperSlide>
          <div
            className="h-[400px] flex items-center justify-center bg-cover bg-center"
            style={{ backgroundImage: "url(/sliderPhoto.png)" }}
          >
            <div className="w-full h-full bg-gradient-to-r from-green-500/90 to-green-400/50 py-20 text-white p-4">
              <div className="container mx-auto h-full flex flex-col justify-center pl-4 md:pl-10 lg:pl-20">
                {" "}
                <h2 className="text-3xl font-bold mb-4 max-w-96">
                  Premium Quality Guaranteed
                </h2>
                <p>Fresh from farm to your table</p>
                <div className="mt-4 flex gap-2">
                  <Link
                    href="/products"
                    className="bg-white border-2 border-white/50 text-blue-500 px-6 py-2 rounded-lg font-semibold"
                  >
                    Shop Now
                  </Link>

                  <Link
                    href="/about"
                    className="bg-transparent border-2 border-white/50 text-white px-6 py-2 rounded-lg font-semibold"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* SLIDE 3 */}
        <SwiperSlide>
          <div
            className="h-[400px] flex items-center justify-center bg-cover bg-center"
            style={{ backgroundImage: "url(/sliderPhoto.png)" }}
          >
            <div className="w-full h-full bg-gradient-to-r from-green-500/90 to-green-400/50 py-20 text-white p-4">
              <div className="container mx-auto h-full flex flex-col justify-center pl-4 md:pl-10 lg:pl-20">
            
                <h2 className="text-3xl font-bold mb-4 max-w-96">
                  Fast & Free Delivery
                </h2>
                <p>Same day delivery available</p>
                <div className="mt-4 flex gap-2">
                  <Link
                    href="/products"
                    className="bg-white border-2 border-white/50 text-purple-500 px-6 py-2 rounded-lg font-semibold"
                  >
                    Order Now
                  </Link>

                  <Link
                    href="/delivery"
                    className="bg-transparent border-2 border-white/50 text-white px-6 py-2 rounded-lg font-semibold"
                  >
                    Delivery Info
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

      {/* NAV BUTTONS */}
      <div className="custom-prev absolute left-4 top-1/2 -translate-y-1/2 z-10 cursor-pointer bg-white/90 hover:bg-white text-green-500 rounded-full w-12 h-12 hidden md:flex items-center justify-center shadow-lg hover:scale-110 transition">
        <FaChevronLeft />
      </div>

      <div className="custom-next absolute right-4 top-1/2 -translate-y-1/2 z-10 cursor-pointer bg-white/90 hover:bg-white text-green-500 rounded-full w-12 h-12 hidden md:flex items-center justify-center shadow-lg hover:scale-110 transition">
        <FaChevronRight />
      </div>
    </div>
  );
}
