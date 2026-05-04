import { cookies } from "next/headers";

export async function DELETE(req: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/addresses/${id}`,
    {
      method: "DELETE",
      headers: {
        token: token || "",
      },
    },
  );

  return Response.json(await res.json());
}

export async function POST(req: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const body = await req.json();

  const res = await fetch("https://ecommerce.routemisr.com/api/v1/addresses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token: token || "",
    },
    body: JSON.stringify(body),
  });

  return Response.json(await res.json());
}
