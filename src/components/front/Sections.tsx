import type { ReactNode } from "react";
import Image from "next/image";
import { CONTACT_EMAIL, DEMO_CALENDAR_URL } from "@/lib/site";
import { AutomationForm, GetStartedForm } from "./LeadForms";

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
    title: "We answer",
    body: "Your AI receptionist picks up in your business's name. Day or night, weekends and holidays.",
  },
  {
    title: "We write it down",
    body: "Who called, their number and what they need. You also get the recording and every word of the call in writing.",
  },
  {
    title: "You call them back",
    body: "Each call waits in your inbox. One tap says what you did: called back, booked or left a voicemail.",
  },
] as const;

/** What the product does, in three steps, then a one-minute look at the inbox itself. */
export function HowItWorks() {
  return (
    <Row id="how" label="How it works" title="Three things happen when your phone rings">
      <ol className="fp-ledger">
        {steps.map((step, i) => (
          <li key={step.title} className="fp-step">
            <span className="fp-step-num">{i + 1}</span>
            <h3 className="fp-h3">{step.title}</h3>
            <p className="fp-body">{step.body}</p>
          </li>
        ))}
      </ol>

      {/* Wide screens get the 16:9 cut, phones the 9:16 cut; neither downloads until the visitor presses play. */}
      <div className="fp-watch">
        <h3 className="fp-h3">Watch a minute inside the inbox</h3>
        <video
          className="fp-video fp-video-wide"
          controls
          playsInline
          preload="none"
          poster="/videos/hub-showcase-wide.jpg"
          aria-label="One-minute walkthrough of the FlowFront inbox"
        >
          <source src="/videos/hub-showcase-wide.mp4" type="video/mp4" />
        </video>
        <video
          className="fp-video fp-video-tall"
          controls
          playsInline
          preload="none"
          poster="/videos/hub-showcase-tall.jpg"
          aria-label="One-minute walkthrough of the FlowFront inbox"
        >
          <source src="/videos/hub-showcase-tall.mp4" type="video/mp4" />
        </video>
        <p className="fp-small">Every caller shown is made up.</p>
      </div>
    </Row>
  );
}

const setup = [
  {
    who: "You",
    title: "Tell us about your business",
    body: "Your services, your hours and the questions your callers ask.",
  },
  {
    who: "We",
    title: "Build your receptionist",
    body: "It learns your business and answers in your business's name.",
  },
  {
    who: "We",
    title: "Set up your inbox",
    body: "With the kinds of calls your business gets, and a sign-in for each person on your team.",
  },
  {
    who: "You",
    title: "Forward your phone",
    body: "We show you how. You keep your number.",
  },
] as const;

/** Who does what between saying yes and the phone being answered. */
export function SetUp() {
  return (
    <Row
      id="setup"
      label="Getting set up"
      title="We set it up for you"
      rail={<p className="fp-body">You do two small things. We do the rest.</p>}
    >
      <ol className="fp-ledger">
        {setup.map((step) => (
          <li key={step.title} className="fp-step fp-step-who">
            <span className={`fp-who${step.who === "We" ? " fp-who-we" : ""}`}>{step.who}</span>
            <h3 className="fp-h3">{step.title}</h3>
            <p className="fp-body">{step.body}</p>
          </li>
        ))}
      </ol>
      <p className="fp-done">
        <Check />
        <span>
          <strong>Then your phone is answered.</strong> Every call is picked up and written down.
        </span>
      </p>
    </Row>
  );
}

const yours = [
  {
    title: "Your greeting",
    body: "Change the first thing callers hear. Add a line for a snow day and it switches itself off.",
  },
  {
    title: "Your hours and closed days",
    body: "Callers are told when you are open and when you are back.",
  },
  {
    title: "What your receptionist knows",
    body: "Add a service or the answer to a common question. Nothing changes for callers until you publish it, and you can always go back.",
  },
  {
    title: "Your team",
    body: "Each person gets their own sign-in. Add or remove people yourself.",
  },
  {
    title: "Private to you",
    body: "Only your team sees your calls. The inbox keeps a record of who did what.",
  },
  {
    title: "Computer or phone",
    body: "The same inbox at the front desk and in your pocket.",
  },
] as const;

