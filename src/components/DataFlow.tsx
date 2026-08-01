import { remoteTables, neverStored } from "@/lib/privacy";

/**
 * The trust centrepiece: instead of asserting "we respect your privacy", show
 * the actual boundary - the three columns of where things live, then the literal
 * database schema of everything Margin's server holds. A sceptical reader can
 * check every row of this against what the app does.
 */
export function DataFlow() {
  return (
    <div className="space-y-14">
      <Boundary />
      <Schema />
    </div>
  );
}

/* ── Where each kind of thing actually lives ──────────────────────────────── */
function Boundary() {
  const columns = [
    {
      place: "Stays on your Mac",
      tone: "accent" as const,
      items: [
        "The text of every note",
        "Every image and attachment",
        "Your Notion token, in the macOS Keychain",
        "The sync database and working folder",
      ],
    },
    {
      place: "Goes to your Notion",
      tone: "plain" as const,
      items: [
        "The notes you chose to sync",
        "Their folder structure",
        "Their attachments",
        "Nothing else, and nowhere else",
      ],
    },
    {
      place: "Goes to Margin's server",
      tone: "plain" as const,
      items: [
        "A list of id to id pairs",
        "Your folder paths",
        "Your email, for your account",
        "No note content, ever",
      ],
    },
  ];

  return (
    <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
      {columns.map((c) => (
        <div key={c.place} className="bg-bg p-7">
          <p
            className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
              c.tone === "accent" ? "text-accent" : "text-faint"
            }`}
          >
            {c.place}
          </p>
          <ul className="mt-5 space-y-3">
            {c.items.map((i) => (
              <li key={i} className="flex gap-2.5 text-[14px] leading-relaxed text-muted">
                <span
                  className="mt-[7px] h-[5px] w-[5px] shrink-0 rounded-full"
                  style={{
                    background:
                      c.tone === "accent" ? "var(--color-accent)" : "var(--color-line-2)",
                  }}
                />
                {i}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* ── The literal schema ───────────────────────────────────────────────────── */
function Schema() {
  return (
    <div>
      <div className="max-w-2xl">
        <h3 className="font-serif text-[1.45rem] font-medium leading-snug tracking-[-0.015em] text-paper">
          Here is everything on the server. All of it.
        </h3>
        <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
          Not a summary. The actual three tables, column for column. They exist
          for one reason: so that reinstalling Margin re-links your notes to the
          Notion pages they already have, instead of duplicating your whole
          library. Row-level security means the server will only ever return
          rows stamped with your own account id.
        </p>
      </div>

      <div className="mt-9 space-y-4">
        {remoteTables.map((t) => (
          <div key={t.name} className="overflow-hidden rounded-xl border border-line">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-line bg-surface px-5 py-3">
              <span className="font-mono text-[12.5px] text-accent">{t.name}</span>
              <span className="text-[13px] text-faint">{t.purpose}</span>
            </div>
            <div className="divide-y divide-[color:var(--color-line)]">
              {t.columns.map((c) => (
                <div
                  key={c.col}
                  className="grid grid-cols-1 gap-1 px-5 py-2.5 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-4"
                >
                  <span className="font-mono text-[12px] text-paper">{c.col}</span>
                  <span className="text-[13.5px] text-muted">{c.what}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-line bg-surface px-5 py-4">
        <p className="text-[13.5px] leading-relaxed text-muted">
          <span className="text-paper">Note on folder names:</span>{" "}
          <span className="font-mono text-[12.5px] text-accent">
            apple_folder_path
          </span>{" "}
          is the key each folder mapping is stored under, so folder names do
          reach the server. Note titles and note content never do.
        </p>
      </div>

      <div className="mt-9">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
          Never stored, in any table
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {neverStored.map((n) => (
            <span
              key={n}
              className="rounded-full border border-line px-3.5 py-1.5 text-[13px] text-muted"
            >
              <span className="mr-1.5 text-accent">✕</span>
              {n}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
