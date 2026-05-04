"use client";

import { createContext, useContext, useState } from "react";
import { getWishlist } from "../actions/wishlist";

type WishlistItem = {
  id: string;
  title: string;
  price: number;
  imageCover: string;
};

type WishlistContextType = {
  wishlist: WishlistItem[];
  count: number;
  loadWishlist: () => Promise<void>;
  addToWishlist: (id: string) => Promise<void>;
  removeFromWishlist: (id: string) => Promise<void>;
  clearWishlist: () => void;
};
type ApiWishlistItem = {
  _id: string;
  title: string;
  price: number;
  imageCover: string;
};
const WishlistContext = createContext<WishlistContextType | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);

const loadWishlist = async () => {
  try {
    const data = await getWishlist();

    if (data.statusMsg === "fail") {
      setWishlist([]); 
      return;
    }

    const formatted: WishlistItem[] =
      Array.isArray(data.data)
        ? data.data.map((item: ApiWishlistItem) => ({
            id: item._id,
            title: item.title,
            price: item.price,
            imageCover: item.imageCover,
          }))
        : [];

    setWishlist(formatted);
  } catch (err) {
    console.log(err);
  }
};
  const addToWishlist = async (id: string) => {
    try {
      await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          token: localStorage.getItem("token") || "",
        },
        body: JSON.stringify({ productId: id }),
      });

      await loadWishlist();
    } catch (err) {
      console.log(err);
    }
  };

  const removeFromWishlist = async (id: string) => {
    try {
      await fetch(
        `https://ecommerce.routemisr.com/api/v1/wishlist/${id}`,
        {
          method: "DELETE",
          headers: {
            token: localStorage.getItem("token") || "",
          },
        }
      );

      await loadWishlist();
    } catch (err) {
      console.log(err);
    }
  };

  const clearWishlist = () => {
    setWishlist([]);
  };

  const count = wishlist.length;

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        count,
        loadWishlist,
        addToWishlist,
        removeFromWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used inside provider");
  return ctx;
}