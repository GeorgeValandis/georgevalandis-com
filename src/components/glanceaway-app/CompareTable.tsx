'use client';

import type { GuideFeatureTable } from '@/content/glanceawayGuides';
import { useState } from 'react';

/** Apps as columns. Phones show GlanceAway next to one app the reader picks. */
export default function CompareTable({ table }: { table: GuideFeatureTable }) {
  const others = table.rows.filter((row) => !row.ours);
  const [rival, setRival] = useState(others[0]?.name);
  const rows = [...table.rows.filter((row) => row.ours), ...others];
  const hidden = (name: string, ours?: boolean) => (!ours && name !== rival ? 'max-lg:hidden' : '');

  return (
    <>
      <div role="group" aria-label="Compare GlanceAway with" className="mb-6 grid grid-cols-2 gap-1 rounded-[1.2rem] bg-white/7 p-1 lg:hidden">
        {others.map((row) => (
          <button
            key={row.name}
            type="button"
            aria-pressed={rival === row.name}
            onClick={() => setRival(row.name)}
            className={`min-h-11 cursor-pointer rounded-2xl text-base font-semibold transition-colors ${
              rival === row.name ? 'bg-white/15 text-(--ink)' : 'text-(--soft)'
            }`}
          >
            {row.name}
          </button>
        ))}
      </div>
      <table className="w-full table-fixed border-separate border-spacing-0 text-left">
        <thead>
          <tr>
            <td className="w-[9%] max-lg:hidden" />
            {rows.map((row) => (
              <th
                key={row.name}
                scope="col"
                className={`px-4 pb-5 pt-6 text-xl font-bold tracking-tight lg:px-5 ${hidden(row.name, row.ours)} ${
                  row.ours ? 'rounded-t-[1.5rem] bg-(--tint) text-(--mint-text)' : ''
                }`}
              >
                {row.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.columns.map((column, index) => (
            <tr key={column} className="align-top">
              <th scope="row" className="border-t border-(--line) py-5 pr-3 text-sm font-medium leading-6 text-(--soft) max-lg:hidden">
                {column}
              </th>
              {rows.map((row) => (
                <td
                  key={row.name}
                  className={`border-t border-(--line) px-4 py-5 text-base leading-6 lg:px-5 ${hidden(row.name, row.ours)} ${
                    row.ours ? 'bg-(--tint)' : 'text-(--ink)/85'
                  } ${row.ours && index === table.columns.length - 1 ? 'rounded-b-[1.5rem]' : ''}`}
                >
                  <span aria-hidden="true" className="mb-1 block text-sm text-(--soft) lg:hidden">
                    {column}
                  </span>
                  {row.cells[index]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
