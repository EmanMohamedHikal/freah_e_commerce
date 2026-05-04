"use server";

import { cookies } from "next/headers";

const BASE_URL = "https://ecommerce.routemisr.com/api/v1/wishlist";

//  GET
export async function getWishlist() {
  const cookieStore = await cookies();

  const token = cookieStore.get("token")?.value;

  const res = await fetch(BASE_URL, {
    headers: { token: token || "" },
    cache: "no-store",
  });

  const data = await res.json();

  return data;
}

export async function getWishlistCount() {
    const cookieStore = await cookies();

  const token = cookieStore.get("token")?.value;

  if (!token) return 0;

  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v1/wishlist",
    {
      headers: {
        token,
      },
    }
  );

  const data = await res.json();

  return data?.data?.length || 0;
}
//  ADD
export async function addToWishlist(productId: string) {
  const cookieStore = await cookies();

  const token = cookieStore.get("token")?.value;

  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token: token || "",
    },
    body: JSON.stringify({ productId }),
  });

  return await res.json();
}

//  REMOVE
export async function removeFromWishlist(productId: string) {
  const cookieStore = await cookies();

  const token = cookieStore.get("token")?.value;

  const res = await fetch(`${BASE_URL}/${productId}`, {
    method: "DELETE",
    headers: {
      token: token || "",
    },
  });

  return await res.json();
}
