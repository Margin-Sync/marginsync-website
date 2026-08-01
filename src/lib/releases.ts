import { site } from "./site";

/**
 * Reads the latest published release straight from margin-releases, so the
 * download button can never drift from what release.sh actually shipped.
 *
 * electron-builder names the DMGs `${productName}-${arch}.dmg` (see the `dmg`
 * block in apps/sync/package.json), which gives us Margin-arm64.dmg and
 * Margin-x64.dmg.
 */

export type ReleaseAsset = {
  name: string;
  url: string;
  size: number;
};

export type Release = {
  version: string;
  publishedAt: string | null;
  appleSilicon: ReleaseAsset | null;
  intel: ReleaseAsset | null;
  /** Any DMG, used when we can't tell the architectures apart. */
  fallback: ReleaseAsset | null;
};

type GitHubAsset = {
  name: string;
  browser_download_url: string;
  size: number;
};

function toAsset(a: GitHubAsset): ReleaseAsset {
  return { name: a.name, url: a.browser_download_url, size: a.size };
}

export async function getLatestRelease(): Promise<Release | null> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${site.releasesRepo}/releases/latest`,
      {
        headers: { Accept: "application/vnd.github+json" },
        // Re-check hourly; a release is not worth a rebuild.
        next: { revalidate: 3600 },
      },
    );
    if (!res.ok) return null;

    const data = (await res.json()) as {
      tag_name?: string;
      name?: string;
      published_at?: string;
      assets?: GitHubAsset[];
    };

    const dmgs = (data.assets ?? []).filter((a) =>
      a.name.toLowerCase().endsWith(".dmg"),
    );
    if (dmgs.length === 0) return null;

    const find = (needles: string[]) =>
      dmgs.find((a) => needles.some((n) => a.name.toLowerCase().includes(n)));

    const arm = find(["arm64", "aarch64", "apple-silicon"]);
    const intel = find(["x64", "x86_64", "intel"]);

    return {
      version: (data.tag_name ?? data.name ?? "").replace(/^v/, ""),
      publishedAt: data.published_at ?? null,
      appleSilicon: arm ? toAsset(arm) : null,
      intel: intel ? toAsset(intel) : null,
      fallback: toAsset(dmgs[0]),
    };
  } catch {
    // Offline build or API hiccup - the page falls back to the releases list.
    return null;
  }
}

export function formatSize(bytes: number): string {
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export function formatDate(iso: string | null): string | null {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
