import { cookies } from "next/headers";

type WishlistItem = {
  _id: string;
};

export async function getWishlistIds(): Promise<string[]> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) return [];

  try {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/wishlist",
      {
        headers: { token },
        cache: "no-store",
      }
    );

    const data = await res.json();

    return data?.data?.map((item: WishlistItem) => item._id) ?? [];
  } catch {
    return [];
  }
}