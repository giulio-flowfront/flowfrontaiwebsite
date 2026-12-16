"use client";

import { useEffect, useState } from "react";
import { businessTypeFromLink, pickBusinessType, usePickedBusinessType, type BusinessTypeId } from "@/lib/business-type";

/**
 * A working sample of the client hub's inbox for the front page.
 * Every caller here is made up. Never put a real call in this file.
 */

type Bucket = "inbox" | "follow_up" | "done";

type SampleCall = {
  id: string;
  time: string;
  caller: string | null;
  number: string;
  category: string;
  summary: string;
  /** What the caller asked to book, when they asked for something: service, then preferred time. */
  wants?: string;
};

type Office = { id: BusinessTypeId; label: string; name: string; calls: readonly SampleCall[] };

/** The order of the buttons, and the one the inbox opens on. A link with ?for= opens on another. */
const ORDER: readonly BusinessTypeId[] = ["trades", "clinic", "salon", "medspa", "auto", "office"];

/** One line under the buttons: who this kind of business is and what the receptionist takes off their hands. */
const BLURBS: Record<BusinessTypeId, string> = {
  trades:
    "HVAC, plumbing, roofing and landscaping. New jobs and emergencies are written down while you are on a roof or under a sink.",
  clinic:
    "Chiropractic, physical medicine and pain-care offices. New patients, reschedules and records requests are written down for your front desk.",
  salon: "Salons and barbershops. Bookings and reschedules are written down while every chair is full.",
  medspa: "Med spas. Consultation requests and treatment questions are written down after hours and while you are with clients.",
  auto: "Auto shops. Drop-offs, quotes and \u201cis my car ready\u201d calls are written down while your hands are under a hood.",
  office: "Law, accounting and insurance offices. New-client calls and meeting changes are written down for whoever handles them.",
};

// Same statuses a new client starts with in the hub.
const STATUSES: readonly { key: string; label: string; bucket: Bucket }[] = [
  { key: "left_voicemail", label: "Left voicemail", bucket: "follow_up" },
  { key: "called_back", label: "Called back", bucket: "done" },
  { key: "booked", label: "Booked", bucket: "done" },
  { key: "resolved", label: "Resolved", bucket: "done" },
  { key: "no_action", label: "No action needed", bucket: "done" },
];

