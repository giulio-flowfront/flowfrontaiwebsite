import type { ReactNode } from "react";
import { AUTOMATION_HREF, CONTACT_EMAIL, DEMO_HREF } from "@/lib/site";

/**
 * One band of the front page. The navy rail on the left carries the label and title;
 * the content sits beside it on white. On a phone the rail becomes the section's header.
 */
function Row({
  id,
  label,
  title,
  rail,
  children,
}: {
  id: string;
  label: string;
  title: string;
  rail?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="fp-row" aria-labelledby={`${id}-title`}>
      <div className="fp-row-rail">
        <div className="fp-row-head">
          <p className="fp-label">{label}</p>
          <h2 id={`${id}-title`} className="fp-h2">
            {title}
          </h2>
          {rail}
        </div>
      </div>
      <div className="fp-row-main">
        <div className="fp-row-inner">{children}</div>
      </div>
    </section>
  );
}

function Check() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="var(--fp-accent)"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 10.5 8 14.5 16 5.5" />
    </svg>
  );
}

const steps = [
  {
    title: "The receptionist picks up",
    body: "An AI receptionist built for your business answers in your office's name, day or night, weekends and holidays. It knows your services, your hours and how you want calls handled.",
  },
  {
    title: "The call is written up",
    body: "The caller's name, callback number and what they need, with a short summary, the recording and the full transcript. Each call is filed under the categories your office uses.",
  },
  {
    title: "Your staff close it out",
    body: "The call lands in your inbox. One tap records what happened next: called back, booked, left a voicemail. The hub stamps who did it and when.",
  },
] as const;

export function HowItWorks() {
  return (
    <Row id="how" label="How it works" title="What happens when your phone rings">
      <ol className="fp-ledger">
        {steps.map((step, i) => (
          <li key={step.title} className="fp-step">
            <span className="fp-step-num">{i + 1}</span>
            <h3 className="fp-h3">{step.title}</h3>
            <p className="fp-body">{step.body}</p>
          </li>
        ))}
      </ol>
    </Row>
  );
}

const hubPoints = [
  {
    title: "Only we change the setup",
    body: "Categories, statuses and call routing are locked. Staff ask for a change from inside the hub and we make it for them.",
  },
  {
    title: "Your calls stay yours",
    body: "Each office sees only its own calls. That separation is enforced in the database, not just on the screen.",
  },
  {
    title: "Nothing gets deleted",
    body: "A call cannot be removed, and the record of who did what cannot be edited.",
  },
  {
    title: "No passwords to lose",
    body: "Staff sign in with a one-time link sent to their work email.",
  },
  {
    title: "Front desk or phone",
    body: "The same inbox on the office computer and in your pocket.",
  },
] as const;

export function HubSection() {
  return (
    <Row
      id="hub"
      label="The hub"
      title="One inbox. No spreadsheet to break."
      rail={
        <p className="fp-body">
          A call log kept in a shared spreadsheet stops working the day someone renames a tab. The hub is
          built so that cannot happen.
        </p>
      }
    >
      <dl className="fp-ledger">
        {hubPoints.map((point) => (
          <div key={point.title} className="fp-ledger-row">
            <dt>{point.title}</dt>
            <dd>{point.body}</dd>
          </div>
        ))}
      </dl>
    </Row>
  );
}

export function WhoItsFor() {
  return (
    <Row id="who" label="Who it is for" title="Set up around the calls your office gets">
      <div className="fp-cards">
        <div className="fp-card">
          <h3 className="fp-h3">Clinics</h3>
          <p className="fp-body">
            Chiropractic, physical medicine and pain-care offices. New patients, reschedules, and records
            requests from law firms and insurers each land where your front desk expects them.
          </p>
          <ul className="fp-tags" aria-label="Sample categories for a clinic">
            <li>New patient</li>
            <li>Existing patient</li>
            <li>Records / Legal</li>
            <li>Insurance</li>
          </ul>
        </div>
        <div className="fp-card">
          <h3 className="fp-h3">Home services</h3>
          <p className="fp-body">
            HVAC, plumbing, roofing and landscaping. New jobs and emergencies are taken down while you are
            on a roof or under a sink, ready for a callback when you surface.
          </p>
          <ul className="fp-tags" aria-label="Sample categories for a home-service business">
            <li>New job</li>
            <li>Emergency</li>
            <li>Existing customer</li>
            <li>Vendor / Sales</li>
          </ul>
        </div>
      </div>
    </Row>
  );
}

const included = [
  "An AI receptionist built around your services, hours and how you want calls handled",
  "Your own hub, with a sign-in for each person on your staff",
  "A summary, the recording and the full transcript of every call",
  "Changes to your setup made for you whenever you ask",
] as const;

export function Pricing() {
  return (
    <Row
      id="pricing"
      label="Pricing"
      title="One plan. Everything included."
      rail={
        <>
          <p className="fp-price">
            <strong>$400</strong>
            <span>per month</span>
          </p>
          <p className="fp-setup">
            plus <strong>$500</strong> one-time setup
          </p>
          <p className="fp-referral">Referred by a current client? The $500 setup fee is waived.</p>
          <a href="#demo" className="fp-btn fp-btn-white">
            Book a demo
          </a>
        </>
      }
    >
      <ul className="fp-ledger fp-included">
        {included.map((item) => (
          <li key={item}>
            <Check />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* The only mention of custom automation work on the site. Keep it small. */}
      <aside id="automations" className="fp-strip" aria-label="Custom automations">
        <p>
          <strong>Need something else automated?</strong> We still build custom automations. Answer three
          questions and we will tell you if it is a fit.
        </p>
        <a href={AUTOMATION_HREF} className="fp-btn fp-btn-outline fp-btn-sm">
          Answer 3 questions
        </a>
      </aside>
    </Row>
  );
}

/** Where the rail opens out to the full width of the page. */
export function DemoBand() {
  return (
    <section id="demo" className="fp-band" aria-labelledby="demo-title">
      <div className="fp-band-copy">
        <div className="fp-row-head">
          <p className="fp-label">Book a demo</p>
          <h2 id="demo-title" className="fp-h2">
            See it take a call for your office.
          </h2>
        </div>
      </div>
      <div className="fp-band-action">
        <p>
          Book a demo and we will walk you through the receptionist and the hub, using calls like the ones
          you get.
        </p>
        <a href={DEMO_HREF} className="fp-btn fp-btn-white fp-btn-lg">
          Book a demo
        </a>
        <span>Opens an email to {CONTACT_EMAIL}</span>
      </div>
    </section>
  );
}
