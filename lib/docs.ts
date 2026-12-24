import fs from "node:fs";
import path from "node:path";

/** Reads a markdown doc from content/docs at build time. The first H1 is dropped; the page renders its own title. */
export function readDoc(slug: string): string {
  const file = path.join(process.cwd(), "content", "docs", `${slug}.md`);
  const raw = fs.readFileSync(file, "utf8");
  return raw.replace(/^# .*\r?\n+/, "");
}
