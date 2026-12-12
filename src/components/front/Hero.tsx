import Link from "next/link";
import { CLIENT_LOGIN_HREF } from "@/lib/site";
import { HubDemo } from "./HubDemo";

/** The front page's opening screen: the hub's navy rail on the left, a working sample inbox on the right. */
export function Hero() {
  return (
    <div className="fp-hero">
      <header className="fp-rail">
        <div className="fp-rail-top">
          <Link href="/" className="fp-logo">
            FlowFront <span>AI</span>
          </Link>
          <Link href={CLIENT_LOGIN_HREF} className="fp-rail-login">
            Client login
          </Link>
        </div>

        <div className="fp-rail-body">
          <p className="fp-eyebrow">AI receptionist and call hub</p>
          <h1 className="fp-h1">
            <span>Every call</span>
            <span>answered.</span>
            <span className="fp-h1-sky">Every caller</span>
            <span className="fp-h1-sky">written down.</span>
          </h1>
          <p className="fp-lede">
            For any business that books by phone. FlowFront answers day and night, takes down who called
            and what they need, and puts every call in one inbox your staff work from.
          </p>
          <div className="fp-cta-row">
            <a href="#demo" className="fp-btn fp-btn-white">
              Book a demo
            </a>
            <a href="#how" className="fp-text-link">
              See how it works
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" />
              </svg>
            </a>
          </div>
        </div>

        <p className="fp-rail-foot">
          Clinics, home services, salons, med spas, auto shops and professional offices.
        </p>
      </header>

      <div className="fp-stage">
        <div className="fp-stage-inner">
          <nav className="fp-nav" aria-label="Main">
            <a href="#how">How it works</a>
            <a href="#hub">The hub</a>
            <a href="#pricing">Pricing</a>
            <Link href={CLIENT_LOGIN_HREF} className="fp-nav-login">
              Client login
            </Link>
            <a href="#demo" className="fp-btn fp-btn-blue fp-btn-sm">
              Book a demo
            </a>
          </nav>
          <HubDemo />
        </div>
      </div>
    </div>
  );
}