const OFFICES: readonly Office[] = [
  {
    id: "clinic",
    label: "Clinic",
    name: "Sample Chiropractic",
    calls: [
      {
        id: "c1",
        time: "2:41 PM",
        caller: "Jordan Sample",
        number: "(555) 555-0142",
        category: "New patient",
        summary:
          "Was in a car accident last week and wants the earliest new-patient appointment. Prefers mornings. Left a callback number and date of birth.",
        wants: "New-patient visit · Mornings",
      },
      {
        id: "c2",
        time: "1:58 PM",
        caller: "Casey Example",
        number: "(555) 555-0177",
        category: "Records / Legal",
        summary: "Calling from Example Law Group to request medical and billing records for a shared client.",
      },
      {
        id: "c3",
        time: "12:20 PM",
        caller: "Riley Placeholder",
        number: "(555) 555-0119",
        category: "Existing patient",
        summary: "Needs to move Thursday's adjustment to next week. Any afternoon works.",
      },
      {
        id: "c4",
        time: "11:07 AM",
        caller: "Morgan Demo",
        number: "(555) 555-0163",
        category: "Insurance",
        summary: "Adjuster from Example Mutual asking for total visits to date on a no-fault claim.",
      },
      {
        id: "c5",
        time: "9:02 AM",
        caller: null,
        number: "(555) 555-0190",
        category: "Hang-up",
        summary: "Hung up right after the greeting. Nothing was said.",
      },
    ],
  },
  {
    id: "trades",
    label: "Home services",
    name: "Sample Plumbing & Heating",
    calls: [
      {
        id: "t1",
        time: "7:12 PM",
        caller: "Jamie Sample",
        number: "(555) 555-0131",
        category: "Emergency",
        summary:
          "Water heater is leaking into the garage. Already shut the valve off. Wants someone out tonight if possible.",
      },
      {
        id: "t2",
        time: "3:40 PM",
        caller: "Avery Example",
        number: "(555) 555-0158",
        category: "New job",
        summary: "Wants an estimate to replace a 15-year-old furnace before winter. Home most weekdays after 3.",
        wants: "Furnace estimate · Weekdays after 3",
      },
      {
        id: "t3",
        time: "1:15 PM",
        caller: "Drew Placeholder",
        number: "(555) 555-0124",
        category: "Existing customer",
        summary: "Asking what time the tech arrives for tomorrow's drain cleaning and whether to move the car.",
      },
      {
        id: "t4",
        time: "10:48 AM",
        caller: "Sam Demo",
        number: "(555) 555-0186",
        category: "Vendor / Sales",
        summary: "Sales rep from Example Supply offering a parts catalog. Nothing requested.",
      },
      {
        id: "t5",
        time: "8:05 AM",
        caller: null,
        number: "(555) 555-0109",
        category: "Hang-up",
        summary: "Hung up right after the greeting. Nothing was said.",
      },
    ],
  },
  {
    id: "salon",
    label: "Salon",
    name: "Sample Salon & Barber",
    calls: [
      {
        id: "s1",
        time: "4:26 PM",
        caller: "Quinn Sample",
        number: "(555) 555-0147",
        category: "Booking",
        summary: "New customer. Wants a cut and color on Saturday morning with whoever is free.",
        wants: "Cut and color · Saturday morning",
      },
      {
        id: "s2",
        time: "2:10 PM",
        caller: "Parker Example",
        number: "(555) 555-0172",
        category: "Reschedule / Cancel",
        summary: "Needs to move Thursday's gel manicure to next week. Any day after 4 works.",
        wants: "Gel manicure · Next week, after 4",
      },
      {
        id: "s3",
        time: "12:45 PM",
        caller: "Reese Placeholder",
        number: "(555) 555-0115",
        category: "Pricing question",
        summary: "Asked what hair and makeup for a bridal party of five would cost in June, and whether you travel.",
      },
      {
        id: "s4",
        time: "10:30 AM",
        caller: "Blake Demo",
        number: "(555) 555-0168",
        category: "Existing customer",
        summary: "Left a jacket at the salon yesterday afternoon. Asked for it to be held at the front desk.",
      },
      {
        id: "s5",
        time: "9:14 AM",
        caller: null,
        number: "(555) 555-0193",
        category: "Hang-up",
        summary: "Hung up right after the greeting. Nothing was said.",
      },
    ],
  },
  {
    id: "medspa",
    label: "Med spa",
    name: "Sample Med Spa",
    calls: [
      {
        id: "m1",
        time: "6:52 PM",
        caller: "Harper Sample",
        number: "(555) 555-0136",
        category: "New customer",
        summary: "Asking about laser hair removal and wants a consultation first. Weekdays after 5 are best.",
        wants: "Consultation · Weekdays after 5",
      },
      {
        id: "m2",
        time: "3:05 PM",
        caller: "Rowan Example",
        number: "(555) 555-0154",
        category: "Booking",
        summary: "Regular client booking a facial for Friday at lunch. Same provider as last time if possible.",
        wants: "Facial · Friday around noon",
      },
      {
        id: "m3",
        time: "1:22 PM",
        caller: "Emerson Placeholder",
        number: "(555) 555-0128",
        category: "Pricing question",
        summary: "Asked what a package of three treatments costs and whether there is a membership.",
      },
      {
        id: "m4",
        time: "11:40 AM",
        caller: "Finley Demo",
        number: "(555) 555-0181",
        category: "Existing customer",
        summary: "Running 15 minutes late for a 12:00 appointment. Asked to keep the slot.",
      },
      {
        id: "m5",
        time: "9:31 AM",
        caller: null,
        number: "(555) 555-0104",
        category: "Hang-up",
        summary: "Hung up right after the greeting. Nothing was said.",
      },
    ],
  },
  {
    id: "auto",
    label: "Auto shop",
    name: "Sample Auto Repair",
    calls: [
      {
        id: "a1",
        time: "5:18 PM",
        caller: "Dakota Sample",
        number: "(555) 555-0139",
        category: "Booking",
        summary: "Brakes are grinding on a 2016 SUV. Wants it looked at tomorrow morning and will need a ride to work.",
        wants: "Brake check · Tomorrow morning",
      },
      {
        id: "a2",
        time: "2:47 PM",
        caller: "Skyler Example",
        number: "(555) 555-0162",
        category: "New customer",
        summary: "Needs a state inspection before the end of the month. Asked about Saturday hours.",
        wants: "State inspection · A Saturday",
      },
      {
        id: "a3",
        time: "12:05 PM",
        caller: "Hayden Placeholder",
        number: "(555) 555-0117",
        category: "Existing customer",
        summary: "Asking whether the sedan dropped off this morning is ready for pickup.",
      },
      {
        id: "a4",
        time: "10:12 AM",
        caller: "Kendall Demo",
        number: "(555) 555-0185",
        category: "Pricing question",
        summary: "Wants a quote for four all-season tires, installed, and how long it would take.",
      },
      {
        id: "a5",
        time: "8:20 AM",
        caller: null,
        number: "(555) 555-0101",
        category: "Hang-up",
        summary: "Hung up right after the greeting. Nothing was said.",
      },
    ],
  },
  {
    id: "office",
    label: "Office",
    name: "Sample Law Office",
    calls: [
      {
        id: "o1",
        time: "4:02 PM",
        caller: "Marlowe Sample",
        number: "(555) 555-0133",
        category: "New client",
        summary: "Wants a consultation about a dispute with a landlord over a lease. Free Tuesday or Wednesday afternoon.",
        wants: "Consultation · Tue or Wed afternoon",
      },
      {
        id: "o2",
        time: "1:36 PM",
        caller: "Sawyer Example",
        number: "(555) 555-0156",
        category: "Existing client",
        summary: "Asking whether the documents sent last week arrived and what the next step is.",
      },
      {
        id: "o3",
        time: "11:50 AM",
        caller: "Ellis Placeholder",
        number: "(555) 555-0121",
        category: "Booking",
        summary: "Wants to change Friday's 10:00 meeting to a phone call at the same time.",
        wants: "Phone call · Friday at 10:00",
      },
      {
        id: "o4",
        time: "10:03 AM",
        caller: "Tatum Demo",
        number: "(555) 555-0178",
        category: "Vendor / Sales",
        summary: "Sales rep from Example Reporting offering court-reporter rates. Nothing requested.",
      },
      {
        id: "o5",
        time: "8:44 AM",
        caller: null,
        number: "(555) 555-0106",
        category: "Hang-up",
        summary: "Hung up right after the greeting. Nothing was said.",
      },
    ],
  },
];

