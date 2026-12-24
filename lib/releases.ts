// Pure helpers for the GitHub release data. No imports, so the same code runs at build time
// (server) and in the browser (live refresh).

export const releaseRepo = "TomeTrove/SpineWriter";
export const releaseApiUrl = `https://api.github.com/repos/${releaseRepo}/releases/latest`;
export const releasesPageUrl = `https://github.com/${releaseRepo}/releases`;

export type PlatformId = "windows-x64" | "macos-arm64" | "macos-x64" | "linux-x64";

export const PLATFORMS: { id: PlatformId; label: string; os: "windows" | "macos" | "linux" }[] = [
  { id: "windows-x64", label: "Windows (x64)", os: "windows" },
  { id: "macos-arm64", label: "macOS (Apple silicon)", os: "macos" },
  { id: "macos-x64", label: "macOS (Intel)", os: "macos" },
  { id: "linux-x64", label: "Linux (x64)", os: "linux" },
];

export type Download = {
  name: string;
  url: string;
  size: number;
  /** What this file is, e.g. "Installer (.exe)". */
  label: string;
  /** Lower sorts first; the recommended file for a platform has the lowest value. */
  priority: number;
};

export type Release = {
  status: "live" | "fallback";
  version: string | null;
  publishedAt: string | null;
  pageUrl: string;
  checksumsUrl: string | null;
  platforms: Record<PlatformId, Download[]>;
  /** Assets that match no known platform, listed rather than hidden. */
  other: Download[];
};

type GitHubAsset = { name: string; size: number; browser_download_url: string };
type GitHubRelease = { tag_name?: string; published_at?: string; html_url?: string; assets?: GitHubAsset[] };

type Classified =
  | { kind: "checksums" }
  | { kind: "download"; platform: PlatformId; label: string; priority: number }
  | null;

/** Maps an asset file name to what it is. Matches on the naming CI uses; unknown names return null. */
export function classify(name: string): Classified {
  if (/^SHA256SUMS/i.test(name)) return { kind: "checksums" };

  // Debian package: spinewriter_<version>-1_amd64.deb
  if (/^spinewriter_.+_amd64\.deb$/i.test(name)) {
    return { kind: "download", platform: "linux-x64", label: "Debian package (.deb)", priority: 1 };
  }

  // SpineWriter-<version>-<os>-<arch>[-setup].<ext>
  const m = name.match(/-(windows|macos|linux)-(x64|arm64)(-setup)?\.(exe|dmg|zip|AppImage|tar\.gz)$/i);
  if (!m) return null;
  const platform = `${m[1].toLowerCase()}-${m[2].toLowerCase()}` as PlatformId;
  if (!PLATFORMS.some((p) => p.id === platform)) return null;

  const ext = m[4].toLowerCase();
  if (ext === "exe") return { kind: "download", platform, label: "Installer (.exe)", priority: 0 };
  if (ext === "dmg") return { kind: "download", platform, label: "Disk image (.dmg)", priority: 0 };
  if (ext === "appimage") return { kind: "download", platform, label: "AppImage", priority: 0 };
  if (ext === "zip") {
    return { kind: "download", platform, label: platform.startsWith("windows") ? "Portable zip" : "Zip archive", priority: 1 };
  }
  if (ext === "tar.gz") return { kind: "download", platform, label: "Tarball (.tar.gz)", priority: 2 };
  return null;
}

export function emptyPlatforms(): Record<PlatformId, Download[]> {
  return { "windows-x64": [], "macos-arm64": [], "macos-x64": [], "linux-x64": [] };
}

export function fallbackRelease(): Release {
  return {
    status: "fallback",
    version: null,
    publishedAt: null,
    pageUrl: releasesPageUrl,
    checksumsUrl: null,
    platforms: emptyPlatforms(),
    other: [],
  };
}

/** Turns a GitHub "latest release" response into the Release shape. Returns the fallback if it is not a release. */
export function parseRelease(json: unknown): Release {
  const gh = json as GitHubRelease | null;
  if (!gh || typeof gh.tag_name !== "string" || !Array.isArray(gh.assets)) return fallbackRelease();

  const platforms = emptyPlatforms();
  const other: Download[] = [];
  let checksumsUrl: string | null = null;

  for (const asset of gh.assets) {
    const c = classify(asset.name);
    if (c?.kind === "checksums") {
      checksumsUrl = asset.browser_download_url;
    } else if (c?.kind === "download") {
      platforms[c.platform].push({
        name: asset.name,
        url: asset.browser_download_url,
        size: asset.size,
        label: c.label,
        priority: c.priority,
      });
    } else {
      other.push({ name: asset.name, url: asset.browser_download_url, size: asset.size, label: "Other file", priority: 9 });
    }
  }

  for (const id of Object.keys(platforms) as PlatformId[]) {
    platforms[id].sort((a, b) => a.priority - b.priority || a.name.localeCompare(b.name));
  }

  return {
    status: "live",
    version: gh.tag_name.replace(/^v/, ""),
    publishedAt: gh.published_at ?? null,
    pageUrl: gh.html_url ?? releasesPageUrl,
    checksumsUrl,
    platforms,
    other,
  };
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
