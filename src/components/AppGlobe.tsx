'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, type CSSProperties } from 'react';

export type AppGlobeItem = { slug: string; title: string; href: string; icon: string };

const TILT = -0.28;
const TURN_SPEED = 0.2; // rad/s, one turn takes about half a minute
const GOLDEN_ANGLE = 2.399963;

/** Position on the turning sphere. x and y are percent of the stage width, seen from its centre. */
function place(index: number, count: number, turn: number) {
  const height = 1 - (2 * (index + 0.5)) / count;
  const ring = Math.sqrt(1 - height * height);
  const angle = index * GOLDEN_ANGLE - turn;
  const x = ring * Math.cos(angle);
  const depth = ring * Math.sin(angle);
  const y = height * Math.cos(TILT) - depth * Math.sin(TILT);
  const z = height * Math.sin(TILT) + depth * Math.cos(TILT);
  const zoom = 1 / (1 - z * 0.28);
  return { x: x * zoom * 38.5, y: y * zoom * 38.5, z, scale: zoom * (0.86 + 0.1 * z), dim: (1 - z) * 0.4 };
}

function itemStyle(index: number, count: number, turn: number, lift: number) {
  const { x, y, z, scale, dim } = place(index, count, turn);
  const size = scale * (1 + 0.14 * lift);
  return {
    transform: `translate(${x.toFixed(2)}cqw, ${y.toFixed(2)}cqw) scale(${size.toFixed(3)})`,
    zIndex: Math.round(500 + z * 300) + (lift > 0.02 ? 400 : 0),
    '--globe-scale': size.toFixed(3),
    '--globe-dim': (dim * (1 - lift)).toFixed(3),
    '--globe-lift': lift.toFixed(3),
  };
}

export default function AppGlobe({ items, label }: { items: readonly AppGlobeItem[]; label: string }) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const nodes = Array.from(list.children) as HTMLElement[];
    const lifts = nodes.map(() => 0);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let active = -1;
    let turn = 0;
    let speed = reducedMotion.matches ? 0 : 1;
    let last = 0;
    let frame = 0;
    let lastPointer = 'mouse';

    const indexOf = (target: EventTarget | null) =>
      target instanceof Element ? nodes.findIndex((node) => node.contains(target)) : -1;

    const draw = (now: number) => {
      const step = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      const targetSpeed = active >= 0 || reducedMotion.matches ? 0 : 1;
      speed += (targetSpeed - speed) * Math.min(1, step * 5);
      turn += step * speed * TURN_SPEED;
      nodes.forEach((node, index) => {
        lifts[index] += ((index === active ? 1 : 0) - lifts[index]) * Math.min(1, step * 9);
        const { transform, zIndex, ...vars } = itemStyle(index, nodes.length, turn, lifts[index]);
        node.style.transform = transform;
        node.style.zIndex = String(zIndex);
        for (const [name, value] of Object.entries(vars)) node.style.setProperty(name, value);
      });
      frame = requestAnimationFrame(draw);
    };

    // Only runs while the section is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    observer.observe(list);

    const onPointerOver = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') active = indexOf(event.target);
    };
    const onPointerLeave = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') active = -1;
    };
    const onPointerDown = (event: PointerEvent) => {
      lastPointer = event.pointerType;
      if (event.pointerType !== 'mouse' && indexOf(event.target) < 0) active = -1;
    };
    // Touch has no hover: the first tap stops the globe and shows the name, the second one opens the app.
    const onClick = (event: MouseEvent) => {
      const index = indexOf(event.target);
      if (index < 0 || event.detail === 0 || lastPointer === 'mouse' || index === active) return;
      event.preventDefault();
      event.stopPropagation();
      active = index;
    };
    const onFocusIn = (event: FocusEvent) => {
      if (event.target instanceof Element && event.target.matches(':focus-visible')) active = indexOf(event.target);
    };
    const onFocusOut = () => { active = -1; };

    list.addEventListener('pointerover', onPointerOver);
    list.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('pointerdown', onPointerDown);
    list.addEventListener('click', onClick, true);
    list.addEventListener('focusin', onFocusIn);
    list.addEventListener('focusout', onFocusOut);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      list.removeEventListener('pointerover', onPointerOver);
      list.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('pointerdown', onPointerDown);
      list.removeEventListener('click', onClick, true);
      list.removeEventListener('focusin', onFocusIn);
      list.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  return (
    <div className="app-globe">
      <style>{`
        .app-globe { position: relative; container-type: inline-size; aspect-ratio: 1; width: 100%; }
        .app-globe::before {
          content: ''; position: absolute; inset: -50%; pointer-events: none;
          background: radial-gradient(closest-side, #5a2a12 0, #3c1e10 26%, #24150f 50%, #140f11 70%, #090b12 87%, #050a13 100%);
        }
        .app-globe ul { position: absolute; inset: 0; isolation: isolate; }
        .app-globe li { position: absolute; left: 42.25%; top: 42.25%; width: 15.5%; height: 15.5%; will-change: transform; }
        .app-globe a { position: relative; display: block; height: 100%; border-radius: 23.5%; }
        .app-globe img { width: 100%; height: 100%; border-radius: 23.5%; object-fit: cover; background: #f6e7d3; box-shadow: 0 8px 24px #0006; }
        /* This icon file is a cut-out without its own background and margin. */
        .app-globe a[href*='topf-budget'] img { padding: 11%; object-fit: contain; }
        .app-globe a::after {
          content: ''; position: absolute; inset: 0; border-radius: 23.5%; background: #120b0a; opacity: var(--globe-dim);
        }
        .app-globe span {
          position: absolute; left: 50%; top: 100%; padding: 4px 12px; border-radius: 20px; background: #120c0ce6;
          color: #f7f3ec; font-size: 15px; font-weight: 550; line-height: 1.4; white-space: nowrap; pointer-events: none;
          transform-origin: top; transform: translateX(-50%) scale(calc(1 / var(--globe-scale))) translateY(10px);
          opacity: var(--globe-lift);
        }
      `}</style>
      <ul ref={listRef} aria-label={label}>
        {items.map((item, index) => (
          <li key={item.slug} style={itemStyle(index, items.length, 0, 0) as CSSProperties} suppressHydrationWarning>
            <Link href={item.href} prefetch={false} draggable={false}>
              <Image src={item.icon} alt="" width={120} height={120} draggable={false} />
              <span>{item.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
