import { fallbackRelease, parseRelease, releaseApiUrl, type Release } from "@/lib/releases";

/**
 * Fetches the latest release at build time. Uses GITHUB_TOKEN when set (CI) to avoid the
 * anonymous rate limit. If GitHub cannot be reached the build still succeeds, with a fallback
 * that links to the releases page.
 */
export async function fetchLatestRelease(): Promise<Release> {
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    };
    const token = process.env.GITHUB_TOKEN;
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(releaseApiUrl, { headers });
    if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
    return parseRelease(await res.json());
  } catch (err) {
    console.warn("Could not load the latest SpineWriter release:", err);
    return fallbackRelease();
  }
}
