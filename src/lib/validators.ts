import type { ContactPayload } from "@/types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ValidationErrors = Partial<Record<keyof ContactPayload, string>>;

export function validateContact(payload: Partial<ContactPayload>): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!payload.name?.trim()) errors.name = "Name is required.";
  if (!payload.email?.trim()) errors.email = "Email is required.";
  else if (!EMAIL_PATTERN.test(payload.email)) errors.email = "Enter a valid email.";
  if (!payload.message?.trim()) errors.message = "Message is required.";
  return errors;
}
