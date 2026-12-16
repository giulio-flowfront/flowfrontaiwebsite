"use client";

import { useEffect, useState } from "react";

/**
 * Phones only: a "Get started" button that stays at the bottom of the screen once the first one has
 * scrolled away, and steps aside when the form itself is on screen.
 */
export function MobileStart() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const first = document.querySelector(".fp-cta-row");
    const form = document.getElementById("start");
    if (!first || !form || typeof IntersectionObserver === "undefined") return;
    const seen = new Map<Element, boolean>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) seen.set(entry.target, entry.isIntersecting);
      setShow(seen.get(first) === false && seen.get(form) === false);
    });
    observer.observe(first);
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="fp-mobile-start" data-show={show} aria-hidden={!show}>
      <a href="#start" className="fp-btn fp-btn-blue" tabIndex={show ? 0 : -1}>
        Get started
      </a>
    </div>
  );
}
