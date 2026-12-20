/**
 * Dark is the brand default; light is opt-in and persisted. The initial class is
 * applied by the inline script in layout.tsx before paint. The same script owns
 * the click handler so the switch works even before React hydration finishes.
 */

export function ThemeToggle({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      data-theme-toggle suppressHydrationWarning
      aria-label="Switch to light theme"
      className={`grid h-8 w-8 place-items-center rounded-full text-faint transition hover:bg-surface hover:text-paper ${className}`}
    >
      <span className="theme-toggle-icon theme-toggle-icon-sun">
        <SunIcon />
      </span>
      <span className="theme-toggle-icon theme-toggle-icon-moon">
        <MoonIcon />
      </span>
    </button>
  );
}

function SunIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.4 8.4 0 1 0 10.2 10.2z" />
    </svg>
  );
}
