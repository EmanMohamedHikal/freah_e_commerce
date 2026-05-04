import { cookies } from "next/headers";
import Navbar from "../Navbar/Navbar";

async function getUser() {
  const token = (await cookies()).get("token")?.value;

  if (!token) return null;

  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v1/users/getMe",
    {
      headers: { token },
      cache: "no-store",
    },
  );

  if (!res.ok) return null;

  const data = await res.json();
  return data.data;
}
async function getWishlistCount() {
  const token = (await cookies()).get("token")?.value;

  if (!token) return 0;

  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
      headers: { token },
      cache: "no-store",
    });

    const data = await res.json();

    return data?.count || 0;
  } catch {
    return 0;
  }
}
export default async function NavbarWrapper() {

  const user = await getUser();

  return <Navbar isLoggedIn={!!user} user={user} />;
}
