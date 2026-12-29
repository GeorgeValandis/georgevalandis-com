'use client';

import { Bell, Check, Droplet, Footprints, Pause, Play, RotateCcw, Volume2, VolumeX, Wind } from 'lucide-react';
import Image from 'next/image';
import { type CSSProperties, useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import app from './glanceaway-app/app.module.css';
import styles from './glanceaway-app/timer.module.css';
import { APP_ICON, Arc, BreakArtwork } from './glanceaway-app/ui';

const FOCUS_OPTIONS = [20, 30, 45, 60] as const;
const BREAK_OPTIONS = [20, 60, 300] as const;
/** A break that ended this long ago was missed (laptop asleep, tab frozen), so it does not count. */
const MISSED_BREAK_GRACE_SECONDS = 10;
const TICK_MS = 250;
/** How long "break complete" stays before the page returns to the running timer. */
const DONE_SCREEN_MS = 6000;
const GOAL_PILLS = 6;
const BREAKS_STORAGE_KEY = 'glanceaway-timer-breaks';
const BREAKS_EVENT = 'glanceaway-timer-breaks';

/** Worker timers are not throttled like timers in a background tab. */
const TICK_WORKER_SOURCE =
  'let t;onmessage=function(e){clearInterval(t);if(e.data>0){t=setInterval(function(){postMessage(0)},e.data)}}';

type Phase = 'idle' | 'focus' | 'break';
type NotifyState = 'unsupported' | NotificationPermission;
type FocusMinutes = (typeof FOCUS_OPTIONS)[number];
type BreakSeconds = (typeof BREAK_OPTIONS)[number];
type TimerLocale = 'en' | 'de';

type BreakKind = 'look' | 'move' | 'drink' | 'breathe';

type EyeBreakTimerProps = {
  /** Download link for the quiet app line under the timer. */
  storeHref?: string;
  locale?: TimerLocale;
};

/** Longer breaks change what they ask for, like the breaks in the app. */
const BREAK_STEPS: Record<BreakSeconds, BreakKind[]> = {
  20: ['look'],
  60: ['move', 'look'],
  300: ['move', 'drink', 'breathe', 'look'],
};
const STEP_ICONS = { move: Footprints, drink: Droplet, breathe: Wind };

const formatBreak = (seconds: number) => (seconds < 60 ? `${seconds} s` : `${seconds / 60} min`);

const STRINGS = {
  en: {
    notifyTitle: 'Time to look away',
    notifyBody: (length: string) => `Look at something about 20 feet away for ${length}.`,
    titleBreak: 'Look away',
    titleFocus: 'Focus',
    paused: 'Paused',
    start: 'Start',
    resume: 'Resume',
    pause: 'Pause',
    reset: 'Reset',
    ready: 'Ready',
    breaksToday: (count: number) => (count === 1 ? '1 break today' : `${count} breaks today`),
    notify: 'Notify me',
    notifyOn: 'Notifications on',
    notifyBlocked: 'Notifications blocked',
    soundOn: 'Sound on',
    soundOff: 'Sound off',
    intervalGroup: 'Time between breaks',
    breakGroup: 'Break length',
    intervalShort: 'Every',
    breakShort: 'Break',
    tryBreak: 'Try a break now',
    resetTitle: { 20: '20-SECOND RESET', 60: '1-MINUTE RESET', 300: '5-MINUTE RESET' },
    steps: {
      look: ['Look at the farthest thing you can see', 'A window is ideal'],
      move: ['Get up, walk a few steps and stretch', 'Leave the screen for a moment'],
      drink: ['Drink a few sips of water', 'Take your time'],
      breathe: ['Breathe in slowly, then out even slower', 'Let your shoulders drop'],
    },
    skip: 'Skip break',
    doneTitle: 'BREAK COMPLETE',
    done: 'Reset complete',
    doneText: 'Your eyes had a moment to refocus.',
    continue: 'Continue',
    storeLine: 'No open tab needed: GlanceAway for iPhone and Mac',
  },
  de: {
    notifyTitle: 'Zeit, wegzuschauen',
    notifyBody: (length: string) => `Schau ${length} lang auf etwas, das etwa 6 Meter entfernt ist.`,
    titleBreak: 'Wegschauen',
    titleFocus: 'Fokus',
    paused: 'Pausiert',
    start: 'Start',
    resume: 'Weiter',
    pause: 'Anhalten',
    reset: 'Zurücksetzen',
    ready: 'Bereit',
    breaksToday: (count: number) => (count === 1 ? '1 Pause heute' : `${count} Pausen heute`),
    notify: 'Benachrichtigen',
    notifyOn: 'Benachrichtigung an',
    notifyBlocked: 'Benachrichtigung blockiert',
    soundOn: 'Ton an',
    soundOff: 'Ton aus',
    intervalGroup: 'Zeit zwischen den Pausen',
    breakGroup: 'Länge der Pause',
    intervalShort: 'Alle',
    breakShort: 'Pause',
    tryBreak: 'Pause ausprobieren',
    resetTitle: { 20: '20 SEKUNDEN PAUSE', 60: '1 MINUTE PAUSE', 300: '5 MINUTEN PAUSE' },
    steps: {
      look: ['Schau auf das Entfernteste, das du siehst', 'Am besten aus dem Fenster'],
      move: ['Steh auf, geh ein paar Schritte, streck dich', 'Kurz weg vom Bildschirm'],
      drink: ['Trink ein paar Schlucke Wasser', 'Lass dir Zeit'],
      breathe: ['Atme langsam ein und noch langsamer aus', 'Lass die Schultern sinken'],
    },
    skip: 'Pause überspringen',
    doneTitle: 'PAUSE GESCHAFFT',
    done: 'Geschafft',
    doneText: 'Deine Augen hatten einen Moment Ruhe.',
    continue: 'Weiter',
    storeLine: 'Auch ohne offenen Tab: GlanceAway für iPhone und Mac',
  },
} as const;

const subscribeNothing = () => () => undefined;
// Phone browsers expose the API but only deliver notifications from a service worker.
const readPermission = (): NotifyState =>
  'Notification' in window && !window.matchMedia('(pointer: coarse)').matches ? Notification.permission : 'unsupported';
// The server render cannot know whether notifications exist.
const serverPermission = (): NotifyState => 'unsupported';

function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.ceil(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

async function playChime(context: AudioContext | null, notes: number[]) {
  if (!context) return;
  try {
    if (context.state !== 'running') await context.resume();
  } catch {
    return;
  }
  const start = context.currentTime + 0.02;
  notes.forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const noteStart = start + index * 0.22;
    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0, noteStart);
    gain.gain.linearRampToValueAtTime(0.18, noteStart + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 1.1);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(noteStart);
    oscillator.stop(noteStart + 1.2);
  });
}

