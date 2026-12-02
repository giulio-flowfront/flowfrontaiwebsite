/**
 * Where the site's main actions point. One place to change them.
 *
 * Booking, the client login and the automation form are not built yet, so for now
 * the two requests open a pre-filled email and the login goes to a holding page.
 */

export const CONTACT_EMAIL = "info@flowfrontai.com";

function mailto(subject: string, body: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** TODO: replace with the demo booking page once it exists. */
export const DEMO_HREF = mailto(
  "FlowFront demo",
  ["I'd like to book a demo.", "", "Business name:", "Best phone number:", "Good days and times:"].join("\n"),
);

/** TODO: replace with the automation request form once it exists. */
export const AUTOMATION_HREF = mailto(
  "Automation request",
  [
    "1. What do you want automated?",
    "",
    "",
    "2. Which tools does it touch today?",
    "",
    "",
    "3. Best phone number or email to reach you:",
    "",
  ].join("\n"),
);

/** TODO: point at the client hub once it is hosted. */
export const CLIENT_LOGIN_HREF = "/client-login";
