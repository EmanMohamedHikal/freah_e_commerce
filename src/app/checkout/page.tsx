import { cookies } from "next/headers";
import CheckoutWrapper from "./CheckoutWrapper";
import EmptyCheckout from "../_components/EmptyCheckout/EmptyCheckout";
import { CartItem } from "@/types/cart";
import { Address } from "@/types/address";
import ProductsHeader from "../_components/ProductsHeader/ProductsHeader";

export default async function Page() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  let cartItems: CartItem[] = [];
  let cartId: string = "";
  let addresses: Address[] = [];

  try {
    // 🛒 CART
    const cartRes = await fetch(
      "https://ecommerce.routemisr.com/api/v1/cart",
      {
        headers: { token: token || "" },
        cache: "no-store",
      }
    );

    const cartData = await cartRes.json();

    cartItems = cartData?.data?.products || [];
    cartId = cartData?.data?._id || "";

    // 📍 ADDRESSES
    const addressRes = await fetch(
      "https://ecommerce.routemisr.com/api/v1/addresses",
      {
        headers: { token: token || "" },
        cache: "no-store",
      }
    );

    const addressData = await addressRes.json();

    addresses = addressData?.data || [];
  } catch (err) {
    console.error("ERROR:", err);
  }

  if (!cartItems.length) {
    return <EmptyCheckout />;
  }

  return (
    <>
      {/* ✅ HEADER */}
      <ProductsHeader title="Checkout" type="cart" />

      <main className="w-full max-w-[1600px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <CheckoutWrapper
          addresses={addresses}
          cartItems={cartItems}
          cartId={cartId}
        />
      </main>
    </>
  );
}