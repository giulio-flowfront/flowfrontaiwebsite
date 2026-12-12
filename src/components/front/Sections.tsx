import type { ReactNode } from "react";
import { DEMO_CALENDAR_URL } from "@/lib/site";
import { AutomationForm, DemoRequestForm } from "./LeadForms";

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
    body: "An AI receptionist built for your business answers in your business's name, day or night, weekends and holidays. It knows your services, your hours and how you want calls handled.",
  },
  {
    title: "The call is written up",
    body: "The caller's name, callback number and what they need, with a short summary, the recording and the full transcript. Each call is filed under the categories your business uses.",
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
    body: "Each business sees only its own calls. That separation is enforced in the database, not just on the screen.",
  },
  {
    title: "A record of who did what",
    body: "Staff can delete a hang-up or a wrong number. Nothing else about a call can be edited, and the hub keeps who did what and when.",
  },
  {
    title: "A sign-in for each person",
    body: "Everyone on your staff signs in with their own email and password, never one shared login.",
  },
  {
    title: "Front desk or phone",
    body: "The same inbox on the front-desk computer and in your pocket.",
  },
] as const;

/**
 * A one-minute narrated walkthrough of the hub. Wide screens get the 16:9 cut, phones the 9:16 cut;
 * neither downloads until the visitor presses play.
 */
export function ShowcaseVideo() {
  return (
    <Row
      id="watch"
      label="See it in action"
      title="A minute inside the hub"
      rail={
        <p className="fp-body">
          Sign in, open a call that is already written up, record what happened with one tap and find any
          caller. This is the hub your staff work from. Every caller shown is made up.
        </p>
      }
    >
      <video
        className="fp-video fp-video-wide"
        controls
        playsInline
        preload="none"
        poster="/videos/hub-showcase-wide.jpg"
        aria-label="One-minute walkthrough of the FlowFront hub"
      >
        <source src="/videos/hub-showcase-wide.mp4" type="video/mp4" />
      </video>
      <video
        className="fp-video fp-video-tall"
        controls
        playsInline
        preload="none"
        poster="/videos/hub-showcase-tall.jpg"
        aria-label="One-minute walkthrough of the FlowFront hub"
      >
        <source src="/videos/hub-showcase-tall.mp4" type="video/mp4" />
      </video>
    </Row>
  );
}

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

const audiences = [
  {
    name: "Clinics",
    body: "Chiropractic, physical medicine and pain-care offices. New patients, reschedules and records requests land where your front desk expects them.",
  },
  {
    name: "Home services",
    body: "HVAC, plumbing, roofing and landscaping. New jobs and emergencies are taken down while you are on a roof or under a sink.",
  },
  {
    name: "Salons and barbershops",
    body: "Bookings and reschedules are written down while every chair is full, so nobody stops mid-cut to pick up the phone.",
  },
  {
    name: "Med spas",
    body: "Consultation requests and treatment questions are taken down after hours and while your staff are with clients.",
  },
  {
    name: "Auto shops",
    body: "Drop-offs, quotes and \u201cis my car ready\u201d calls are logged while your hands are under a hood.",
  },
  {
    name: "Professional offices",
    body: "Law, accounting and insurance offices. New-client calls and meeting changes are written up for whoever handles them.",
  },
] as const;

export function WhoItsFor() {
  return (
    <Row id="who" label="Who it is for" title="Set up around the calls your business gets">
      <div className="fp-cards fp-cards-compact">
        {audiences.map((a) => (
          <div key={a.name} className="fp-card">
            <h3 className="fp-h3">{a.name}</h3>
            <p className="fp-body">{a.body}</p>
          </div>
        ))}
      </div>
      <p className="fp-cards-note">
        <strong>Don&apos;t see yours?</strong> If your customers call to book, we set the receptionist and the
        categories up around your business. <a href="#demo">Show us on a demo.</a>
      </p>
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

      <AutomationForm />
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
            See it take a call for your business.
          </h2>
        </div>
      </div>
      <div className="fp-band-action">
        <p>
          Book a 15-minute demo and we will walk you through the receptionist and the hub, using calls like
          the ones you get.
        </p>
        <div className="fp-band-pick">
          <a href={DEMO_CALENDAR_URL} target="_blank" rel="noopener noreferrer" className="fp-btn fp-btn-white fp-btn-lg">
            Pick a time
          </a>
          <span>Opens our booking calendar in a new tab.</span>
        </div>
        <div className="fp-band-or">
          <h3>Or have us call you</h3>
          <DemoRequestForm />
        </div>
      </div>
    </section>
  );
}
