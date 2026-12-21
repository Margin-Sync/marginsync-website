/**
 * Real usage figures, read from Margin's own backend (Supabase project
 * nameless-sync) on the date below. Not estimates.
 *
 *   notes   - rows in public.note_mappings: notes Margin has put in Notion
 *   folders - rows in public.folder_mappings: Apple Notes folders mirrored
 *   lastDay - note_mappings rows with last_synced_at in the past 24 hours
 *
 * Deliberately NOT used: API request and auth-event counts. They are mostly
 * the app refreshing its login in the background, so "500 authentications a
 * day" would read as 500 users, which it isn't.
 *
 * Refresh by re-running those three counts and updating asOf. Numbers are
 * shown rounded down ("8,300+") so the page never overstates between updates.
 */
export const stats = {
  asOf: "December 2026",
  notes: 8363,
  folders: 249,
  lastDay: 847,
} as const;

/** 8361 -> "8,300+", 249 -> "240+", 845 -> "800+". */
export function floorLabel(n: number): string {
  const step = n >= 1000 ? 100 : n >= 100 ? (n >= 500 ? 100 : 10) : 1;
  return `${(Math.floor(n / step) * step).toLocaleString("en-US")}+`;
}
