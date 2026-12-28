'use client';

import type { DartsScorerLabels } from '@/content/dartsScorerPage';
import type { SiteLocale } from '@/lib/siteLocale';
import { checkoutFor, isPossibleVisit, MatchConfig, replayMatch, StartScore } from '@/lib/darts';
import { Delete, Plus, RotateCcw, Undo2, X } from 'lucide-react';
import { FormEvent, MouseEvent, useEffect, useRef, useState, useSyncExternalStore } from 'react';

const STORAGE_KEY = 'darts-scorer-v1';
const START_SCORES: StartScore[] = [301, 501, 701];
const LEG_OPTIONS = [1, 2, 3, 5];
const QUICK_SCORES = [26, 41, 45, 60, 81, 85, 95, 100, 140, 180];
const MAX_PLAYERS = 4;

type Saved = { config: MatchConfig; visits: number[]; playing: boolean };

const DEFAULTS: Saved = {
  config: { startScore: 501, doubleOut: true, legsToWin: 1, players: ['', ''] },
  visits: [],
  playing: false,
};

function load(): Saved {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? 'null') as Saved | null;
    const config = saved?.config;
    if (
      !saved ||
      !config ||
      !START_SCORES.includes(config.startScore) ||
      !LEG_OPTIONS.includes(config.legsToWin) ||
      !Array.isArray(config.players) ||
      config.players.length < 1 ||
      config.players.length > MAX_PLAYERS ||
      !config.players.every((name) => typeof name === 'string') ||
      !Array.isArray(saved.visits) ||
      !saved.visits.every(isPossibleVisit)
    ) {
      return DEFAULTS;
    }
    return { config: { ...config, doubleOut: config.doubleOut !== false }, visits: saved.visits, playing: saved.playing === true };
  } catch {
    return DEFAULTS;
  }
}

const subscribeNever = () => () => {};

type Props = { labels: DartsScorerLabels; locale: SiteLocale };

/** The server renders the empty setup form; a stored match replaces it after hydration. */
export default function DartsScorer(props: Props) {
  const hydrated = useSyncExternalStore(subscribeNever, () => true, () => false);
  return <Scorer key={hydrated ? 'stored' : 'default'} initial={hydrated ? load() : DEFAULTS} persist={hydrated} {...props} />;
}

const optionClass = (active: boolean) =>
  `min-h-12 flex-1 rounded-xl px-3 text-base font-bold transition active:scale-[0.97] ${
    active ? 'bg-emerald-400 text-emerald-950' : 'bg-white/10 text-white hover:bg-white/15'
  }`;

const keyClass =
  'flex min-h-14 items-center justify-center rounded-xl bg-white/10 text-2xl font-bold tabular-nums text-white transition hover:bg-white/15 active:scale-[0.97]';

