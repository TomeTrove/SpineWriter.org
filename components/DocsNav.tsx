"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Item = { href: string; label: string };

function normalise(path: string) {
  return path.replace(/\/+$/, "") || "/";
}

export default function DocsNav({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const current = normalise(pathname);
  const currentItem = items.find((i) => normalise(i.href) === current) ?? items[0];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <aside className="docs-nav" aria-label="Documentation">
      <button
        type="button"
        className="docs-nav-toggle"
        aria-expanded={open}
        aria-controls="docs-list"
        onClick={() => setOpen((v) => !v)}
      >
        <span>{currentItem.label}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {/* Clicking a link closes the mobile list; on desktop the list is always visible. */}
      <ul id="docs-list" className={`docs-list${open ? " open" : ""}`} onClick={() => setOpen(false)}>
        {items.map((item) => {
          const active = normalise(item.href) === current;
          return (
            <li key={item.href}>
              <Link href={item.href} aria-current={active ? "page" : undefined}>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
