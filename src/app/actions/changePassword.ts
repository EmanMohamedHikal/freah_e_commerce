"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
type ChangePasswordState = {
  success?: string;
  error?: string;
};

export async function changePassword(
  prevState: ChangePasswordState | null,
  formData: FormData
): Promise<ChangePasswordState> {
  const token = (await cookies()).get("token")?.value;

  if (!token) return { error: "Unauthorized" };

  const currentPassword = formData.get("currentPassword")?.toString();
  const password = formData.get("password")?.toString();
  const rePassword = formData.get("rePassword")?.toString();

  if (password !== rePassword) {
    return { error: "Passwords do not match" };
  }

  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v1/users/changeMyPassword",
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        token,
      },
      body: JSON.stringify({
        currentPassword,
        password,
        rePassword,
      }),
    }
  );

  const data = await res.json();

  if (!res.ok) {
    return {
      error: data?.errors?.msg || data?.message || "Change failed",
    };
  }


  (await cookies()).delete("token");

  redirect("/login");

  return {
    success: "Password updated successfully",
  };
}