function notifyBreak(text: (typeof STRINGS)[TimerLocale], breakSeconds: number) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  if (!document.hidden && document.hasFocus()) return;
  try {
    new Notification(text.notifyTitle, {
      body: text.notifyBody(formatBreak(breakSeconds)),
      icon: '/apps/glanceaway-app-icon.png',
      tag: 'eye-break',
    });
  } catch {
    // Some mobile browsers only allow notifications from a service worker.
  }
}

function localDay(): string {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}

/** Breaks taken today, kept in localStorage so the count survives a reload. */
function readBreaksToday(): number {
  try {
    const stored = JSON.parse(window.localStorage.getItem(BREAKS_STORAGE_KEY) ?? 'null') as {
      day?: string;
      count?: number;
    } | null;
    return stored?.day === localDay() && typeof stored.count === 'number' ? stored.count : 0;
  } catch {
    return 0;
  }
}

function addBreakToday() {
  try {
    window.localStorage.setItem(BREAKS_STORAGE_KEY, JSON.stringify({ day: localDay(), count: readBreaksToday() + 1 }));
  } catch {
    // Private mode or blocked storage: the count just does not persist.
  }
  window.dispatchEvent(new Event(BREAKS_EVENT));
}

function subscribeBreaks(onChange: () => void) {
  window.addEventListener(BREAKS_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(BREAKS_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

const serverBreaks = () => 0;

/** Calls onTick every TICK_MS, from a worker when possible so background tabs keep time. */
function startTicker(onTick: () => void): () => void {
  let worker: Worker | null = null;
  let url: string | null = null;
  try {
    url = URL.createObjectURL(new Blob([TICK_WORKER_SOURCE], { type: 'text/javascript' }));
    worker = new Worker(url);
    worker.onmessage = onTick;
    worker.postMessage(TICK_MS);
  } catch {
    worker = null;
  }
  const interval = worker ? null : window.setInterval(onTick, TICK_MS);
  return () => {
    if (worker) {
      worker.postMessage(0);
      worker.terminate();
    }
    if (url) URL.revokeObjectURL(url);
    if (interval !== null) window.clearInterval(interval);
  };
}

export default function EyeBreakTimer({ storeHref, locale = 'en' }: EyeBreakTimerProps) {
  const text = STRINGS[locale];
  const [focusMinutes, setFocusMinutes] = useState<FocusMinutes>(20);
  const [breakSeconds, setBreakSeconds] = useState<BreakSeconds>(20);
  const [phase, setPhase] = useState<Phase>('idle');
  const [paused, setPaused] = useState(false);
  const [remaining, setRemaining] = useState(20 * 60);
  const breaksDone = useSyncExternalStore(subscribeBreaks, readBreaksToday, serverBreaks);
  const browserPermission = useSyncExternalStore(subscribeNothing, readPermission, serverPermission);
  const [answeredPermission, setAnsweredPermission] = useState<NotifyState | null>(null);
  const notifyState = answeredPermission ?? browserPermission;

  const [sound, setSound] = useState(true);
  const [justDone, setJustDone] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  /** A break tried before pressing start returns to the stopped timer. */
  const tryoutRef = useRef(false);
  const deadlineRef = useRef<number | null>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const originalTitleRef = useRef<string | null>(null);
  const lastTitleRef = useRef<string | null>(null);

  const focusSeconds = focusMinutes * 60;
  const total = phase === 'break' ? breakSeconds : focusSeconds;
  const progress = phase === 'idle' ? 0 : 1 - remaining / total;
  const running = phase !== 'idle' && !paused;

  const startPhase = useCallback(
    (next: Exclude<Phase, 'idle'>) => {
      const seconds = next === 'break' ? breakSeconds : focusSeconds;
      deadlineRef.current = Date.now() + seconds * 1000;
      setRemaining(seconds);
      setPhase(next);
      setPaused(false);
    },
    [breakSeconds, focusSeconds]
  );

  const stop = useCallback(() => {
    deadlineRef.current = null;
    setPhase('idle');
    setPaused(false);
    setRemaining(focusSeconds);
  }, [focusSeconds]);

  const leaveBreak = useCallback(() => {
    if (tryoutRef.current) stop();
    else startPhase('focus');
    tryoutRef.current = false;
  }, [startPhase, stop]);

  // Tick against the wall clock; the worker keeps ticking in background tabs.
  useEffect(() => {
    if (!running) return;

    const tick = () => {
      if (deadlineRef.current === null) return;
      const left = (deadlineRef.current - Date.now()) / 1000;

      if (left > 0) {
        setRemaining(left);
        return;
      }

      if (phase === 'focus') {
        startPhase('break');
        if (sound) void playChime(audioRef.current, [660, 880]);
        notifyBreak(text, breakSeconds);
      } else {
        leaveBreak();
        if (sound) void playChime(audioRef.current, [880, 660]);
        if (left > -MISSED_BREAK_GRACE_SECONDS) {
          addBreakToday();
          setJustDone(true);
        }
      }
    };

    tick();
    const stopTicker = startTicker(tick);
    document.addEventListener('visibilitychange', tick);
    return () => {
      stopTicker();
      document.removeEventListener('visibilitychange', tick);
    };
  }, [running, phase, startPhase, leaveBreak, text, breakSeconds, sound]);

  useEffect(() => {
    if (!justDone) return;
    const timer = window.setTimeout(() => setJustDone(false), DONE_SCREEN_MS);
    return () => window.clearTimeout(timer);
  }, [justDone]);

  // The break covers the whole page; a modal dialog also keeps focus and Escape in one place.
  const showBreak = phase === 'break' || justDone;
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (showBreak && !dialog.open) dialog.showModal();
    if (!showBreak && dialog.open) dialog.close();
  }, [showBreak]);

  // Countdown in the tab title, restored when the timer stops.
  useEffect(() => {
    if (originalTitleRef.current === null) {
      originalTitleRef.current = document.title;
    }
    if (phase === 'idle') {
      document.title = originalTitleRef.current;
      lastTitleRef.current = null;
      return;
    }
    const label = phase === 'break' ? text.titleBreak : text.titleFocus;
    const title = `${paused ? text.paused : formatTime(remaining)} · ${label}`;
    document.title = title;
    lastTitleRef.current = title;
  }, [phase, paused, remaining, text]);

  // On unmount, restore the title only if it is still ours (not the next page's).
  useEffect(
    () => () => {
      if (originalTitleRef.current !== null && document.title === lastTitleRef.current) {
        document.title = originalTitleRef.current;
      }
      void audioRef.current?.close();
    },
    []
  );

  const ensureAudio = () => {
    if (!audioRef.current) {
      const AudioCtor =
        window.AudioContext ??
        (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      audioRef.current = AudioCtor ? new AudioCtor() : null;
    }
    void audioRef.current?.resume().catch(() => undefined);
  };

  const handlePrimary = () => {
    ensureAudio();

    if (phase === 'idle') {
      startPhase('focus');
      return;
    }

    if (paused) {
      deadlineRef.current = Date.now() + remaining * 1000;
      setPaused(false);
    } else {
      setPaused(true);
    }
  };

  const handleTryBreak = () => {
    ensureAudio();
    if (sound) void playChime(audioRef.current, [660, 880]);
    tryoutRef.current = phase === 'idle';
    startPhase('break');
  };

  const handleLeaveBreak = () => {
    if (justDone) setJustDone(false);
    else leaveBreak();
  };

  const handleNotify = () => {
    if (!('Notification' in window) || notifyState !== 'default') return;
    Notification.requestPermission()
      .then(setAnsweredPermission)
      .catch(() => undefined);
  };

  const handleChooseFocus = (minutes: FocusMinutes) => {
    if (phase !== 'idle') return;
    setFocusMinutes(minutes);
    setRemaining(minutes * 60);
  };

  const primaryLabel = phase === 'idle' ? text.start : paused ? text.resume : text.pause;
  const idle = phase === 'idle';
  const steps = BREAK_STEPS[breakSeconds];
  const step = steps[Math.min(steps.length - 1, Math.floor((phase === 'break' ? progress : 0) * steps.length))];
  const StepIcon = step === 'look' ? null : STEP_ICONS[step];
  const [instruction, hint] = text.steps[step];
  const notifyLabel =
    notifyState === 'granted' ? text.notifyOn : notifyState === 'denied' ? text.notifyBlocked : text.notify;

  return (
    <div className={`${app.dark} ${styles.timer}`}>
      <div className={styles.status}>
        <span aria-live="polite">
          <i data-on={running} />
          {idle ? text.ready : paused ? text.paused : text.titleFocus}
        </span>
        <span className="text-(--soft)">{text.breaksToday(breaksDone)}</span>
      </div>

      <p className={styles.clock} role="timer" aria-live="off">
        {formatTime(phase === 'focus' ? remaining : focusSeconds)}
      </p>

      <div className={styles.eye} data-running={running}>
        <Arc progress={phase === 'focus' ? progress : 0} width={5} />
        <Image src={APP_ICON} alt="" width={256} height={256} priority />
      </div>

      <div className={styles.pills} aria-hidden="true">
        {Array.from({ length: GOAL_PILLS }, (_, index) => (
          <i key={index} data-on={index < breaksDone} />
        ))}
      </div>

      <div className={styles.options} data-locked={!idle}>
        <div role="group" aria-label={text.intervalGroup}>
          <span aria-hidden="true">{text.intervalShort}</span>
          {FOCUS_OPTIONS.map((minutes) => (
            <button
              key={minutes}
              type="button"
              aria-pressed={minutes === focusMinutes}
              disabled={!idle}
              onClick={() => handleChooseFocus(minutes)}
            >
              {minutes} min
            </button>
          ))}
        </div>
        <div role="group" aria-label={text.breakGroup}>
          <span aria-hidden="true">{text.breakShort}</span>
          {BREAK_OPTIONS.map((seconds) => (
            <button
              key={seconds}
              type="button"
              aria-pressed={seconds === breakSeconds}
              disabled={!idle}
              onClick={() => setBreakSeconds(seconds)}
            >
              {formatBreak(seconds)}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.controls}>
        <button type="button" onClick={handlePrimary} className={`${app.button} ${app.primary} flex-1`}>
          {running ? <Pause size={18} fill="currentColor" strokeWidth={0} /> : <Play size={18} fill="currentColor" strokeWidth={0} />}
          {primaryLabel}
        </button>
        {idle ? null : (
          <button type="button" onClick={stop} aria-label={text.reset} title={text.reset} className={`${app.button} ${app.quiet} !w-14 !px-0`}>
            <RotateCcw size={18} />
          </button>
        )}
      </div>

      <div className={styles.extras}>
        <button type="button" onClick={handleTryBreak}>
          {text.tryBreak}
        </button>
        <button type="button" onClick={() => setSound((on) => !on)}>
          {sound ? <Volume2 size={16} aria-hidden="true" /> : <VolumeX size={16} aria-hidden="true" />}
          {sound ? text.soundOn : text.soundOff}
        </button>
        {notifyState !== 'unsupported' ? (
          <button type="button" onClick={handleNotify} disabled={notifyState !== 'default'}>
            <Bell size={16} aria-hidden="true" />
            {notifyLabel}
          </button>
        ) : null}
      </div>

      {storeHref ? (
        <a href={storeHref} target="_blank" rel="nofollow noopener noreferrer" className={styles.appLine}>
          {text.storeLine}
        </a>
      ) : null}

      <dialog
        ref={dialogRef}
        aria-label={text.titleBreak}
        className={`${app.dark} ${styles.break}`}
        style={{ '--kind': justDone ? 'var(--look)' : `var(--${step})` } as CSSProperties}
        onCancel={(event) => {
          event.preventDefault();
          handleLeaveBreak();
        }}
      >
        <p className={styles.breakTitle}>{justDone ? text.doneTitle : text.resetTitle[breakSeconds]}</p>
        <div className={styles.art} key={step}>
          {StepIcon && !justDone ? <StepIcon strokeWidth={1.7} aria-hidden="true" /> : <BreakArtwork />}
        </div>
        <div className={styles.ring}>
          <Arc progress={justDone ? 1 : progress} width={5} dot />
          <span>
            {justDone ? (
              <Check strokeWidth={3} aria-hidden="true" />
            ) : breakSeconds < 60 ? (
              Math.max(1, Math.ceil(remaining))
            ) : (
              formatTime(remaining)
            )}
          </span>
        </div>
        <p className={styles.instruction} aria-live="polite">
          {justDone ? text.done : instruction}
        </p>
        <p className={styles.hint}>{justDone ? text.doneText : hint}</p>
        <button type="button" onClick={handleLeaveBreak} className={`${app.button} ${justDone ? app.primary : styles.skip}`}>
          {justDone ? text.continue : text.skip}
        </button>
      </dialog>
    </div>
  );
}
