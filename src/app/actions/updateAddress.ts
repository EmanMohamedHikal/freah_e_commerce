"use server";

import { cookies } from "next/headers";

export async function updateAddress(id: string, formData: FormData) {
  const token = (await cookies()).get("token")?.value;

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/addresses/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        token: token || "",
      },
      body: JSON.stringify({
        name: formData.get("name"),
        details: formData.get("details"),
        phone: formData.get("phone"),
        city: formData.get("city"),
      }),
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to update address");
  }

  return res.json();
}