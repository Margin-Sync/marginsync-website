/**
 * Live usage figures for the homepage, read from Margin's sync backend.
 *
 * public.site_stats() in Supabase (project nameless-sync) returns three
 * totals and nothing else:
 *   notes          - notes Margin has put in Notion (public.note_mappings)
 *   folders        - Apple Notes folders mirrored (public.folder_mappings)
 *   notes_last_day - notes synced in the past 24 hours
 * It runs with definer rights so the site needs no access to the tables
 * themselves; a visitor's key still reads nothing from them directly.
 *
 * The page refreshes these at most once an hour. If the call ever fails, the
 * last known figures below are shown instead, so the section never breaks.
 *
 * Deliberately NOT shown: API request and auth-event counts. They are mostly
 * the app refreshing its login in the background, so "500 authentications a
 * day" would read as 500 users, which it isn't.
 */

const SUPABASE_URL = "https://zmztjphqyumizaylxodq.supabase.co";
/** Publishable key: safe in public code by design (it ships in the app too). */
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_RYk65hs3xYkRj1oEsFVADQ_AI7HzqLC";

export type Stats = { notes: number; folders: number; lastDay: number };

/** Last known figures, read 21 December 2026. Only used if the call fails. */
const FALLBACK: Stats = { notes: 8363, folders: 249, lastDay: 847 };

export async function getStats(): Promise<Stats> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/site_stats`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        "Content-Type": "application/json",
      },
      body: "{}",
      next: { revalidate: 3600 },
    });
    if (!res.ok) return FALLBACK;
    const j = (await res.json()) as { notes?: number; folders?: number; notes_last_day?: number };
    if (typeof j.notes !== "number" || typeof j.folders !== "number" || typeof j.notes_last_day !== "number") {
      return FALLBACK;
    }
    return { notes: j.notes, folders: j.folders, lastDay: j.notes_last_day };
  } catch {
    return FALLBACK;
  }
}

/**
 * Round down so the page never overstates: 8363 -> 8300, 249 -> 240,
 * 847 -> 800, 12450 -> 12400.
 */
export function floorNice(n: number): number {
  const step = n >= 500 ? 100 : n >= 100 ? 10 : 1;
  return Math.floor(n / step) * step;
}

/** 8363 -> "8,300+". */
export function floorLabel(n: number): string {
  return `${floorNice(n).toLocaleString("en-US")}+`;
}
