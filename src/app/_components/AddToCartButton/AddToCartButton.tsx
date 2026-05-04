"use client";

import { FaPlus, FaShoppingCart, FaCheck } from "react-icons/fa";
import { Product } from "@/types/product";
import { useCart } from "@/app/_context/CartContext";
import { useState } from "react";
import toast from "react-hot-toast";

type Props = {
  product: Partial<Product> & {
    _id: string;
    title: string;
    price: number;
    images: string[];
  };
  quantity?: number;
  variant?: "icon" | "full";
  className?: string;
  onSuccess?: () => void;
};

export default function AddToCartButton({
  product,
  quantity = 1,
  variant = "icon",
  className = "",
  onSuccess,
}: Props) {
  const { add } = useCart();

  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false); 

  const handleAdd = async () => {
    try {
      setLoading(true);

      await add(product as Product, quantity);

      setAdded(true); 
      toast.success("Added to cart 🛒");

      onSuccess?.();

      setTimeout(() => {
        setAdded(false);
      }, 2000);
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleAdd}
      disabled={loading}
      className={`flex items-center justify-center transition ${
        variant === "icon"
          ? "h-10 w-10 rounded-full bg-green-600 text-white hover:bg-green-700"
          : `px-4 py-3 rounded-xl bg-green-600 text-white gap-2 hover:bg-green-700 ${className}`
      }`}
    >
      {/* ICON MODE */}
      {variant === "icon" && (
        <>
          {loading ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : added ? (
            <FaCheck />
          ) : (
            <FaPlus />
          )}
        </>
      )}

      {/* FULL MODE */}
      {variant === "full" && (
        <span>
          {loading
            ? "Adding..."
            : added
            ? "Added ✔"
            : "Add to Cart"}
        </span>
      )}
    </button>
  );
}