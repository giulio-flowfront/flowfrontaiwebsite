"use client";

import { useState } from "react";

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
};

type Office = { id: "clinic" | "trades"; label: string; name: string; calls: readonly SampleCall[] };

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
];

export function HubDemo() {
  const [officeId, setOfficeId] = useState<Office["id"]>("clinic");
  const [openId, setOpenId] = useState<string | null>(null);
  const [marks, setMarks] = useState<Record<string, string>>({});

  const office = OFFICES.find((o) => o.id === officeId) ?? OFFICES[0];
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
        <p className="fp-demo-hint">This is the inbox your staff work from. Click a call to try it.</p>
        <div className="fp-seg" role="group" aria-label="Show sample calls for">
          {OFFICES.map((o) => (
            <button
              key={o.id}
              type="button"
              className="fp-chip-btn"
              aria-pressed={o.id === office.id}
              onClick={() => {
                setOfficeId(o.id);
                setOpenId(null);
              }}
            >
              {o.label}
            </button>
          ))}
        </div>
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
            <p className="fp-detail-summary">{selected.summary}</p>
            <p className="fp-small">Recording and full transcript are one click away in the hub.</p>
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
              In the hub, your name and the time are recorded for you.
            </p>
          </div>
        </div>

        <p className="fp-small">Sample calls. Every caller shown here is made up.</p>
      </div>
    </>
  );
}
