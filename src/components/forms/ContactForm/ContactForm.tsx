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
  const [failure, setFailure] = useState<string | null>(null);
  const [botField, setBotField] = useState("");

  const update = (field: keyof ContactPayload, value: string) =>
    setValues((current) => ({ ...current, [field]: value }));

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    setFailure(null);
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, botField }),
      });

      const body = (await response.json().catch(() => ({}))) as {
        errors?: ValidationErrors;
        error?: string;
      };

      if (response.status === 422 && body.errors) {
        setErrors(body.errors);
        setStatus("idle");
        return;
      }

      if (!response.ok) {
        // The route sends a visitor-safe sentence; anything else is a fallback.
        setFailure(body.error ?? "We could not send your message. Please try again.");
        setStatus("error");
        return;
      }

      setValues(EMPTY);
      setStatus("sent");
    } catch {
      setFailure("Network error — please check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className={cn("relative space-y-4", className)}>
      {/* Honeypot: hidden from people, tempting to bots. Submissions that fill
          it in are accepted and discarded server-side. */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-bot">Leave this field empty</label>
        <input
          id="contact-bot"
          name="botField"
          tabIndex={-1}
          autoComplete="off"
          value={botField}
          onChange={(event) => setBotField(event.target.value)}
        />
      </div>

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
        /* prev: text-xs */ <p role="status" className="text-sm text-(--accent)">
          Thanks — your message has been sent.
        </p>
      ) : null}
      {status === "error" ? (
        /* prev: text-xs; colour unchanged */ <p role="alert" className="text-sm text-red-500">
          {failure}
        </p>
      ) : null}
    </form>
  );
}
