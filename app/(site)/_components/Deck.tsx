'use client';
import { useEffect, useState } from 'react';
import { BrowserFrame } from './Frames';

type Item = { demo: string; name: string; href: string; url?: string };

/** Cover-flow of three projects. Auto-advances; pauses on hover and when reduced motion is requested. */
export default function Deck({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % items.length), 4200);
    return () => clearInterval(t);
  }, [paused, items.length]);

  return (
    <div className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative mx-auto aspect-[16/11] w-full max-w-[880px] [perspective:2000px]">
        {items.map((it, i) => {
          const pos = (i - active + items.length) % items.length; // 0 front, 1 right, 2 left
          const style =
            pos === 0
              ? 'z-30 [transform:translateX(0)_translateZ(0)_rotateY(0deg)] opacity-100'
              : pos === 1
              ? 'z-20 [transform:translateX(34%)_translateZ(-260px)_rotateY(-24deg)] opacity-70 hover:opacity-100'
              : 'z-10 [transform:translateX(-34%)_translateZ(-260px)_rotateY(24deg)] opacity-70 hover:opacity-100';
          return (
            <button
              key={it.demo}
              type="button"
              onClick={() => (pos === 0 ? (window.location.href = it.href) : setActive(i))}
              className={`absolute inset-x-[6%] top-0 block cursor-pointer transition-all duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] [transform-style:preserve-3d] ${style}`}
            >
              <span className="sr-only">{pos === 0 ? `Abrir o site ${it.name}` : `Mostrar ${it.name}`}</span>
              <BrowserFrame src={`shots/${it.demo}-desk.webp`} alt="" url={it.url ?? `${it.demo}.exemplo.com.br`} priority={i === 0} />
            </button>
          );
        })}
      </div>
      <div className="mt-6 flex items-center justify-center gap-3" role="tablist" aria-label="Escolher projeto">
        {items.map((it, i) => (
          <button key={it.demo} role="tab" aria-selected={i === active} onClick={() => setActive(i)} className={`h-11 whitespace-nowrap rounded-full px-3 text-xs sm:px-4 sm:text-sm transition-colors ${i === active ? 'bg-[var(--ink)] text-[var(--paper)]' : 'text-[var(--ink)]/60 hover:text-[var(--ink)]'}`}>
            {it.name.split(' ')[0]}<span className="hidden sm:inline"> {it.name.split(' ').slice(1).join(' ')}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
