# Product screenshots

Generated, not taken by hand. Regenerate from the app repo:

```
cd ../apple-notes-to-notion/apps/sync
npm run shots                          # writes straight into this folder
SHOTS_OUT=/tmp/shots npm run shots     # somewhere else, to compare first
```

## What they are

Captures of the real renderer running against invented fixtures
(`apps/sync/src/demo/`), served with `VITE_DEMO=1`. Not a real Mac.

That matters: these files ship publicly, and capturing a real machine publishes
whatever folder names and note titles happen to be on it. The demo library is a
plausible ~340-note collection that belongs to nobody, so there is nothing to
review for privacy and nothing to redact. Pointing the packaged app at a camera
would also mean running a live build that writes to a real Notion workspace.

`src/components/Shot.tsx` picks these up automatically at build time and falls
back to a placeholder (or, for the hero, the animated demo) when one is missing.

| File | What it shows |
|---|---|
| `hero-*.png` | Home, sync healthy. The strongest single overview state. |
| `folders-*.png` | Folders with both accounts and one folder expanded, so the note list, the "In Notion" badges and the partial selection are all visible. |
| `schedule-*.png` | Schedule, on the 15 minute minimum. |
| `activity-*.png` | Activity, a clean run of ordinary events. |
| `notion-*.png` | The Notion connection and its sync options. |

## No window chrome

The captures are clean app UI. The macOS titlebar and traffic lights are drawn
in CSS by `Shot.tsx`, so they stay sharp at any size, follow the page theme, and
can be restyled without recapturing anything.

## Notes for whoever changes these

- Each shot has its own capture height, listed in `capture-shots.sh`. The pages
  are genuinely different lengths and one tall window leaves the short ones
  floating above a third of a frame of empty background.
- Fixture times are relative to capture time, not a fixed date. A frozen clock
  made the output byte-identical between runs and rendered "Last synced 52d ago"
  across the hero.
- `demoEvents` returns oldest first. `useAppState` does `slice(-12).reverse()`,
  so handing it newest-first silently shows the twelve oldest in ascending order.
