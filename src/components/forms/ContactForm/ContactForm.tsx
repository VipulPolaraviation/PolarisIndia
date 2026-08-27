"use client";

import { useState } from "react";
import { Button, Icon, Input, Textarea } from "@/components/ui";
import { CONTACT_ENDPOINT } from "@/lib/constants";
import { validateContact, type ValidationErrors } from "@/lib/validators";
import { cn } from "@/lib/utils";
import type { ContactPayload } from "@/types";

const EMPTY: ContactPayload = { name: "", email: "", message: "" };

export function ContactForm({
  className,
  messageRows = 4,
}: {
  className?: string;
  messageRows?: number;
}) {
  const [values, setValues] = useState<ContactPayload>(EMPTY);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const update = (field: keyof ContactPayload, value: string) =>
    setValues((current) => ({ ...current, [field]: value }));

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("Request failed");
      setValues(EMPTY);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className={cn("space-y-4", className)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          id="contact-email"
          name="email"
          type="email"
          placeholder="Email"
          value={values.email}
          error={errors.email}
          onChange={(event) => update("email", event.target.value)}
        />
        <Input
          id="contact-name"
          name="name"
          placeholder="Name"
          value={values.name}
          error={errors.name}
          onChange={(event) => update("name", event.target.value)}
        />
      </div>

      <Textarea
        id="contact-message"
        name="message"
        placeholder="Message"
        rows={messageRows}
        value={values.message}
        error={errors.message}
        onChange={(event) => update("message", event.target.value)}
      />

      <Button
        type="submit"
        disabled={status === "sending"}
        className="w-full justify-between"
        iconRight={<Icon name="send" size={16} />}
      >
        {status === "sending" ? "Sending…" : "Send Message"}
      </Button>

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
