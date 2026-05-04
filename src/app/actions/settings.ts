"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
type UpdateProfileState = {
  success?: string;
  error?: string;
};
export async function updateProfile(
  prevState: UpdateProfileState | null,
  formData: FormData,
): Promise<UpdateProfileState> {
  const token = (await cookies()).get("token")?.value;

  if (!token) {
    return { error: "Unauthorized" };
  }

  try {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/users/updateMe/",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          token,
        },
        body: JSON.stringify({
          name: formData.get("name")?.toString().trim(),
          email: formData.get("email")?.toString().trim(),
          phone: formData.get("phone")?.toString().trim(),
        }),
      },
    );

    const data = await res.json();

    if (!res.ok) {
      return {
        error:
          data?.errors?.msg || 
          data?.message ||
          "Update failed",
      };
    }

    revalidatePath("/", "layout"); 
    revalidatePath("/profile/settings"); 

    return {
      success: "Profile updated successfully",
    };
  } catch (error) {
    return {
      error: "Something went wrong",
    };
  }
}
