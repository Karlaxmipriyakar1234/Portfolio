import { z } from "zod";

export const contactInquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address.")
    .max(160, "Email is too long."),
  service: z
    .string()
    .trim()
    .min(1, "Please select a service or topic.")
    .max(120)
    .default("General Inquiry"),
  budget: z
    .string()
    .trim()
    .max(80)
    .optional()
    .default("Flexible"),
  timeline: z
    .string()
    .trim()
    .max(80)
    .optional()
    .default("Flexible"),
  message: z
    .string()
    .trim()
    .min(10, "Tell me a little more about your project (at least 10 characters).")
    .max(3000, "Message is too long."),
  website: z.string().optional().default("")
});

export const viewEventSchema = z.object({
  path: z.string().trim().min(1).max(160).default("/"),
  projectId: z.string().trim().max(120).optional()
});

export type ContactInquiryInput = z.infer<typeof contactInquirySchema>;
