import { z } from "zod";

export const SERVICES = [
  "Brand Identity",
  "Digital & Web",
  "Packaging & Print",
  "Motion & Content",
  "Full launch weave",
  "Not sure yet",
] as const;

export const BUDGETS = ["$0 – $1k", "$1k – $5k", "$5k – $15k", "$15k+"] as const;

export const TIMELINES = [
  "As soon as possible",
  "Within 2–4 weeks",
  "Within 1–2 months",
  "3+ months",
  "Flexible",
] as const;

export const contactInquirySchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100, "Name must be 100 characters or fewer."),
  email: z.string().trim().email("Enter a valid email address.").max(255, "Email must be 255 characters or fewer."),
  company: z.string().trim().max(150, "Company must be 150 characters or fewer."),
  website: z.string().trim().max(500, "Website must be 500 characters or fewer."),
  service: z.enum([...SERVICES] as [typeof SERVICES[number], ...typeof SERVICES[number][]], {
    errorMap: () => ({ message: "Choose a service." }),
  }),
  budget: z.enum([...BUDGETS] as [typeof BUDGETS[number], ...typeof BUDGETS[number][]], {
    errorMap: () => ({ message: "Choose a budget range." }),
  }),
  timeline: z.enum([...TIMELINES] as [typeof TIMELINES[number], ...typeof TIMELINES[number][]], {
    errorMap: () => ({ message: "Choose a timeline." }),
  }),
  project_details: z
    .string()
    .trim()
    .min(1, "Please share a few project details.")
    .max(3000, "Project details must be 3,000 characters or fewer."),
  trap: z.string().max(200).default(""),
});

export type ContactInquiry = z.infer<typeof contactInquirySchema>;