"use server";

import { cookies } from "next/headers";

export async function addToCart(productId: string) {
  const token = (await cookies()).get("token")?.value;

  if (!token) return { error: "Not authenticated" };

  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v2/cart",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        token,
      },
      body: JSON.stringify({ productId }),
      cache: "no-store",
    }
  );

  return res.json();
}


export async function getCart() {
  const token = (await cookies()).get("token")?.value;

  if (!token) return null;

  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v2/cart",
    {
      headers: { token },
      cache: "no-store",
    }
  );

  return res.json();
}




export async function updateCart(productId: string, count: number) {
  const token = (await cookies()).get("token")?.value;

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v2/cart/${productId}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        token: token || "",
      },
      body: JSON.stringify({ count }),
    }
  );

  return res.json();
}


export async function removeFromCart(productId: string) {
  const token = (await cookies()).get("token")?.value;

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v2/cart/${productId}`,
    {
      method: "DELETE",
      headers: { token: token || "" },
    }
  );

  return res.json();
}


export async function clearCart() {
  const token = (await cookies()).get("token")?.value;

  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v2/cart",
    {
      method: "DELETE",
      headers: { token: token || "" },
    }
  );

  return res.json();
}