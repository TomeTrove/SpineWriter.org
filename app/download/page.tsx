import type { Metadata } from "next";
import Link from "next/link";
import DownloadClient from "@/components/DownloadClient";
import { fetchLatestRelease } from "@/lib/release-data";
import { releasesPageUrl } from "@/lib/releases";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Download",
  description: "Download SpineWriter for Windows, macOS and Linux. Installers, disk images and packages from the latest release.",
  alternates: { canonical: "/download/" },
};

export default async function DownloadPage() {
  const release = await fetchLatestRelease();
  const version = release.version;
  const date = release.publishedAt
    ? new Date(release.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
    : null;

  return (
    <div className="container page-narrow">
      <header className="page-head">
        <h1>Download SpineWriter</h1>
        <p className="lede-doc">
          {version ? (
            <>
              Version <strong>{version}</strong>
              {date && <> · released {date}</>}. Free and open source under the {site.license} license.
            </>
          ) : (
            <>Free and open source under the {site.license} license.</>
          )}
        </p>
        <p className="small muted">
          <a href={release.pageUrl} target="_blank" rel="noopener noreferrer">
            Release notes
          </a>{" "}
          ·{" "}
          <a href={releasesPageUrl} target="_blank" rel="noopener noreferrer">
            All releases
          </a>
        </p>
      </header>

      {release.status === "fallback" && (
        <p className="notice">
          We could not load the file list for the latest release. Use the{" "}
          <a href={releasesPageUrl} target="_blank" rel="noopener noreferrer">
            GitHub releases page
          </a>{" "}
          instead.
        </p>
      )}

      <DownloadClient release={release} />

      <section className="doc-section" aria-labelledby="install-heading">
        <h2 id="install-heading">Install notes</h2>
        <h3>Windows</h3>
        <ul className="list">
          <li>
            Run the <code>-setup.exe</code> installer, or unzip the portable <code>.zip</code> anywhere and run{" "}
            <code>spinewriter.exe</code>.
          </li>
          <li>The portable zip also contains <code>spinewriter-mcp.exe</code>, the bridge for AI assistants.</li>
        </ul>
        <h3>macOS</h3>
        <ul className="list">
          <li>Open the <code>.dmg</code> and copy SpineWriter from it. Use the zip if you prefer an archive.</li>
          <li>Choose Apple silicon or Intel. Apple menu → About This Mac shows which chip your Mac has.</li>
        </ul>
        <h3>Linux</h3>
        <ul className="list">
          <li>
            AppImage: make it executable with <code>chmod +x SpineWriter-*.AppImage</code>, then run it.
          </li>
          <li>
            Debian or Ubuntu: <code>sudo apt install ./spinewriter_{version ?? "VERSION"}-1_amd64.deb</code>
          </li>
          <li>Tarball: extract it with <code>tar -xzf</code>.</li>
        </ul>
      </section>

      <section className="doc-section" aria-labelledby="verify-heading">
        <h2 id="verify-heading">Verify your download</h2>
        <p className="muted">
          Every release includes <code>SHA256SUMS.txt</code>. Compare the file&apos;s checksum with the line for your file.
          {release.checksumsUrl && (
            <>
              {" "}
              <a href={release.checksumsUrl}>Download SHA256SUMS.txt</a>.
            </>
          )}
        </p>
        <pre className="code">
          <code>{`# macOS / Linux
sha256sum -c SHA256SUMS.txt --ignore-missing

# Windows (PowerShell)
Get-FileHash .\\SpineWriter-*-setup.exe -Algorithm SHA256`}</code>
        </pre>
      </section>

      <section className="doc-section" aria-labelledby="ai-heading">
        <h2 id="ai-heading">Use it with an AI assistant</h2>
        <p className="muted">
          SpineWriter can run a local MCP server so Claude Code or Claude Desktop can work on your book. Turn it on in
          Settings → MCP server.{" "}
          <Link href="/docs/mcp/">Read the MCP guide</Link>.
        </p>
      </section>

      <section className="doc-section" aria-labelledby="source-heading">
        <h2 id="source-heading">Build from source</h2>
        <p className="muted">
          The code is on GitHub under {site.license}.{" "}
          <a href={site.github} target="_blank" rel="noopener noreferrer">
            View the repository
          </a>
          .
        </p>
      </section>
    </div>
  );
}
