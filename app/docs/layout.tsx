import DocsNav from "@/components/DocsNav";
import { docs } from "@/lib/site";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container docs-shell">
      <DocsNav
        items={[
          { href: "/docs/", label: "Overview" },
          ...docs.map((d) => ({ href: `/docs/${d.slug}/`, label: d.title })),
        ]}
      />
      <div className="docs-article">{children}</div>
    </div>
  );
}
