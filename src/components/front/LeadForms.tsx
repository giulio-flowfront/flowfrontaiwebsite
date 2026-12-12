"use client";

import { useState } from "react";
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

/** "Have us call you" in the demo band. The calendar button beside it is the faster path. */
export function DemoRequestForm() {
  const { state, onSubmit } = useLeadForm((f) => `Demo request: ${f.business || "new lead"}`);

  if (state === "sent") {
    return (
      <div className="fp-form-done" role="status">
        <strong>Got it. We will call you to set up your demo.</strong>
        <p>
          Want to lock in a time now?{" "}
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
          <label htmlFor="demo-name">Your name</label>
          <input id="demo-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className="fp-field">
          <label htmlFor="demo-business">Business name</label>
          <input id="demo-business" name="business" type="text" autoComplete="organization" required />
        </div>
        <div className="fp-field">
          <label htmlFor="demo-phone">Phone number</label>
          <input id="demo-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required />
        </div>
        <div className="fp-field">
          <label htmlFor="demo-email">
            Email <span>(optional)</span>
          </label>
          <input id="demo-email" name="email" type="email" autoComplete="email" />
        </div>
        <div className="fp-field">
          <label htmlFor="demo-type">Type of business</label>
          <select id="demo-type" name="business_type" defaultValue="" required>
            <option value="" disabled>
              Choose one
            </option>
            <option>Clinic</option>
            <option>Home services</option>
            <option>Salon or barbershop</option>
            <option>Med spa</option>
            <option>Auto shop</option>
            <option>Professional office</option>
            <option>Something else</option>
          </select>
        </div>
      </div>
      {state === "failed" ? <Failed /> : null}
      <button type="submit" className="fp-btn fp-btn-ghost" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Request a call"}
      </button>
    </form>
  );
}

/** The one small mention of custom automation work: a line of text that opens three questions. */
export function AutomationForm() {
  const [open, setOpen] = useState(false);
  const { state, onSubmit } = useLeadForm(() => "Automation request");

  function openForm() {
    // The sections share one height so the rail markers stay evenly spaced. Opening this form
    // makes its section taller; pin the others at their current height first so nothing above
    // or below jumps.
    const rows = document.querySelector<HTMLElement>(".fp-rows");
    const first = rows?.firstElementChild;
    if (rows && first && getComputedStyle(rows).display === "grid") {
      rows.style.setProperty("--fp-row-min", `${first.getBoundingClientRect().height}px`);
      rows.dataset.pinned = "true";
    }
    setOpen(true);
  }

  return (
    <aside id="automations" className="fp-strip" aria-label="Custom automations">
      <div className="fp-strip-top">
        <p>
          <strong>Need something else automated?</strong> We still build custom automations. Answer three
          questions and we will tell you if it is a fit.
        </p>
        {!open && state !== "sent" ? (
          <button type="button" className="fp-btn fp-btn-outline fp-btn-sm" onClick={openForm}>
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
