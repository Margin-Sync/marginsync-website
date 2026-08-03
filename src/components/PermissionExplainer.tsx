import { permissions } from "@/lib/privacy";

/**
 * Beta testers consistently stalled at the macOS Automation prompt - Apple's
 * wording ("access to documents and data", "perform actions") reads like a
 * demand for the keys to the house. Showing the dialog here, before they meet
 * it, turns the scariest moment of the install into an expected one.
 */
export function PermissionExplainer() {
  return (
    <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,26rem)_1fr]">
      <MacDialog />

      <div>
        <p className="text-[15px] font-medium text-paper">
          {permissions.asked.name}, the one Margin needs
        </p>
        <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
          {permissions.asked.why}
        </p>

        <p className="mt-6 text-[15px] font-medium text-paper">
          Why the wording is so alarming
        </p>
        <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
          {permissions.asked.scary}
        </p>

        <p className="mt-6 text-[15px] font-medium text-paper">
          {permissions.optional.name}, offered but optional
        </p>
        <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
          {permissions.optional.why}
        </p>

        <div className="mt-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
            Never requested
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {permissions.notAsked.map((p) => (
              <span
                key={p}
                className="rounded-full border border-line px-3.5 py-1.5 text-[13px] text-muted"
              >
                <span className="mr-1.5 text-accent">✕</span>
                {p}
              </span>
            ))}
          </div>
        </div>

        <p className="mt-8 text-[14px] leading-relaxed text-faint">
          You can withdraw it at any time in System Settings, under Privacy
          &amp; Security, then Automation. Margin stops being able to read
          anything the moment you do.
        </p>
      </div>
    </div>
  );
}

/** A facsimile of the real macOS prompt, not a screenshot - stays crisp anywhere. */
/**
 * The real prompt, photographed on a Mac, rather than the CSS reconstruction
 * that used to live here.
 *
 * This block exists to defuse a dialog people find alarming, and a drawn
 * approximation undercuts that: anyone who has seen the real one notices the
 * differences, and the section arguing "this wording is Apple's, not ours"
 * loses its footing if the thing shown is ours. The subtitle in the image is
 * the app's own NSAppleEventsUsageDescription, so it stays truthful only as
 * long as that string does; both come from `permissions.asked.prompt`.
 *
 * Capped near its natural width: the capture is 473px across, so letting it
 * stretch would show the softness rather than the dialog.
 */
function MacDialog() {
  return (
    <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/permission-prompt.png"
        alt={'The macOS prompt: "Margin" wants access to control "Notes". ' + permissions.asked.prompt}
        width={472}
        height={511}
        className="mx-auto block h-auto w-full max-w-[19rem] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.7)]"
        // The capture is a rectangle; the dialog inside it is not. Its corners
        // are rounded and the desktop behind them is black, so square corners
        // leave four dark wedges sitting on the page background.
        //
        // Measured off the pixels rather than guessed: the fill starts 37px in
        // on the top row of a 472px-wide image, which is the radius. Expressed
        // as a percentage of each axis so the clip stays on the arc when the
        // image scales down on narrow screens, where a fixed radius would
        // drift and let the wedges reappear.
        style={{ borderRadius: "7.84% / 7.24%" }}
      />
      <p className="mt-5 text-center font-mono text-[11px] text-faint">
        You will see this once, on first run
      </p>
    </div>
  );
}

