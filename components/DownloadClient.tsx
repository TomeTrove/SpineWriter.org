"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { PLATFORMS, formatBytes, parseRelease, releaseApiUrl, type PlatformId, type Release } from "@/lib/releases";

type Os = "windows" | "macos" | "linux" | "mobile" | "other" | "unknown";
type UaData = { platform?: string; getHighEntropyValues?: (hints: string[]) => Promise<{ architecture?: string }> };

function detectOs(): Os {
  const ua = navigator.userAgent;
  // iPadOS reports itself as a Mac, so touch-capable "Macintosh" counts as mobile.
  if (/Android|iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return "mobile";
  const uaData = (navigator as Navigator & { userAgentData?: UaData }).userAgentData;
  const platform = uaData?.platform ?? navigator.platform ?? "";
  if (platform.startsWith("Win") || /Windows/.test(ua)) return "windows";
  if (/^Mac/.test(platform) || /Macintosh/.test(ua)) return "macos";
  if (/CrOS/.test(ua)) return "other";
  if (/^Linux/.test(platform) || /Linux|X11/.test(ua)) return "linux";
  return "other";
}

const noSubscribe = () => () => {};

/** OS from the browser. The server renders "unknown", so the static page lists every platform without guessing. */
function useOs(): Os {
  return useSyncExternalStore(noSubscribe, detectOs, () => "unknown" as Os);
}

/** Apple silicon vs Intel. Only Chromium exposes this (async); other browsers default to Apple silicon. */
function useMacArch(enabled: boolean): "arm64" | "x64" {
  const [arch, setArch] = useState<"arm64" | "x64">("arm64");
  useEffect(() => {
    if (!enabled) return;
    const uaData = (navigator as Navigator & { userAgentData?: UaData }).userAgentData;
    uaData?.getHighEntropyValues?.(["architecture"])
      .then((v) => setArch(v.architecture === "x86" ? "x64" : "arm64"))
      .catch(() => {});
  }, [enabled]);
  return arch;
}

/** Starts from the build-time release, then refreshes from GitHub so a new release shows without a redeploy. */
function useLiveRelease(initial: Release): Release {
  const [live, setLive] = useState(initial);
  useEffect(() => {
    let cancelled = false;
    fetch(releaseApiUrl, { headers: { Accept: "application/vnd.github+json" } })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (cancelled || !json) return;
        const parsed = parseRelease(json);
        if (parsed.status === "live") setLive(parsed);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);
  return live;
}

const osName: Record<Os, string> = {
  windows: "Windows",
  macos: "macOS",
  linux: "Linux",
  mobile: "",
  other: "",
  unknown: "",
};

export default function DownloadClient({ release: initial }: { release: Release }) {
  const release = useLiveRelease(initial);
  const os = useOs();
  const arch = useMacArch(os === "macos");

  const recommended: PlatformId | null =
    os === "windows"
      ? "windows-x64"
      : os === "linux"
        ? "linux-x64"
        : os === "macos"
          ? arch === "x64"
            ? "macos-x64"
            : "macos-arm64"
          : null;

  const recommendedFiles = recommended ? release.platforms[recommended] : [];
  const main = recommendedFiles[0];
  const recommendedLabel = recommended ? PLATFORMS.find((p) => p.id === recommended)?.label : null;

  return (
    <>
      {os === "mobile" && (
        <p className="notice">
          SpineWriter is a desktop app for Windows, macOS and Linux. Open this page on a computer to get the right installer.
        </p>
      )}

      {recommended && main && (
        <section className="card primary-download" aria-labelledby="recommended-heading">
          <p className="card-kicker">Recommended for your computer</p>
          <h2 id="recommended-heading">{recommendedLabel}</h2>
          <p className="muted">
            {main.label} · {main.name} · {formatBytes(main.size)}
          </p>
          <a href={main.url} className="btn btn-primary">
            Download for {osName[os]}
          </a>
          {os === "macos" && arch === "arm64" && release.platforms["macos-x64"][0] && (
            <p className="muted small">
              Using an Intel Mac?{" "}
              <a href={release.platforms["macos-x64"][0].url}>Download the Intel build</a>.
            </p>
          )}
        </section>
      )}

      <div className="platform-grid">
        {PLATFORMS.map((p) => {
          const files = release.platforms[p.id];
          return (
            <section className="card" key={p.id} aria-labelledby={`${p.id}-heading`}>
              <h3 id={`${p.id}-heading`}>{p.label}</h3>
              {files.length === 0 ? (
                <p className="muted">Not included in this release.</p>
              ) : (
                <ul className="download-list">
                  {files.map((f) => (
                    <li key={f.name}>
                      <a href={f.url}>{f.label}</a>
                      <span className="muted small">
                        {f.name} · {formatBytes(f.size)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>

      {release.other.length > 0 && (
        <section className="card" style={{ marginTop: "1rem" }}>
          <h3>Other files</h3>
          <ul className="download-list">
            {release.other.map((f) => (
              <li key={f.name}>
                <a href={f.url}>{f.name}</a>
                <span className="muted small">{formatBytes(f.size)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
