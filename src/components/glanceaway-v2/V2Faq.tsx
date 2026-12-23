"use client";

import { keepTogether } from "@/components/GlanceAwayGuidePage";
import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";

/**
 * Questions fold open softly. Answers stay in the HTML while closed,
 * so search engines and the FAQ structured data still see the full text.
 */
export default function V2Faq({
  items,
}: {
  items: readonly { question: string; answer: string }[];
}) {
  const [open, setOpen] = useState<number | null>(null);
  const baseId = useId();

  return (
    <div className="divide-y divide-slate-950/[0.07]">
      {items.map((item, index) => {
        const isOpen = open === index;
        const panelId = `${baseId}-${index}`;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className="group flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-start text-xl font-semibold tracking-tight transition active:opacity-60"
              >
                <span>{keepTogether(item.question)}</span>
                <ChevronDown
                  size={20}
                  aria-hidden="true"
                  className={`shrink-0 text-slate-400 transition-transform duration-300 ease-out group-hover:text-slate-950 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-7 text-lg leading-8 text-slate-600">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
