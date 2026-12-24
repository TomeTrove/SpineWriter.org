import Link from "next/link";
import { FaDiscord, FaGithub } from "react-icons/fa6";
import IconLink from "@/components/IconLink";
import { fetchLatestRelease } from "@/lib/release-data";
import { site } from "@/lib/site";

const features = [
  {
    badge: "ED",
    title: "A real source editor",
    text: "Chapters open in a text editor with Tab indentation, comment toggling for markup and CSS, optional line wrapping and Format Document.",
  },
  {
    badge: "PG",
    title: "A page editor too",
    text: "Besides the source view, chapters can also be edited in a page editor. Source keys and shortcuts are covered in the editor docs.",
  },
  {
    badge: "PR",
    title: "Problems, listed",
    text: "Output and Problems panels show what the book needs attention on. A click on a problem opens its chapter.",
  },
  {
    badge: "RH",
    title: "Scripts in Rhai",
    text: "Automate repetitive work with short scripts that edit chapters, move and rename files, reorder the spine and change metadata.",
  },
  {
    badge: "AI",
    title: "An AI assistant on your book",
    text: "SpineWriter runs a local MCP server. Claude Code or Claude Desktop can read the open book and make changes you see as they happen.",
  },
  {
    badge: "OS",
    title: "Open source, everywhere",
    text: `Written in Rust and released under ${site.license}. Builds for Windows, macOS and Linux, and you can read every line.`,
  },
];

export default async function Home() {
  const release = await fetchLatestRelease();

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
          <a href={site.github} className="eyebrow" target="_blank" rel="noopener noreferrer">
            Open source · {site.license} · Windows, macOS, Linux
          </a>
          <h1>Edit your EPUBs in an editor built for books.</h1>
          <p className="lede">
            SpineWriter is a modern replacement for Sigil. Edit chapters, metadata and files in a focused editor, script the
            repetitive parts in Rhai, and let an AI assistant work on your book through MCP.
          </p>
          <div className="cta-row">
            <Link href="/download/" className="btn btn-primary">
              Download SpineWriter
            </Link>
            <IconLink href={site.github} label="View on GitHub" icon={FaGithub} />
            <IconLink href={site.discord} label="Join the Discord" icon={FaDiscord} />
          </div>
          <p className="release-note">
            {release.version ? `Latest release ${release.version}` : "Latest release"} · Windows, macOS, Linux
          </p>

          </div>

          <div className="hero-mock" role="img" aria-label="Illustration of the SpineWriter source editor">
            <div className="mock-bar" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="mock-body">
              <div className="mock-side" aria-hidden="true">
                <div>Text</div>
                <div className="active">chapter-02.xhtml</div>
                <div>chapter-03.xhtml</div>
                <div>styles.css</div>
                <div>content.opf</div>
              </div>
              <pre className="mock-code" aria-hidden="true">
                <span className="ln">1</span>
                <span className="tag">&lt;h2&gt;</span>Chapter Two<span className="tag">&lt;/h2&gt;</span>
                {"\n"}
                <span className="ln">2</span>
                <span className="tag">&lt;p&gt;</span>The river ran brown under the bridge.<span className="tag">&lt;/p&gt;</span>
                {"\n"}
                <span className="ln">3</span>
                <span className="tag">&lt;p&gt;</span>
                <span className="problem">Nobody had crossed since spring.</span>
                <span className="tag">&lt;/p&gt;</span>
              </pre>
            </div>
            <div className="mock-panel" aria-hidden="true">
              <strong>Problems</strong> · 1 item · chapter-02.xhtml line 3
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="features">
        <div className="container">
          <div className="section-head">
            <h2>Everything a book needs, in one editor</h2>
            <p>Built as a modern replacement for Sigil, around the way people write and publish EPUBs today.</p>
          </div>
          <div className="grid">
            {features.map((f) => (
              <article className="card" key={f.title}>
                <div className="card-badge" aria-hidden="true">
                  {f.badge}
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="ai">
        <div className="container split">
          <div>
            <h2>Let your assistant work on the book</h2>
            <p className="muted" style={{ marginBottom: "1.25rem" }}>
              Turn on the MCP server in SpineWriter&apos;s settings, then connect your client. The server runs on your machine
              and is protected by a token. The assistant sees the same book you do.
            </p>
            <ul className="list">
              <li>Reads the open book, chapters, metadata and files</li>
              <li>Edits chapters and writes or runs scripts</li>
              <li>Every change shows up in the editor as it happens, so you can follow along</li>
            </ul>
            <Link href="/docs/mcp/" className="btn">
              Read the MCP guide
            </Link>
          </div>
          <div>
            <pre className="code">
              <code>{`# Copy the setup command from Settings > MCP server
claude mcp add --transport http spinewriter \\
  http://127.0.0.1:7842/mcp \\
  --header "Authorization: Bearer YOUR_TOKEN"`}</code>
            </pre>
          </div>
        </div>
      </section>

      <section className="section" id="scripting">
        <div className="container split">
          <div>
            <h2>Script the repetitive parts</h2>
            <p className="muted" style={{ marginBottom: "1.25rem" }}>
              Scripts are plain <code>.rhai</code> files that run against the book that is open. Keep them in a folder, group
              them into packages with helper modules, and run them from the editor.
            </p>
            <Link href="/docs/scripting/" className="btn">
              Read the scripting guide
            </Link>
          </div>
          <div className="card">
            <h3>Source view, your way</h3>
            <p>
              Tab indents, Shift+Alt+Up and Down copy lines, Alt+Z wraps long lines, and Shift+Alt+F formats the document. The
              full key list lives in the editor docs.
            </p>
            <p style={{ marginTop: "1rem" }}>
              <Link href="/docs/editor/">Editor keys and shortcuts →</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2>Built in the open</h2>
          <p>
            SpineWriter is free and open source. Read the code, report a bug, suggest a feature, or talk with other people who
            make books.
          </p>
          <div className="cta-row">
            <a href={site.github} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
              Contribute on GitHub
            </a>
            <a href={site.discord} className="btn" target="_blank" rel="noopener noreferrer">
              Join the Discord
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