/** What a client can change once they are live. */
export function InCharge() {
  return (
    <Row
      id="yours"
      label="After that"
      title="You are in charge"
      rail={<p className="fp-body">Change things yourself, any time. Or ask us, and we do it for you.</p>}
    >
      <dl className="fp-ledger">
        {yours.map((point) => (
          <div key={point.title} className="fp-ledger-row">
            <dt>{point.title}</dt>
            <dd>{point.body}</dd>
          </div>
        ))}
      </dl>
    </Row>
  );
}

const included = [
  "Your AI receptionist, built for your business",
  "Your inbox, with a sign-in for each person on your team",
  "A summary, the recording and the full written call, every time",
  "Setup done for you",
  "Changes whenever you ask",
] as const;

export function Pricing() {
  return (
    <Row
      id="pricing"
      label="Price"
      title="One price. Everything included."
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
          <a href="#start" className="fp-btn fp-btn-white">
            Get started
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

const questions = [
  {
    q: "Do I keep my phone number?",
    a: "Yes. You forward your business line to your receptionist. Your number stays yours.",
  },
  {
    q: "Can my front desk still answer first?",
    a: "Yes. Your receptionist can take every call, or only the calls nobody picks up. The price is the same.",
  },
  {
    q: "What if it does not know the answer?",
    a: "It does not guess. It takes a message, and your team calls back.",
  },
  {
    q: "Do I have to set anything up?",
    a: "No. We build your receptionist and your inbox for you. You tell us about your business and forward your phone.",
  },
  {
    q: "Can I change things later?",
    a: "Yes. Change your greeting, your hours and what your receptionist knows yourself, or ask us to.",
  },
  {
    q: "Who can see my calls?",
    a: "Only your team. Each person signs in with their own email and password.",
  },
  {
    q: "How do I start?",
    a: "Fill in the short form below. We call you, show you the receptionist with calls like yours, and get you set up.",
  },
] as const;

export function Questions() {
  return (
    <Row id="questions" label="Questions" title="What owners ask first">
      <dl className="fp-ledger">
        {questions.map((item) => (
          <div key={item.q} className="fp-ledger-row fp-qa">
            <dt>{item.q}</dt>
            <dd>{item.a}</dd>
          </div>
        ))}
      </dl>
    </Row>
  );
}

/** Where the rail opens out to the full width of the page: the one form that starts everything. */
export function StartBand() {
  return (
    <section id="start" className="fp-band" aria-labelledby="start-title">
      <div className="fp-band-copy">
        {/* Older links and ads point at #demo. */}
        <span id="demo" aria-hidden="true" />
        <div className="fp-row-head">
          <p className="fp-label">Get started</p>
          <h2 id="start-title" className="fp-h2">
            Tell us four things. We do the rest.
          </h2>
        </div>
        <div className="fp-founder">
          <Image src="/giulio.jpg" alt="Giulio, who runs FlowFront AI" width={64} height={64} />
          <p>
            Hi, I&apos;m Giulio. I run FlowFront AI and I set up every receptionist myself. Questions first?
            Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </div>
      </div>
      <div className="fp-band-action">
        <p>We call you, show you the receptionist with calls like yours, and get you set up.</p>
        <GetStartedForm />
        <p className="fp-band-alt">
          Rather pick a time yourself?{" "}
          <a href={DEMO_CALENDAR_URL} target="_blank" rel="noopener noreferrer">
            Book a 15-minute demo
          </a>
          . It opens our calendar in a new tab.
        </p>
      </div>
    </section>
  );
}
