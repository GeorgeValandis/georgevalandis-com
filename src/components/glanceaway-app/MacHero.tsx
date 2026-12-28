'use client';

import GlanceAwayHorizon from '@/components/GlanceAwayHorizon';
import { Check, ExternalLink, Footprints, Pause } from 'lucide-react';
import Image from 'next/image';
import { ReactNode, useEffect, useRef, useState } from 'react';
import styles from './app.module.css';
import { BreakArtwork } from './ui';

const BREAK_SECONDS = 20;
const SKIP_HOLD_MS = 3000;
const SESSION_SECONDS = 20 * 60;
const SESSION_START = 14 * 60 + 18;

type Phase = 'work' | 'break' | 'done';

function Arc({ progress, width, dot = false }: { progress: number; width: number; dot?: boolean }) {
  const radius = 50 - width / 2;
  const length = 2 * Math.PI * radius;
  const angle = progress * 2 * Math.PI;
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r={radius} fill="none" stroke="var(--track)" strokeWidth={width} />
      <circle
        cx="50"
        cy="50"
        r={radius}
        fill="none"
        stroke="#2bc39c"
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={length}
        strokeDashoffset={length * (1 - progress)}
      />
      {dot && progress > 0.01 && progress < 1 ? (
        <circle cx={50 + radius * Math.cos(angle)} cy={50 + radius * Math.sin(angle)} r="4" fill="#fff" />
      ) : null}
    </svg>
  );
}

