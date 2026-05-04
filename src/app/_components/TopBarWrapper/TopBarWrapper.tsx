import { cookies } from "next/headers";
import TopBar from './../TopBar/TopBar';

async function getUser() {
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
}

export default async function TopBarWrapper() {
  const user = await getUser();

  return <TopBar user={user} />;
}