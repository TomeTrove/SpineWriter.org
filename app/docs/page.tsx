import type { Metadata } from "next";
import Link from "next/link";
import { docs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Documentation",
  description: "Guides for the SpineWriter EPUB editor: the source editor, scripting and AI assistants over MCP.",
};

export default function DocsIndex() {
  return (
    <>
      <h1>Documentation</h1>
      <p className="lede-doc muted" style={{ marginBottom: "2rem" }}>
        Guides for using SpineWriter, from its source editor to scripting and AI assistants.
      </p>
      <div className="grid docs-index" style={{ gridTemplateColumns: "1fr" }}>
        {docs.map((d) => (
          <Link key={d.slug} href={`/docs/${d.slug}/`} className="card">
            <h3>{d.title}</h3>
            <p>{d.summary}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