function Scorer({ labels, locale, initial, persist }: Props & { initial: Saved; persist: boolean }) {
  const [config, setConfig] = useState(initial.config);
  const [visits, setVisits] = useState(initial.visits);
  const [playing, setPlaying] = useState(initial.playing);
  const [entry, setEntry] = useState('');
  const [error, setError] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!persist) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ config, visits, playing }));
    } catch {
      // Private mode or full storage: the match still works, it just is not remembered.
    }
  }, [config, visits, playing, persist]);

  // Typing a digit always lands in the score field, even after a tap on a button moved the focus.
  useEffect(() => {
    if (!playing) return;
    const redirect = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || !/^\d$/.test(event.key)) return;
      if (!(event.target instanceof HTMLInputElement)) inputRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener('keydown', redirect);
    return () => window.removeEventListener('keydown', redirect);
  }, [playing]);

  const nameOf = (index: number) => config.players[index]?.trim() || `${labels.player} ${index + 1}`;
  const update = (change: Partial<MatchConfig>) => setConfig((current) => ({ ...current, ...change }));

  function begin() {
    setVisits([]);
    setEntry('');
    setError(false);
    setConfirming(false);
    setPlaying(true);
    requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
  }

  if (!playing) {
    return (
      <form
        className="rounded-3xl bg-[#081611] p-5 text-white sm:p-8"
        onSubmit={(event) => {
          event.preventDefault();
          begin();
        }}
      >
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          <div className="grid content-start gap-6">
            <fieldset>
              <legend className="mb-2 text-sm font-semibold text-emerald-200">{labels.startScore}</legend>
              <div className="flex gap-2">
                {START_SCORES.map((score) => (
                  <button key={score} type="button" aria-pressed={config.startScore === score} className={optionClass(config.startScore === score)} onClick={() => update({ startScore: score })}>
                    {score}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-2 text-sm font-semibold text-emerald-200">{labels.finish}</legend>
              <div className="flex gap-2">
                {[true, false].map((doubleOut) => (
                  <button key={String(doubleOut)} type="button" aria-pressed={config.doubleOut === doubleOut} className={optionClass(config.doubleOut === doubleOut)} onClick={() => update({ doubleOut })}>
                    {doubleOut ? labels.doubleOut : labels.straightOut}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-2 text-sm font-semibold text-emerald-200">
                {labels.legs} ({labels.firstTo})
              </legend>
              <div className="flex gap-2">
                {LEG_OPTIONS.map((legs) => (
                  <button key={legs} type="button" aria-pressed={config.legsToWin === legs} className={optionClass(config.legsToWin === legs)} onClick={() => update({ legsToWin: legs })}>
                    {legs}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-emerald-200">{labels.players}</legend>
            <div className="grid gap-2">
              {config.players.map((name, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    value={name}
                    maxLength={16}
                    autoComplete="off"
                    aria-label={`${labels.player} ${index + 1}`}
                    placeholder={`${labels.player} ${index + 1}`}
                    className="min-h-12 w-full min-w-0 rounded-xl bg-white/10 px-4 text-base font-semibold text-white placeholder:text-white/60"
                    onChange={(event) => update({ players: config.players.map((old, i) => (i === index ? event.target.value : old)) })}
                  />
                  {config.players.length > 1 ? (
                    <button
                      type="button"
                      aria-label={`${labels.removePlayer}: ${nameOf(index)}`}
                      className="flex min-h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 transition hover:bg-white/15 active:scale-[0.97]"
                      onClick={() => update({ players: config.players.filter((_, i) => i !== index) })}
                    >
                      <X size={18} aria-hidden />
                    </button>
                  ) : null}
                </div>
              ))}
              {config.players.length < MAX_PLAYERS ? (
                <button
                  type="button"
                  className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 text-base font-semibold transition hover:bg-white/10 active:scale-[0.99]"
                  onClick={() => update({ players: [...config.players, ''] })}
                >
                  <Plus size={18} aria-hidden /> {labels.addPlayer}
                </button>
              ) : null}
            </div>
          </fieldset>
        </div>
        <button type="submit" className="mt-6 min-h-14 w-full rounded-xl bg-emerald-400 text-lg font-bold text-emerald-950 transition hover:bg-emerald-300 active:scale-[0.99]">
          {labels.start}
        </button>
      </form>
    );
  }

  const match = replayMatch(config, visits);
  const finished = match.winner !== null;
  const current = match.players[match.current];
  const hint = config.doubleOut && !finished ? checkoutFor(current.remaining) : null;
  const numberFormat = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  let status = '';
  if (error) {
    status = labels.impossible;
  } else if (match.last) {
    const name = nameOf(match.last.player);
    if (match.last.result === 'match') status = `${name} ${labels.matchWon}`;
    else if (match.last.result === 'leg') status = `${name} ${labels.legWon}`;
    else if (match.last.result === 'bust') status = `${name}: ${labels.bust}`;
    else status = `${name}: ${match.last.score}`;
  }

  function submit(score: number) {
    if (!isPossibleVisit(score)) {
      setError(true);
      setEntry('');
      return;
    }
    setVisits((old) => [...old, score]);
    setEntry('');
    setError(false);
    setConfirming(false);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (entry !== '' && !finished) submit(Number(entry));
  }

  function type(value: string) {
    setEntry(value.replace(/\D/g, '').slice(0, 3));
    setError(false);
  }

  function undo() {
    setVisits((old) => old.slice(0, -1));
    setEntry('');
    setError(false);
  }

  // A click on the keypad leaves the focus in the score field, so Enter still submits.
  const keepFocus = (event: MouseEvent) => event.preventDefault();

  const compact = match.players.length > 2;

  return (
    <div className="rounded-3xl bg-[#081611] p-4 text-white sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3 text-sm font-semibold text-emerald-200">
        <p>
          {config.startScore} · {labels.leg} {match.leg} · {labels.firstTo} {config.legsToWin}
        </p>
        <button
          type="button"
          className="min-h-11 rounded-lg px-3 font-semibold text-white transition hover:bg-white/10"
          onClick={() => (confirming || finished || visits.length === 0 ? setPlaying(false) : setConfirming(true))}
          onBlur={() => setConfirming(false)}
        >
          {confirming ? labels.confirmNew : labels.newMatch}
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <ol className={`grid content-stretch gap-2 ${match.players.length > 1 ? 'grid-cols-2' : ''}`}>
          {match.players.map((player, index) => {
            const active = !finished && index === match.current;
            const won = match.winner === index;
            return (
              <li
                key={index}
                aria-current={active ? 'true' : undefined}
                className={`flex min-w-0 flex-col justify-between rounded-2xl p-3 sm:p-5 ${active || won ? 'bg-emerald-400 text-emerald-950' : 'bg-white/10'}`}
              >
                <div className="flex items-baseline justify-between gap-2 font-semibold">
                  <span className="truncate">{nameOf(index)}</span>
                  {config.legsToWin > 1 ? (
                    <span className="shrink-0 text-sm tabular-nums">
                      {labels.legs} {player.legs}
                    </span>
                  ) : null}
                </div>
                <p className={`font-bold leading-none tracking-tight tabular-nums ${compact ? 'my-2 text-5xl sm:text-7xl' : 'my-3 text-6xl sm:text-8xl'}`}>
                  {player.remaining}
                </p>
                <dl className="grid gap-0.5 text-sm">
                  <div className="flex justify-between gap-2">
                    <dt>{labels.average}</dt>
                    <dd className="font-semibold tabular-nums">{player.visits ? numberFormat.format(player.points / player.visits) : '-'}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>{labels.best}</dt>
                    <dd className="font-semibold tabular-nums">{player.visits ? player.best : '-'}</dd>
                  </div>
                </dl>
              </li>
            );
          })}
        </ol>

        <div className="grid content-start gap-3">
          <p role="status" className={`min-h-6 text-base font-semibold ${error ? 'text-amber-300' : 'text-white'}`}>
            {status}
          </p>
          {finished ? (
            <button type="button" className="min-h-14 rounded-xl bg-emerald-400 text-lg font-bold text-emerald-950 transition hover:bg-emerald-300" onClick={begin}>
              <RotateCcw size={18} className="mr-2 inline" aria-hidden />
              {labels.rematch}
            </button>
          ) : (
            <>
              <p className="flex min-h-7 flex-wrap justify-between gap-x-4 text-base text-emerald-100">
                <span className="min-w-0 truncate">
                  <strong className="text-white">{nameOf(match.current)}</strong> {labels.toThrow}
                </span>
                {hint ? (
                  <span>
                    {labels.finishHint}: <strong className="text-white">{hint}</strong>
                  </span>
                ) : null}
              </p>
              <form className="flex gap-2" onSubmit={handleSubmit}>
                <input
                  ref={inputRef}
                  value={entry}
                  inputMode="none"
                  autoComplete="off"
                  aria-label={labels.visitScore}
                  placeholder="0"
                  className="min-h-14 w-full min-w-0 rounded-xl bg-white px-4 text-3xl font-bold tabular-nums text-slate-950 placeholder:text-slate-400"
                  onChange={(event) => type(event.target.value)}
                />
                <button type="submit" disabled={entry === ''} className="min-h-14 shrink-0 rounded-xl bg-emerald-400 px-5 text-lg font-bold text-emerald-950 transition hover:bg-emerald-300 active:scale-[0.97] disabled:bg-white/10 disabled:text-white/60">
                  {labels.enter}
                </button>
              </form>
              <div className="grid grid-cols-3 gap-2" onMouseDown={keepFocus}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
                  <button key={digit} type="button" className={keyClass} onClick={() => type(entry + digit)}>
                    {digit}
                  </button>
                ))}
                <button type="button" aria-label={labels.undo} title={labels.undo} disabled={visits.length === 0} className={`${keyClass} disabled:opacity-40`} onClick={undo}>
                  <Undo2 size={22} aria-hidden />
                </button>
                <button type="button" className={keyClass} onClick={() => type(entry + 0)}>
                  0
                </button>
                <button type="button" aria-label={labels.clear} title={labels.clear} className={keyClass} onClick={() => type(entry.slice(0, -1))}>
                  <Delete size={22} aria-hidden />
                </button>
              </div>
              <div className="grid grid-cols-5 gap-2" onMouseDown={keepFocus}>
                {QUICK_SCORES.map((score) => (
                  <button key={score} type="button" className="min-h-11 rounded-lg border border-white/20 text-base font-semibold tabular-nums transition hover:bg-white/10 active:scale-[0.97]" onClick={() => submit(score)}>
                    {score}
                  </button>
                ))}
                <button type="button" className="col-span-5 min-h-11 rounded-lg border border-white/20 text-base font-semibold transition hover:bg-white/10 active:scale-[0.97]" onClick={() => submit(0)}>
                  {labels.bust}
                </button>
              </div>
            </>
          )}
          {finished ? (
            <button type="button" className="min-h-12 rounded-xl border border-white/20 font-semibold transition hover:bg-white/10" onClick={undo}>
              <Undo2 size={18} className="mr-2 inline" aria-hidden />
              {labels.undo}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
