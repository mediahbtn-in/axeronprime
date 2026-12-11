import { z } from "zod";

export const passwordSchema = z
  .string()
  .min(10, "Use at least 10 characters")
  .max(128)
  .regex(/[a-z]/, "Include a lowercase letter")
  .regex(/[A-Z]/, "Include an uppercase letter")
  .regex(/[0-9]/, "Include a number");

export const registerSchema = z
  .object({
    accountType: z.enum(["demo", "live"]),
    fullName: z.string().trim().min(2, "Enter your full name").max(120),
    email: z.string().trim().toLowerCase().email("Enter a valid email address"),
    phone: z.string().trim().regex(/^\+?[0-9\s\-()]{7,20}$/, "Enter a valid phone number including country code"),
    country: z.string().trim().min(2, "Select your country of residence"),
    password: passwordSchema,
    confirmPassword: z.string(),
    acceptTerms: z.literal(true, { message: "You must accept the Terms & Conditions" }),
    acceptPrivacy: z.literal(true, { message: "You must accept the Privacy Policy" }),
    acceptRisk: z.boolean().optional(),
    website: z.string().max(0).optional(), // honeypot
  })
  .refine((d) => d.password === d.confirmPassword, { path: ["confirmPassword"], message: "Passwords do not match" })
  .refine((d) => d.accountType === "demo" || d.acceptRisk === true, { path: ["acceptRisk"], message: "Please confirm you have read the Risk Disclosure" });

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
});

export const forgotSchema = z.object({ email: z.string().trim().toLowerCase().email("Enter a valid email address") });

export const resetSchema = z
  .object({ password: passwordSchema, confirmPassword: z.string() })
  .refine((d) => d.password === d.confirmPassword, { path: ["confirmPassword"], message: "Passwords do not match" });

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(120),
  email: z.string().trim().email("Enter a valid email address"),
  topic: z.enum(["general", "accounts", "platforms", "funding", "technical", "complaints", "partnerships", "verification"]),
  message: z.string().trim().min(20, "Please provide a little more detail (min. 20 characters)").max(5000),
  website: z.string().max(0).optional(), // honeypot
});

export type FieldErrors = Record<string, string>;

export function flattenErrors(err: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of err.issues) {
    const k = issue.path.join(".") || "form";
    if (!out[k]) out[k] = issue.message;
  }
  return out;
}
