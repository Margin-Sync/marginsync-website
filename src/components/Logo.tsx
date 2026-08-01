/**
 * The Margin aperture mark: an open ring of ink with a glowing green core.
 * Traced from packages/core/brand/icons/icon-master.svg - the ring is a 300°
 * arc (the gap is the margin) and the core is the agent's light.
 */
export function Logo({
  size = 32,
  className = "",
  pulse = false,
}: {
  size?: number;
  className?: string;
  pulse?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="margin-core" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#5FD676" />
          <stop offset="100%" stopColor="#40C558" />
        </radialGradient>
      </defs>
      <path
        d="M 38.37 71.26 A 68.0 68.0 0 1 0 71.26 38.37"
        fill="none"
        stroke="currentColor"
        strokeWidth="19"
        strokeLinecap="round"
      />
      <circle
        cx="100"
        cy="100"
        r="21"
        fill="url(#margin-core)"
        className={pulse ? "core-pulse" : undefined}
      />
    </svg>
  );
}

/** Mark + wordmark, for the nav and footer. */
export function Wordmark({
  size = 26,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Logo size={size} />
      <span className="font-serif text-[1.35rem] font-medium tracking-[-0.01em] text-paper">
        Margin
      </span>
    </span>
  );
}
