"use client";

import {
  glanceAwayLandingPath,
  glanceAwayLanguageChoiceKey,
  glanceAwayLocales,
  type GlanceAwayLocale,
} from "@/content/glanceawayLanding";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

/** Flag button in the hero header; opens a list of every language the page exists in. */
export default function V2LanguageSwitch({
  locale,
  label,
}: {
  locale: GlanceAwayLocale;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const current =
    glanceAwayLocales.find((item) => item.code === locale) ?? glanceAwayLocales[0];

  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-label={`${label}: ${current.name}`}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full bg-white/10 pe-3 ps-4 text-sm font-semibold backdrop-blur transition hover:bg-white/20 active:scale-[0.97]"
      >
        <span aria-hidden="true" className="text-lg leading-none">
          {current.flag}
        </span>
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={`text-white/70 transition-transform duration-300 ease-out ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <ul
        id={listId}
        className={`absolute end-0 top-full z-20 mt-2 max-h-[70svh] w-56 origin-top-right overflow-y-auto rounded-2xl bg-[#0d1e28]/95 p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-[opacity,scale] duration-200 ease-out rtl:origin-top-left ${
          open ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"
        }`}
        inert={!open}
      >
        {glanceAwayLocales.map((item) => {
          const isCurrent = item.code === locale;
          return (
            <li key={item.code}>
              {/* Plain link on purpose: a full page load lets campaign.js tag the store links. */}
              <a
                href={glanceAwayLandingPath(item.code)}
                hrefLang={item.hreflang}
                lang={item.hreflang}
                aria-current={isCurrent ? "page" : undefined}
                onClick={() => {
                  try {
                    localStorage.setItem(glanceAwayLanguageChoiceKey, item.code);
                  } catch {}
                }}
                className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition hover:bg-white/10 active:opacity-60 ${
                  isCurrent ? "font-semibold text-white" : "text-white/80"
                }`}
              >
                <span aria-hidden="true" className="text-lg leading-none">
                  {item.flag}
                </span>
                <span className="flex-1">{item.name}</span>
                {isCurrent ? (
                  <Check size={16} aria-hidden="true" className="text-[#00cfc0]" />
                ) : null}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
