import { cookies } from "next/headers";

export async function POST(req: Request) {
  try {
    const body = await req.json();
      const cookieStore = await  cookies();

    const token = cookieStore.get("token")?.value;

    if (!token) {
      return Response.json({ message: "No token" }, { status: 401 });
    }

    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v2/cart",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",

          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      }
    );

    const data = await res.json();

    if (!res.ok) {
      console.log("API ERROR:", data);
      return Response.json(data, { status: res.status });
    }

    return Response.json(data);

  } catch (error) {
    console.log("SERVER ERROR:", error);
    return Response.json({ message: "Server error" }, { status: 500 });
  }
}