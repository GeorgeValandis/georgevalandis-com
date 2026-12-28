'use client';

import { KeyboardEvent, useRef, useState } from 'react';
import styles from './app.module.css';

type Pick = { need: string; app: string; text: string; facts: { label: string; value: string }[] };

/** "What matters most?" on the left, the matching app on the right. Every answer is in the HTML. */
export default function AppPicker({ title, picks }: { title: string; picks: Pick[] }) {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (event: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (selected + step + picks.length) % picks.length;
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className={`${styles.glass} grid rounded-[2rem] p-3 backdrop-blur-xl lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:p-4`}>
      <div className="p-4 lg:p-6">
        <h2 className="text-balance text-3xl font-bold leading-[1.1] tracking-[-0.03em]">{title}</h2>
        <div role="tablist" aria-label="What matters most to you" aria-orientation="vertical" className="mt-6 grid gap-1.5" onKeyDown={move}>
          {picks.map((pick, index) => (
            <button
              key={pick.app}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              id={`pick-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={selected === index}
              aria-controls={`pick-panel-${index}`}
              tabIndex={selected === index ? 0 : -1}
              onClick={() => setSelected(index)}
              className={`flex min-h-12 cursor-pointer items-center rounded-2xl px-4 py-2 text-left text-base font-semibold transition-colors duration-200 sm:text-lg ${
                selected === index ? 'bg-(--mint) text-[#04231b]' : 'text-(--soft) hover:bg-(--tint) hover:text-(--ink)'
              }`}
            >
              {pick.need}
            </button>
          ))}
        </div>
      </div>
      {/* All panels share one grid cell, so switching never changes the height. */}
      <div className={`${styles.dark} grid rounded-[1.4rem] bg-[#191d1f] bg-[radial-gradient(30rem_22rem_at_80%_0%,rgb(43_195_156/0.2),transparent)]`}>
        {picks.map((pick, index) => (
          <div
            key={pick.app}
            id={`pick-panel-${index}`}
            role="tabpanel"
            aria-labelledby={`pick-tab-${index}`}
            inert={selected !== index}
            className={`col-start-1 row-start-1 flex flex-col p-7 transition-opacity duration-300 sm:p-10 ${
              selected === index ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <h3 className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl">{pick.app}</h3>
            <p className="mt-4 max-w-lg text-lg leading-8 text-(--soft)">{pick.text}</p>
            <dl className="mt-auto divide-y divide-(--line) pt-8">
              {pick.facts.map((fact) => (
                <div key={fact.label} className="grid grid-cols-[4.5rem_1fr] gap-4 py-3.5 text-base leading-6">
                  <dt className="text-(--soft)">{fact.label}</dt>
                  <dd className="font-semibold">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
