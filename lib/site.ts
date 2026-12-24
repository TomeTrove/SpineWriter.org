export const site = {
  name: "SpineWriter",
  url: "https://spinewriter.org",
  description:
    "SpineWriter is a modern, open-source EPUB editor and a replacement for Sigil, with AI integration through the Model Context Protocol (MCP) and Rhai scripting.",
  github: "https://github.com/TomeTrove/SpineWriter",
  releases: "https://github.com/TomeTrove/SpineWriter/releases/latest",
  discord: "https://discord.gg/3nnaXKBtwd",
  license: "GPL-3.0",
} as const;

export type DocPage = {
  slug: string;
  title: string;
  summary: string;
};

export const docs: DocPage[] = [
  {
    slug: "editor",
    title: "Source editor",
    summary: "Keys, selection, wrapping and the Output and Problems panels.",
  },
  {
    slug: "scripting",
    title: "Scripting",
    summary: "Write Rhai scripts that change the open book for you.",
  },
  {
    slug: "mcp",
    title: "AI assistants (MCP)",
    summary: "Let Claude Code, Claude Desktop or another MCP client work on a book.",
  },
];

export function getDoc(slug: string): DocPage | undefined {
  return docs.find((d) => d.slug === slug);
}
