"use server";

import { cookies } from "next/headers";
import { loginSchema } from "../../../lib/validations/auth";

type LoginState = {
  error?: {
    email?: string[];
    password?: string[];
  };
  message?: string;
  success?: boolean;
  redirect?: string;
};

export async function loginAction(
  prevState: LoginState | null,
  formData: FormData
): Promise<LoginState> {
  const redirectTo = (formData.get("redirect") as string) || "/";

  const data = {
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const parsed = loginSchema.safeParse(data);

  if (!parsed.success) {
    return {
      error: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/auth/signin",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      }
    );

    const result = await res.json();

    if (!res.ok) {
      return { message: result.message };
    }

    const cookieStore = await cookies();

    // token
    cookieStore.set("token", result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
        maxAge: 60 * 60 * 24 * 7, 

    });

  

    return {
      success: true,
      redirect: redirectTo,
    };
  } catch {
    return { message: "Something went wrong" };
  }
}