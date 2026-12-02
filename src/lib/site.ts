/** Where the site's main actions point. One place to change them. */

export const CONTACT_EMAIL = "info@flowfrontai.com";

/** Where the site's forms are delivered. CONTACT_EMAIL is copied on each one. */
export const LEAD_INBOX = "giulio@flowfrontai.com";

/** The 15-minute "FlowFront AI Demo" event on Cal.com. */
export const DEMO_CALENDAR_URL = "https://cal.com/giulio-caruso-qpuxt5/flowfront-demo";

/**
 * Client login. Set NEXT_PUBLIC_HUB_URL (for example https://app.flowfrontai.com) once the
 * client hub is hosted and every "Client login" link goes to its sign-in page.
 * Until then the links go to a short holding page.
 */
const hubUrl = process.env.NEXT_PUBLIC_HUB_URL?.replace(/\/+$/, "");
export const CLIENT_LOGIN_HREF = hubUrl ? `${hubUrl}/login` : "/client-login";
export const CLIENT_LOGIN_IS_LIVE = Boolean(hubUrl);
