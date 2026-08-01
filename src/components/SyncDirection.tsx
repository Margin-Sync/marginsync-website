import { syncRules } from "@/lib/privacy";

/**
 * A beta tester asked the sharpest possible version of this question: sync a
 * note, edit it in Notion, then edit the original days later - what happens to
 * the Notion edit? Most sync tools bury the answer. Answering it plainly,
 * including the part where you lose something, is worth more than the claim
 * that nothing can ever go wrong.
 */
export function SyncDirection() {
  return (
    <div className="space-y-12">
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
        {syncRules.map((r) => (
          <div key={r.t} className="bg-bg p-7">
            <p className="text-[15px] font-medium text-paper">{r.t}</p>
            <p className="mt-2.5 text-[14px] leading-relaxed text-muted">{r.d}</p>
          </div>
        ))}
      </div>

      <Scenario />
    </div>
  );
}

/** The exact edge case, walked through step by step. */
function Scenario() {
  const steps = [
    {
      when: "Monday",
      what: "You write a note in Apple Notes.",
      result: "Margin creates the Notion page.",
      lost: false,
    },
    {
      when: "Tuesday",
      what: "You add a paragraph to that page in Notion.",
      result:
        "Margin leaves it completely alone. The Apple note hasn't changed, so it isn't looked at.",
      lost: false,
    },
    {
      when: "Wednesday",
      what: "Nothing. And next week, still nothing.",
      result: "Your Notion paragraph survives indefinitely.",
      lost: false,
    },
    {
      when: "Thursday",
      what: "You edit the original note in Apple Notes.",
      result:
        "Now Margin rebuilds that page from the Apple version, and Tuesday's Notion paragraph is replaced.",
      lost: true,
    },
  ];

  return (
    <div>
      <div className="max-w-2xl">
        <h3 className="font-serif text-[1.45rem] font-medium leading-snug tracking-[-0.015em] text-paper">
          Editing on both sides, step by step.
        </h3>
        <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
          The clearest way to show what one-way means in practice.
        </p>
      </div>

      <ol className="mt-8 space-y-px overflow-hidden rounded-2xl border border-line bg-line">
        {steps.map((s) => (
          <li
            key={s.when}
            className="grid gap-2 bg-bg p-6 sm:grid-cols-[6rem_1fr] sm:gap-6"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-faint">
              {s.when}
            </span>
            <div>
              <p className="text-[14.5px] text-paper">{s.what}</p>
              <p
                className={`mt-1.5 text-[14px] leading-relaxed ${
                  s.lost ? "text-accent" : "text-muted"
                }`}
              >
                {s.result}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-6 rounded-xl border border-line bg-surface px-5 py-4">
        <p className="text-[13.5px] leading-relaxed text-muted">
          <span className="text-paper">If that trade isn&apos;t for you:</span>{" "}
          turn off <em>Sync updates</em> and Margin will create pages but never
          rewrite one. Your Notion copy becomes permanently yours to edit, and
          later changes in Apple Notes simply stay behind. The right answer
          depends on whether you treat Notion as a mirror or as a workspace,
          so it&apos;s a switch, not a decision made for you.
        </p>
      </div>
    </div>
  );
}
