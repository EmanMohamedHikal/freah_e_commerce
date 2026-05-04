"use client";

import { useState } from "react";
import CheckoutClient from "./CheckoutClient";
import OrderSummary from "../_components/OrderSummary/OrderSummary";
import { CartItem } from "@/types/cart";
type Address = {
  _id: string;
  name: string;
  details: string;
  phone: string;
  city: string;
};


export default function CheckoutWrapper({
  addresses,
  cartItems,
  cartId, 
}: {
  addresses: Address[];
  cartItems: CartItem[];
  cartId: string; 
}) {
  const [isAddressValid, setIsAddressValid] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card">("cash");

  const [shippingAddress, setShippingAddress] = useState({
    city: "",
    details: "",
    phone: "",
  });
  

  return (
    <>
      <CheckoutClient
        addresses={addresses}
        onAddressValidChange={setIsAddressValid}
        onPaymentChange={setPaymentMethod}
        onAddressChange={setShippingAddress}
      />

      <OrderSummary
        cartItems={cartItems}
        isAddressValid={isAddressValid}
        paymentMethod={paymentMethod} 
        shippingAddress={shippingAddress} 
        cartId={cartId} 
      />
    </>
  );
}
