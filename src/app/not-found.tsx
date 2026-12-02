import Link from "next/link";
import { SiteFooter, TopBar } from "@/components/front/SiteChrome";

export default function NotFound() {
  return (
    <div className="fp-site">
      <TopBar />
      <main className="fp-inner-main">
        <div className="fp-notice">
          <h1>That page is not here.</h1>
          <p className="fp-body">It may have moved when we rebuilt the site around the receptionist and the hub.</p>
          <Link href="/" className="fp-btn fp-btn-blue fp-btn-sm">
            Go to the front page
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
