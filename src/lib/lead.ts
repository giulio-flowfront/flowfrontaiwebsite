"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL } from "./site";

// Same delivery the site has always used: FormSubmit emails each submission to the inbox below.
// The address is allowed in next.config.ts (connect-src). Nothing is ever put in a URL.
const ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

export type LeadState = "idle" | "sending" | "sent" | "failed";

/**
 * Handles one lead form: reads its fields, skips bots that fill the hidden field, and
 * emails the answers. `subject` receives the fields so it can name the business.
 */
export function useLeadForm(subject: (fields: Record<string, string>) => string) {
  const [state, setState] = useState<LeadState>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;

    const fields: Record<string, string> = {};
    for (const [key, value] of new FormData(event.currentTarget)) {
      if (typeof value === "string") fields[key] = value.trim();
    }
    if (fields._gotcha) return; // a person never sees this field
    delete fields._gotcha;

    const payload: Record<string, string> = { ...fields, _subject: subject(fields), _template: "table" };
    if (fields.email) payload._replyto = fields.email;

    setState("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("request_failed");
      const json = (await res.json().catch(() => null)) as { success?: string | boolean } | null;
      if (json && json.success !== undefined && json.success !== "true" && json.success !== true) {
        throw new Error("rejected");
      }
      setState("sent");
    } catch {
      setState("failed");
    }
  }

  return { state, onSubmit };
}
