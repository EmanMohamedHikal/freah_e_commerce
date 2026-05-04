"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import {
  addToCart,
  getCart,
  updateCart,
  removeFromCart,
  clearCart,
} from "@/app/actions/cart";

import {
  getLocalCart,
  addToLocalCart,
  clearLocalCart,
} from "@/utils/localCart";

import { Product } from "@/types/product";

/* ================= TYPES ================= */

type CartItem = {
  _id: string;
  title: string;
  price: number;
  images: string[];
  quantity: number;
  category?: string;
};

type ApiCartItem = {
  product: {
    _id: string;
    title: string;
    imageCover: string;
    category?: {
      name: string;
    };
  };
  price: number;
  count: number;
};

type CartContextType = {
  cart: CartItem[];
  isLoggedIn: boolean;
  add: (product: Product, quantity?: number) => Promise<void>;
  increase: (id: string) => Promise<void>;
  decrease: (id: string) => Promise<void>;
  remove: (id: string) => Promise<void>;
  clear: () => Promise<void>;
  totalQty: number;
  loadCart: () => Promise<void>;
    resetCart: () => void; 

};

/* ================= CONTEXT ================= */

const CartContext = createContext<CartContextType | null>(null);

/* ================= PROVIDER ================= */

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => getLocalCart());
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  /* ================= LOAD CART ================= */

  async function loadCart() {
    const res = await getCart();

    // Guest
    if (!res) {
      setIsLoggedIn(false);
      return; // الكارت already من local
    }

    // Logged
    setIsLoggedIn(true);

    const mapped =
      res?.data?.products?.map((item: ApiCartItem) => ({
        _id: item.product._id,
        title: item.product.title,
        images: [item.product.imageCover],
        price: item.price,
        quantity: item.count,
        category: item.product.category?.name,
      })) || [];

    setCart(mapped);
  }

  /* ================= INIT ================= */

  useEffect(() => {
    async function init() {
      await loadCart();
    }

    init();
  }, []);

  /* ================= ADD ================= */

  async function add(product: Product, quantity: number = 1) {
    // 👤 Guest
    if (!isLoggedIn) {
      const updated = addToLocalCart(product, quantity);
      setCart(updated);
      return;
    }

    // 🔐 Logged
    for (let i = 0; i < quantity; i++) {
      await addToCart(product._id);
    }

    await loadCart();
  }

  /* ================= INCREASE ================= */

  async function increase(id: string) {
    const item = cart.find((i) => i._id === id);
    if (!item) return;

    if (!isLoggedIn) {
      const updated = cart.map((i) =>
        i._id === id ? { ...i, quantity: i.quantity + 1 } : i
      );

      localStorage.setItem("cart", JSON.stringify(updated));
      setCart(updated);
      return;
    }

    await updateCart(id, item.quantity + 1);
    await loadCart();
  }

  /* ================= DECREASE ================= */

  async function decrease(id: string) {
    const item = cart.find((i) => i._id === id);
    if (!item) return;

    if (!isLoggedIn) {
      let updated;

      if (item.quantity === 1) {
        updated = cart.filter((i) => i._id !== id);
      } else {
        updated = cart.map((i) =>
          i._id === id ? { ...i, quantity: i.quantity - 1 } : i
        );
      }

      localStorage.setItem("cart", JSON.stringify(updated));
      setCart(updated);
      return;
    }

    if (item.quantity === 1) {
      await remove(id);
      return;
    }

    await updateCart(id, item.quantity - 1);
    await loadCart();
  }

  /* ================= REMOVE ================= */

  async function remove(id: string) {
    if (!isLoggedIn) {
      const updated = cart.filter((i) => i._id !== id);

      localStorage.setItem("cart", JSON.stringify(updated));
      setCart(updated);
      return;
    }

    await removeFromCart(id);
    await loadCart();
  }
function resetCart() {
  setCart([]);
  setIsLoggedIn(false);
}
  /* ================= CLEAR ================= */

  async function clear() {
    if (!isLoggedIn) {
      clearLocalCart();
      setCart([]);
      return;
    }

    await clearCart();
    await loadCart();
  }

  /* ================= TOTAL ================= */

  const totalQty = cart.reduce((sum, i) => sum + i.quantity, 0);

  /* ================= PROVIDER ================= */

  return (
    <CartContext.Provider
      value={{
        cart,
        isLoggedIn,
        add,
        increase,
        decrease,
        remove,
        clear,
        totalQty,
        loadCart,
        resetCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

/* ================= HOOK ================= */

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside provider");
  return ctx;
}