/** Hero whose Mac display runs GlanceAway: a ticking session and, on request, a real 20-second break. */
export default function MacHero({
  header,
  headline,
  intro,
  availability,
  storeHref,
  storeLabel,
}: {
  header: ReactNode;
  headline: string;
  intro: string;
  availability: string;
  storeHref?: string;
  storeLabel: string;
}) {
  const [phase, setPhase] = useState<Phase>('work');
  const [session, setSession] = useState(SESSION_START);
  const [elapsed, setElapsed] = useState(0);
  const [holding, setHolding] = useState(false);
  const displayRef = useRef<HTMLDivElement>(null);
  const actionRef = useRef<HTMLButtonElement>(null);
  const startRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (phase !== 'work') return;
    const timer = window.setInterval(() => setSession((left) => (left > 1 ? left - 1 : SESSION_SECONDS)), 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'break') return;
    const startedAt = performance.now();
    let frame = 0;
    const tick = () => {
      const seconds = (performance.now() - startedAt) / 1000;
      setElapsed(Math.min(seconds, BREAK_SECONDS));
      if (seconds >= BREAK_SECONDS) setPhase('done');
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  useEffect(() => {
    if (!holding) return;
    const timer = window.setTimeout(() => {
      setHolding(false);
      setPhase('work');
      startRef.current?.focus({ preventScroll: true });
    }, SKIP_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [holding]);

  const startBreak = () => {
    setElapsed(0);
    setPhase('break');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    displayRef.current?.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
    // The button becomes focusable once the break screen is visible.
    window.setTimeout(() => actionRef.current?.focus({ preventScroll: true }), 60);
  };

  const finish = () => {
    setPhase('work');
    setSession(SESSION_SECONDS);
    startRef.current?.focus({ preventScroll: true });
  };

  const done = phase === 'done';
  const pills = ['var(--look)', 'var(--drink)', 'var(--look)', 'var(--move)', done ? 'var(--look)' : '', ''];

  return (
    <section data-phase={phase} className={`${styles.dark} ${styles.hero}`}>
      {header}
      <div className={`${styles.copy} mx-auto max-w-5xl px-6 pb-12 pt-10 text-center sm:pt-14`} inert={phase === 'break'}>
        <h1 className="ga-rise text-balance text-[2.6rem] font-bold leading-[1.05] tracking-[-0.035em] sm:text-6xl">
          {headline}
        </h1>
        <p className="ga-rise mx-auto mt-6 max-w-2xl text-pretty text-lg leading-8 text-(--soft) [animation-delay:80ms]">
          {intro}
        </p>
        <div className="ga-rise mt-8 flex flex-wrap justify-center gap-3 [animation-delay:160ms]">
          {storeHref ? (
            <a
              href={storeHref}
              target="_blank"
              suppressHydrationWarning
              rel="noopener noreferrer"
              className={`${styles.button} ${styles.primary}`}
            >
              {storeLabel}
              <ExternalLink size={17} />
            </a>
          ) : null}
          <button ref={startRef} type="button" onClick={startBreak} className={`${styles.button} ${styles.quiet}`}>
            Try a 20-second break
          </button>
        </div>
        <p className="mt-5 text-sm leading-6 text-(--soft)">{availability}</p>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-8 sm:pb-28">
        <div ref={displayRef} className={styles.display}>
          <div className={styles.screen} data-phase={phase}>
            <GlanceAwayHorizon />
            <div aria-hidden="true">
              <div className={styles.menubar}>
                <strong>Finder</strong>
                <span className={styles.wide}>File</span>
                <span className={styles.wide}>Edit</span>
                <span className={styles.wide}>View</span>
                <span className="ml-auto">9:41</span>
              </div>
              <div className={styles.island}>
                <div className={styles.status}>
                  <span>
                    <i className="h-[0.5em] w-[0.5em] rounded-full bg-(--move)" />
                    Working
                  </span>
                  <span className="text-(--soft)">
                    <Footprints className="text-(--move)" />
                    Stand up in 24 min
                  </span>
                </div>
                <p className={styles.clock}>
                  {Math.floor(session / 60)}:{(session % 60).toString().padStart(2, '0')}
                </p>
                <div className={styles.eye}>
                  <Arc progress={1 - session / SESSION_SECONDS} width={5} />
                  <Image src="/apps/glanceaway/art/app-icon.webp" alt="" width={256} height={256} priority />
                </div>
                <div className={styles.card}>
                  <span className="font-semibold text-(--soft)">Today&apos;s breaks</span>
                  <div className={styles.pills}>
                    {pills.map((color, index) => (
                      <i key={index} style={color ? { backgroundColor: color } : undefined} />
                    ))}
                  </div>
                </div>
                <div className={`${styles.card} ${styles.control}`}>
                  20 min <span className="mx-[0.7em] h-[1em] w-px bg-white/20" /> 20 s
                  <span className={styles.play}>
                    <Pause fill="currentColor" strokeWidth={0} />
                  </span>
                </div>
              </div>
            </div>

            <div className={styles.overlay} inert={phase === 'work'}>
              <p className={styles.overlayTitle}>{done ? 'BREAK COMPLETE' : '20-SECOND RESET'}</p>
              <BreakArtwork className={styles.art} />
              <div className={styles.ring}>
                <Arc progress={done ? 1 : elapsed / BREAK_SECONDS} width={6} dot />
                <span aria-hidden="true">{done ? <Check strokeWidth={3} /> : Math.max(1, Math.ceil(BREAK_SECONDS - elapsed))}</span>
              </div>
              <p className={styles.instruction} aria-live="polite">
                {done ? 'Reset complete' : 'Look at the farthest thing you can see'}
              </p>
              <p className={styles.sub}>{done ? 'Your eyes had a moment to refocus.' : 'Farthest object'}</p>
              {done ? (
                <button type="button" onClick={finish} className={`${styles.button} ${styles.primary} relative mt-6`}>
                  Continue
                </button>
              ) : (
                <button
                  ref={actionRef}
                  type="button"
                  className={styles.skip}
                  data-holding={holding}
                  onPointerDown={() => setHolding(true)}
                  onPointerUp={() => setHolding(false)}
                  onPointerLeave={() => setHolding(false)}
                  onPointerCancel={() => setHolding(false)}
                  onContextMenu={(event) => event.preventDefault()}
                  onKeyDown={(event) => {
                    if (event.key === ' ' || event.key === 'Enter') {
                      event.preventDefault();
                      setHolding(true);
                    }
                  }}
                  onKeyUp={() => setHolding(false)}
                  onBlur={() => setHolding(false)}
                >
                  <span>Hold to skip</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
