/** Where the site's main actions point. One place to change them. */

export const CONTACT_EMAIL = "info@flowfrontai.com";

/** Where the site's forms are delivered. CONTACT_EMAIL is copied on each one. */
export const LEAD_INBOX = "giulio@flowfrontai.com";

/** The 15-minute "FlowFront AI Demo" event on Cal.com. */
export const DEMO_CALENDAR_URL = "https://cal.com/giulio-caruso-qpuxt5/flowfront-demo";

/**
 * Client login: the hub's sign-in page. The hub runs on Google Cloud; this is its address until
 * app.flowfrontai.com is set up. NEXT_PUBLIC_HUB_URL overrides it without a code change.
 */
const hubUrl = (process.env.NEXT_PUBLIC_HUB_URL || "https://hub-880871910263.us-east1.run.app").replace(/\/+$/, "");
export const CLIENT_LOGIN_HREF = `${hubUrl}/login`;
export const CLIENT_LOGIN_IS_LIVE = true;