export function HubDemo() {
  const picked = usePickedBusinessType();
  const [openId, setOpenId] = useState<string | null>(null);
  const [marks, setMarks] = useState<Record<string, string>>({});

  // A link such as /?for=clinic opens on that kind of business. Read after the page loads, so the
  // page itself can stay a plain file that is the same for every visitor.
  useEffect(() => {
    const fromLink = businessTypeFromLink(window.location.search);
    if (fromLink) pickBusinessType(fromLink);
  }, []);

  const offices = ORDER.map((id) => OFFICES.find((o) => o.id === id)).filter((o): o is Office => Boolean(o));
  const office = offices.find((o) => o.id === picked) ?? offices[0];
  const selected = office.calls.find((c) => c.id === openId) ?? office.calls[0];
  const statusOf = (id: string) => STATUSES.find((s) => s.key === marks[id]);
  const selectedStatus = statusOf(selected.id);
  const waiting = office.calls.filter((c) => !marks[c.id]).length;

  function mark(key: string) {
    setMarks((prev) => {
      const next = { ...prev };
      if (next[selected.id] === key) delete next[selected.id];
      else next[selected.id] = key;
      return next;
    });
  }

  return (
    <>
      <div className="fp-demo-bar">
        <p className="fp-demo-hint">
          <strong>Try it.</strong> This is the inbox your team will use. Pick your kind of business, then tap a call.
        </p>
        <div className="fp-seg" role="group" aria-label="Show sample calls for">
          {offices.map((o) => (
            <button
              key={o.id}
              type="button"
              className="fp-chip-btn"
              aria-pressed={o.id === office.id}
              onClick={() => {
                pickBusinessType(o.id);
                setOpenId(null);
              }}
            >
              {o.label}
            </button>
          ))}
        </div>
        <p className="fp-demo-blurb" aria-live="polite">
          {BLURBS[office.id]}
        </p>
      </div>

      <div className="fp-inbox">
        <div className="fp-inbox-head">
          <div className="fp-inbox-title">
            <strong>Inbox</strong>
            <span aria-live="polite">{waiting === 0 ? "All caught up" : `${waiting} waiting`}</span>
          </div>
          <div className="fp-inbox-office">{office.name}</div>
        </div>

        <div className="fp-table">
          <div className="fp-thead" aria-hidden="true">
            <div>Time</div>
            <div>Caller</div>
            <div className="fp-col-wide">Category</div>
            <div className="fp-col-wide fp-col-sum">What they needed</div>
            <div>Status</div>
          </div>
          {office.calls.map((call) => {
            const status = statusOf(call.id);
            return (
              <button
                key={call.id}
                type="button"
                className="fp-row-btn"
                aria-pressed={call.id === selected.id}
                onClick={() => setOpenId(call.id)}
              >
                <span className="fp-cell fp-cell-time">{call.time}</span>
                <span className={`fp-cell fp-cell-caller${call.caller ? "" : " is-unnamed"}`}>
                  {call.caller ?? "No name given"}
                </span>
                <span className="fp-cell fp-col-wide">{call.category}</span>
                <span className="fp-cell fp-col-wide fp-col-sum">{call.summary}</span>
                <span className={`fp-pill fp-pill-${status?.bucket ?? "inbox"}`}>{status?.label ?? "New"}</span>
              </button>
            );
          })}
        </div>

        <div className="fp-detail">
          <div className="fp-detail-main">
            <div className="fp-detail-name">
              <strong>{selected.caller ?? "No name given"}</strong>
              <span>
                {selected.number} · {selected.category}
              </span>
            </div>
            {selected.wants ? (
              <p className="fp-detail-wants">
                <span>Wants booked</span>
                {selected.wants}
              </p>
            ) : null}
            <p className="fp-detail-summary">{selected.summary}</p>
            <p className="fp-small">The recording and every word of the call are one tap away.</p>
          </div>
          <div className="fp-detail-actions">
            <h3>What happened next?</h3>
            <div className="fp-action-row">
              {STATUSES.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  className="fp-chip-btn"
                  aria-pressed={selectedStatus?.key === s.key}
                  onClick={() => mark(s.key)}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <p className="fp-small" aria-live="polite">
              {selectedStatus ? `Marked ${selectedStatus.label}. ` : "One tap. "}
              Your name and the time are saved for you.
            </p>
          </div>
        </div>

        <p className="fp-small">Sample calls. Every caller shown here is made up.</p>
      </div>
    </>
  );
}
