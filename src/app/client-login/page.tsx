import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { SiteFooter, TopBar } from "@/components/front/SiteChrome";
import { CLIENT_LOGIN_HREF, CLIENT_LOGIN_IS_LIVE, CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Client login | FlowFront AI",
  robots: { index: false },
};

// Holding page until the client hub is hosted. Once NEXT_PUBLIC_HUB_URL is set it forwards there.
export default function ClientLoginPage() {
  if (CLIENT_LOGIN_IS_LIVE) redirect(CLIENT_LOGIN_HREF);
  return (
    <div className="fp-site">
      <TopBar />
      <main className="fp-inner-main">
        <div className="fp-notice">
          <h1>Client login is almost here.</h1>
          <p className="fp-body">
            The hub where your staff see and work every call is being set up. Until it opens, email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we will help you directly.
          </p>
          <Link href="/" className="fp-btn fp-btn-blue fp-btn-sm">
            Back to the front page
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
