import { cookies } from "next/headers";

export async function getUser() {
  try {
    const token = (await cookies()).get("token")?.value;

    if (!token) return null;

    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/users/getMe",
      {
        headers: { token },
        cache: "no-store",
      }
    );

    if (!res.ok) return null;

    const data = await res.json();

    return data.data; 
  } catch (err) {
    console.error("getUser error:", err);
    return null;
  }
}