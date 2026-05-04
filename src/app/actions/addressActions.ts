"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

export async function deleteAddress(id: string) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  await fetch(`https://ecommerce.routemisr.com/api/v1/addresses/${id}`, {
    method: "DELETE",
    headers: {
      token: token || "",
    },
  });

  revalidatePath("/profile/addresses");
}

export async function addAddress(formData: FormData) {
  const cookieStore = await cookies();

  const token = cookieStore.get("token")?.value;

  await fetch("https://ecommerce.routemisr.com/api/v1/addresses", {
    method: "POST",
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
  });

  revalidatePath("/profile/addresses");
}


export async function getAddresses() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v1/addresses",
    {
      headers: {
        token: token || "",
      },
      cache: "no-store",
    }
  );

  const data = await res.json();

  return data?.data || [];
}