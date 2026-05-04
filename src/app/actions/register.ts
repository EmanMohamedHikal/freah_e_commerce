"use server";

import { z } from "zod";
import { registerSchema } from "../../../lib/validations/register";

type RegisterFields = z.infer<typeof registerSchema>;

type RegisterErrors = Partial<Record<keyof RegisterFields, string[]>>;

export type RegisterState = {
  error?: RegisterErrors;
  message?: string;
  success?: boolean;
};

export async function registerAction(
  prevState: RegisterState | null,
  formData: FormData,
): Promise<RegisterState> {

  const data: RegisterFields = {
    name: String(formData.get("name") || "").trim(),
    email: String(formData.get("email") || "")
      .toLowerCase()
      .trim(),
    password: String(formData.get("password") || ""),
    rePassword: String(formData.get("rePassword") || ""),
    phone: String(formData.get("phone") || "").trim(),
    terms: formData.get("terms") === "true",
  };


  const parsed = registerSchema.safeParse(data);

  if (!parsed.success) {
    return {
      error: parsed.error.flatten().fieldErrors,
    };
  }
  console.log("SENDING DATA 👉", parsed.data);
  try {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/auth/signup",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(parsed.data),
        cache: "no-store", 
      },
    );

    let result;

    try {
      result = await res.json();
    } catch {
      result = { message: "Invalid JSON response" };
    }

    if (!res.ok) {
      return {
        message: result?.message || "Registration failed",
      };
    }

    //  SUCCESS
    return {
      success: true,
      message: "Account created successfully 🎉",
    };
  } catch (error) {
    return {
      message: "Network error, please try again",
    };
  }
}
