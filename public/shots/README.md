# Product screenshots

Drop PNGs in here and the site picks them up automatically at build time -
`src/components/Shot.tsx` checks for each file and falls back to a placeholder
(or, for the hero, the animated demo) when one is missing.

| File | What to capture |
|---|---|
| `hero.png` | The main Margin window mid-sync, ideally with the menu-bar popover visible. This is the first thing anyone sees. |
| `folders.png` | The Folders page with a couple of folders expanded and some notes checked. |
| `menubar.png` | The menu-bar popover while a sync is running. |
| `issues.png` | The Issues page listing a failed note with its reason. |

## Capturing them

`⌘⇧4` then `Space`, then click the window - macOS captures it with the drop
shadow on a transparent background, which is exactly what this layout wants.

Shoot on a dark desktop background, and check each one for private note titles
before committing: these files ship publicly.
