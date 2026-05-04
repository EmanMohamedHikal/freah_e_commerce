"use client";

import { useCart } from "@/app/_context/CartContext";
import EmptyCart from "../_components/EmptyCart/EmptyCart";
import CartItems from "../_components/CartItems/CartItems";
import CartSummary from "../_components/CartSummary/CartSummary";
import FeaturesBar from "../_components/FeaturesBar/FeaturesBar";
import ProductsHeader from "../_components/ProductsHeader/ProductsHeader";
import { Metadata } from "next";

export default function CartPage() {
  const { cart } = useCart();

  return (
    <>
<ProductsHeader title="Shopping Cart" type="cart" />
      <div className="bg-gray-50 min-h-screen py-1">
        <div className="container mx-auto px-4">

          {cart.length === 0 ? (
            <EmptyCart />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <CartItems />
              <CartSummary />
            </div>
          )}

        </div>
      </div>

    </>
  );
}