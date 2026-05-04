import { cookies } from "next/headers";
import OrdersClient from "../_components/OrdersClient/OrdersClient";
import { getUser } from "@/lib/getUser";
import EmptyOrders from "../_components/EmptyOrders/EmptyOrders";

export default async function Page() {
  const token = (await cookies()).get("token")?.value;

  if (!token) return <EmptyOrders />;

  let orders = [];

  try {
    const user = await getUser();

if (!user?._id) {
  throw new Error("User not found");
}
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/orders/user/${user._id}`,
      {
        headers: { token },
        cache: "no-store",
      }
    );

    const data = await res.json();

    orders = data || [];
  } catch (err) {
    console.error(err);
  }
  if (!orders.length) {
    return <EmptyOrders />;
  }
  return <OrdersClient orders={orders} />;
}