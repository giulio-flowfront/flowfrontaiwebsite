import Link from "next/link";
import { CLIENT_LOGIN_HREF, CONTACT_EMAIL } from "@/lib/site";

/** Navy top bar for every page except the front page, whose rail carries the logo and menu. */
export function TopBar() {
  return (
    <header className="fp-topbar">
      <div className="fp-topbar-inner">
        <Link href="/" className="fp-logo">
          FlowFront <span>AI</span>
        </Link>
        <nav className="fp-topbar-links" aria-label="Main">
          <Link href="/#how">How it works</Link>
          <Link href="/#pricing">Price</Link>
          <Link href="/#questions">Questions</Link>
          <Link href={CLIENT_LOGIN_HREF}>Client login</Link>
          <Link href="/#start" className="fp-btn fp-btn-white fp-btn-sm">
            Get started
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="fp-footer">
      <div className="fp-footer-inner">
        <div className="fp-footer-top">
          <div className="fp-footer-brand">
            <div className="fp-logo">
              FlowFront <span>AI</span>
            </div>
            <p>An AI receptionist and one inbox for every call, for businesses that book by phone.</p>
          </div>
          <nav className="fp-footer-links" aria-label="Footer">
            <Link href="/#how">How it works</Link>
            <Link href="/#pricing">Price</Link>
            <Link href="/#questions">Questions</Link>
            <Link href="/#start">Get started</Link>
            <Link href={CLIENT_LOGIN_HREF} className="fp-footer-login">
              Client login
            </Link>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </nav>
        </div>
        <div className="fp-footer-bottom">
          <p>© 2026 FlowFront AI · Tampa, FL</p>
          <div className="fp-footer-legal">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
