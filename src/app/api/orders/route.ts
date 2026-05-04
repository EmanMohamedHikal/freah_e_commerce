import { cookies } from "next/headers";

export async function POST(req: Request) {
  try {
    const { cartId, shippingAddress, paymentMethod } = await req.json();

    console.log("METHOD:", paymentMethod);
    console.log("BODY:", shippingAddress);
    console.log("CART ID:", cartId);

    const cookieStore =await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return Response.json({ error: "No token" }, { status: 401 });
    }

    // =================  CASH =================
    if (paymentMethod === "cash") {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v2/orders/${cartId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            token,
          },
          body: JSON.stringify({ shippingAddress }),
        }
      );

      const data = await res.json();
      console.log("DATA:", data); // 👈 هنا
      return Response.json(data, { status: res.status });
    }

    // =================  CARD =================
    if (paymentMethod === "card") {
      const baseUrl =
        process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${baseUrl}`,
        {
          method: "POST",
          headers: {
            token,
          },
        }
      );

      const data = await res.json();

      console.log("STRIPE RESPONSE:", data);

      return Response.json(data, { status: res.status });
    }

    return Response.json({ error: "Invalid payment method" }, { status: 400 });
  } catch (err) {
    console.error("API ERROR:", err);

    return Response.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}