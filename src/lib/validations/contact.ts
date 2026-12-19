import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z.email("Please enter a valid email address."),
  subject: z
    .string()
    .trim()
    .min(4, "Please enter a subject.")
    .max(150, "Subject must be 150 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(20, "Please write a message of at least 20 characters.")
    .max(4000, "Message must be 4,000 characters or fewer."),
  company: z.string().max(0, "Invalid submission.").optional().or(z.literal("")),
  startedAt: z.number().int().positive(),
});

export const contactFormSchema = contactSchema;

export type ContactInput = z.infer<typeof contactSchema>;
