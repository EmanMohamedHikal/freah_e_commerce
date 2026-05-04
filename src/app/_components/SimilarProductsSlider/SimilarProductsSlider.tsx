"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules"; // 👈 ضيف ده

import ProductCard from "../ProductCard/ProductCard";
import { Product } from "@/types/product";
import { useWishlist } from "@/app/_context/WishlistContext";
type Props = {
  products?: Product[];
};

export default function SimilarProductsSlider({ products = [] }: Props) {
  const { wishlist } = useWishlist();
  return (
    <Swiper
      modules={[Navigation]} 
      spaceBetween={16}
      slidesPerView={2}
      navigation={{
        nextEl: ".custom-next", 
        prevEl: ".custom-prev",
      }}
      breakpoints={{
        768: { slidesPerView: 3 },
        1024: { slidesPerView: 4 },
      }}
    >
      {products.map((item) => (
        <SwiperSlide key={item._id}>
<ProductCard
  product={item}
  isInWishlist={wishlist.some((w) => w.id === item._id)}
/>        </SwiperSlide>
      ))}
    </Swiper>
  );
}
