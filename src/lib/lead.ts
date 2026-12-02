"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL, LEAD_INBOX } from "./site";

// FormSubmit emails each submission to LEAD_INBOX and copies CONTACT_EMAIL. The first submission
// to a new address makes FormSubmit send that address a one-time "activate" email; nothing is
// delivered until the link in it is clicked. Nothing is ever put in a URL.
const ENDPOINT = `https://formsubmit.co/ajax/${LEAD_INBOX}`;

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
    // A person never sees this box. If it is ticked, do not send, but say so: a real visitor
    // who somehow tripped it is told to email instead of being left thinking it went through.
    if (fields._gotcha) {
      setState("failed");
      return;
    }

    const payload: Record<string, string> = { ...fields, _subject: subject(fields), _template: "table", _cc: CONTACT_EMAIL };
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
