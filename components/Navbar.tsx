"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import { site } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link href="/" className="brand" aria-label="SpineWriter home">
          <Image src="/brand/icon-mark.svg" alt="" width={28} height={28} unoptimized />
          SpineWriter
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>

        {/* Clicking any link in the panel bubbles here and closes the mobile menu. */}
        <nav
          id="site-nav"
          className={`nav-links${open ? " open" : ""}`}
          aria-label="Primary"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          <Link href="/docs/" className="nav-link">
            Docs
          </Link>
          <a href={site.github} className="nav-link" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={site.discord} className="nav-link" target="_blank" rel="noopener noreferrer">
            Discord
          </a>
          <div className="nav-actions">
            <ThemeToggle />
            <a href={site.releases} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
              Download
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
