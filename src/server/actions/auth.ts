"use server";

import { registerSchema, signInSchema } from "@/lib/validations/auth";

export type AuthActionState = {
  status: "idle" | "success" | "error";
  message: string;
};

export async function prepareSignIn(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Please check your details.",
    };
  }

  return {
    status: "error",
    message:
      "Sign-in is prepared for Auth.js, but account access will be enabled in the next development phase.",
  };
}

export async function prepareRegister(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = registerSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Please check your details.",
    };
  }

  return {
    status: "error",
    message:
      "Registration is prepared, but new accounts will be enabled in the next development phase.",
  };
}
