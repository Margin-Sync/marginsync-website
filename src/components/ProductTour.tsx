"use client";

import { useState } from "react";

/**
 * The real app, one screen at a time.
 *
 * The screenshots are server-rendered (Shot reads public/ at build time) and
 * handed in as nodes; this component only decides which one is visible. All
 * panels stay in the DOM so switching is instant and nothing re-downloads.
 */
export type TourItem = {
  id: string;
  label: string;
  icon: React.ReactNode;
  title: string;
  body: string;
  shot: React.ReactNode;
};

export function ProductTour({ items }: { items: TourItem[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const current = items.find((i) => i.id === active) ?? items[0];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Screens in the app"
        className="mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-surface p-1"
      >
        {items.map((item) => {
          const on = item.id === current.id;
          return (
            <button
              key={item.id}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`tour-${item.id}`}
              onClick={() => setActive(item.id)}
              className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-medium transition ${
                on
                  ? "border border-line-2 bg-card text-paper shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                  : "border border-transparent text-muted hover:text-paper"
              }`}
            >
              <span className={on ? "text-paper" : "text-faint"}>{item.icon}</span>
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mx-auto mt-8 max-w-2xl text-center">
        <p className="text-[1.15rem] font-semibold text-paper">{current.title}</p>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{current.body}</p>
      </div>

      {/* All panels share one grid cell, so the frame keeps the tallest
          screen's height and switching tabs never moves the page. */}
      <div className="mt-10 grid">
        {items.map((item) => (
          <div
            key={item.id}
            id={`tour-${item.id}`}
            role="tabpanel"
            aria-hidden={item.id !== current.id}
            className={`[grid-area:1/1] transition-[opacity,transform] duration-500 ease-out ${
              item.id === current.id ? "opacity-100" : "pointer-events-none invisible translate-y-3 scale-[0.985] opacity-0"
            }`}
          >
            {item.shot}
          </div>
        ))}
      </div>
    </div>
  );
}
