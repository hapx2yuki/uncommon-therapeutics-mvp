import { z } from "zod";

export const contactFormSchema = z.object({
  type: z.enum([
    "partnership",
    "investment",
    "clinical_trial",
    "media",
    "general",
  ]),
  name: z.string().min(1, "Name is required").max(100),
  email: z.string().email("Please enter a valid email address"),
  organization: z.string().max(100).optional(),
  title: z.string().max(100).optional(),
  message: z.string().min(10, "Message must be at least 10 characters").max(5000),
});

export const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
export type NewsletterFormData = z.infer<typeof newsletterSchema>;
