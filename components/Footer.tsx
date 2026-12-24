import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong style={{ color: "var(--text)" }}>SpineWriter</strong> is free software released under the {site.license} license.
        </div>
        <nav className="footer-links" aria-label="Footer">
          <Link href="/docs/">Docs</Link>
          <a href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={site.discord} target="_blank" rel="noopener noreferrer">
            Discord
          </a>
          <a href={site.releases} target="_blank" rel="noopener noreferrer">
            Releases
          </a>
        </nav>
      </div>
    </footer>
  );
}
