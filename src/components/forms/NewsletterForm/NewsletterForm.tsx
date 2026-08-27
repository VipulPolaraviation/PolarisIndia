"use client";

import { useState } from "react";
import { Button, Input, Textarea } from "@/components/ui";
import { CONTACT_ENDPOINT } from "@/lib/constants";
import { validateContact, type ValidationErrors } from "@/lib/validators";
import type { ContactPayload } from "@/types";

interface Values extends ContactPayload {
  phone: string;
}

const EMPTY: Values = { name: "", email: "", phone: "", message: "" };

/**
 * Freighter Operations form: adds a phone field and a terms checkbox on top of
 * the shared contact payload.
 */
export function NewsletterForm({
  submitLabel,
  termsLabel,
}: {
  submitLabel: string;
  termsLabel: string;
}) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [accepted, setAccepted] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const update = (field: keyof Values, value: string) =>
    setValues((current) => ({ ...current, [field]: value }));

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !accepted) return;

    setStatus("sending");
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("Request failed");
      setValues(EMPTY);
      setAccepted(false);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          id="fr-email"
          type="email"
          placeholder="Email *"
          value={values.email}
          error={errors.email}
          onChange={(event) => update("email", event.target.value)}
        />
        <Input
          id="fr-name"
          placeholder="Name *"
          value={values.name}
          error={errors.name}
          onChange={(event) => update("name", event.target.value)}
        />
      </div>

      <Input
        id="fr-phone"
        type="tel"
        placeholder="Phone *"
        value={values.phone}
        onChange={(event) => update("phone", event.target.value)}
      />

      <Textarea
        id="fr-message"
        placeholder="Message *"
        rows={5}
        value={values.message}
        error={errors.message}
        onChange={(event) => update("message", event.target.value)}
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <label className="flex items-center gap-2.5 text-[13px] text-(--text)">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(event) => setAccepted(event.target.checked)}
            className="size-4 rounded border-(--border) accent-(--accent)"
          />
          {termsLabel}
        </label>

        <Button type="submit" disabled={status === "sending" || !accepted}>
          {status === "sending" ? "Sending…" : submitLabel}
        </Button>
      </div>

      {status === "sent" ? (
        <p role="status" className="text-xs text-(--accent)">
          Thanks — your message has been sent.
        </p>
      ) : null}
      {status === "error" ? (
        <p role="alert" className="text-xs text-red-500">
          Something went wrong. Please try again.
        </p>
      ) : null}
    </form>
  );
}
