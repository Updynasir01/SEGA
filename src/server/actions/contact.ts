"use server";

import { getDb, isDatabaseConfigured } from "@/lib/db";
import { contactMessages } from "@/lib/db/schema";
import { contactSchema } from "@/lib/validations/contact";

export type ContactActionState = {
  status: "idle" | "success" | "error";
  message: string;
};

export async function submitContactMessage(
  _previousState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
    company: formData.get("company") ?? "",
    startedAt: Number(formData.get("startedAt")),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Please check the form and try again.",
    };
  }

  if (parsed.data.company) {
    return {
      status: "error",
      message: "The message could not be submitted.",
    };
  }

  const elapsedMs = Date.now() - parsed.data.startedAt;

  if (elapsedMs < 2500) {
    return {
      status: "error",
      message: "Please take a moment to review your message before sending.",
    };
  }

  if (!isDatabaseConfigured()) {
    return {
      status: "error",
      message:
        "The contact form is ready, but the database is not configured yet. Add DATABASE_URL to store messages.",
    };
  }

  const db = getDb();

  if (!db) {
    return {
      status: "error",
      message: "The contact service is temporarily unavailable.",
    };
  }

  try {
    await db.insert(contactMessages).values({
      name: parsed.data.name,
      email: parsed.data.email,
      subject: parsed.data.subject,
      message: parsed.data.message,
    });

    return {
      status: "success",
      message: "Thank you. Your message has been received.",
    };
  } catch {
    return {
      status: "error",
      message: "We could not save your message. Please try again shortly.",
    };
  }
}
