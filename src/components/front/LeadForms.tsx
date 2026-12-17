"use client";

import { useState } from "react";
import { usePickedBusinessType, type BusinessTypeId } from "@/lib/business-type";
import { useLeadForm } from "@/lib/lead";
import { CONTACT_EMAIL, DEMO_CALENDAR_URL } from "@/lib/site";

/** Hidden from people and screen readers; bots fill it in and are dropped. */
function Honeypot() {
  // a checkbox, because browsers auto-fill text boxes but never tick a box on their own
  return <input type="checkbox" name="_gotcha" value="1" tabIndex={-1} aria-hidden="true" className="fp-hp" />;
}

function Failed() {
  return (
    <p className="fp-form-error" role="alert">
      That did not send. Please try again, or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
    </p>
  );
}

const BUSINESS_TYPES = [
  "Home services",
  "Clinic",
  "Salon or barbershop",
  "Med spa",
  "Auto shop",
  "Professional office",
  "Something else",
] as const;

/** The option that matches each button in the sample inbox. */
const TYPE_FOR: Record<BusinessTypeId, (typeof BUSINESS_TYPES)[number]> = {
  trades: "Home services",
  clinic: "Clinic",
  salon: "Salon or barbershop",
  medspa: "Med spa",
  auto: "Auto shop",
  office: "Professional office",
};

/**
 * The one form that starts everything. If the visitor picked a kind of business in the sample
 * inbox, the form already has it; they can still change it.
 */
export function GetStartedForm() {
  const { state, onSubmit } = useLeadForm((f) => `Get started: ${f.business || "new lead"}`);
  const picked = usePickedBusinessType();
  const [chosen, setChosen] = useState<string | null>(null);
  const businessType = chosen ?? (picked ? TYPE_FOR[picked] : "");

  if (state === "sent") {
    return (
      <div className="fp-form-done" role="status">
        <strong>Got it. We will call you.</strong>
        <ol>
          <li>We show you the receptionist with calls like yours.</li>
          <li>You tell us about your business.</li>
          <li>We set everything up.</li>
        </ol>
        <p>
          Want to pick the time yourself?{" "}
          <a href={DEMO_CALENDAR_URL} target="_blank" rel="noopener noreferrer">
            Open the calendar
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form className="fp-form" onSubmit={onSubmit}>
      <Honeypot />
      <div className="fp-form-grid">
        <div className="fp-field">
          <label htmlFor="start-name">Your name</label>
          <input id="start-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className="fp-field">
          <label htmlFor="start-business">Business name</label>
          <input id="start-business" name="business" type="text" autoComplete="organization" required />
        </div>
        <div className="fp-field">
          <label htmlFor="start-phone">Phone number</label>
          <input id="start-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required />
        </div>
        <div className="fp-field">
          <label htmlFor="start-type">Kind of business</label>
          <select id="start-type" name="business_type" value={businessType} onChange={(e) => setChosen(e.target.value)} required>
            <option value="" disabled>
              Choose one
            </option>
            {BUSINESS_TYPES.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </div>
        <div className="fp-field">
          <label htmlFor="start-email">
            Email <span>(optional)</span>
          </label>
          <input id="start-email" name="email" type="email" autoComplete="email" />
        </div>
      </div>
      {state === "failed" ? <Failed /> : null}
      <button type="submit" className="fp-btn fp-btn-white fp-btn-lg" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Get started"}
      </button>
    </form>
  );
}

/** The one small mention of custom automation work: a line of text that opens three questions. */
export function AutomationForm() {
  const [open, setOpen] = useState(false);
  const { state, onSubmit } = useLeadForm(() => "Automation request");

  return (
    <aside id="automations" className="fp-strip" aria-label="Custom automations">
      <div className="fp-strip-top">
        <p>
          <strong>Need something else automated?</strong> We still build custom automations. Answer three
          questions and we will tell you if it is a fit.
        </p>
        {!open && state !== "sent" ? (
          <button type="button" className="fp-btn fp-btn-outline fp-btn-sm" onClick={() => setOpen(true)}>
            Answer 3 questions
          </button>
        ) : null}
      </div>

      {state === "sent" ? (
        <p className="fp-strip-done" role="status">
          Thanks. We will read it and reply by email.
        </p>
      ) : open ? (
        <form className="fp-form fp-form-light" onSubmit={onSubmit}>
          <Honeypot />
          <div className="fp-field">
            <label htmlFor="auto-what">1. What do you want automated?</label>
            <textarea id="auto-what" name="what_to_automate" rows={3} required autoFocus />
          </div>
          <div className="fp-form-grid">
            <div className="fp-field">
              <label htmlFor="auto-tools">2. Which tools does it touch today?</label>
              <input id="auto-tools" name="tools_today" type="text" placeholder="QuickBooks, Google Calendar…" required />
            </div>
            <div className="fp-field">
              <label htmlFor="auto-email">3. Where should we reply?</label>
              <input id="auto-email" name="email" type="email" autoComplete="email" placeholder="you@yourbusiness.com" required />
            </div>
          </div>
          {state === "failed" ? <Failed /> : null}
          <button type="submit" className="fp-btn fp-btn-blue fp-btn-sm" disabled={state === "sending"}>
            {state === "sending" ? "Sending…" : "Send"}
          </button>
        </form>
      ) : null}
    </aside>
  );
}
