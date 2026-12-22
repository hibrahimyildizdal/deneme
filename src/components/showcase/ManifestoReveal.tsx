'use client';

import { useEffect, useRef, useState } from 'react';

interface Props {
  text: string;
  accentWord: string;
}

export function ManifestoReveal({ text, accentWord }: Props) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  const words = text.split(/\s+/).filter(Boolean);
  const normalizedAccent = accentWord.trim().toLowerCase();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(1);
      return;
    }

    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.15;
      const total = Math.max(1, rect.height * 0.55 + (start - end));
      const p = (start - rect.top) / total;
      setProgress(Math.max(0, Math.min(1, p)));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="manifesto" ref={sectionRef} className="manifesto-section">
      <div className="section-container">
        <p className="manifesto-text">
          {words.map((word, idx) => {
            const threshold = idx / Math.max(1, words.length);
            const local = Math.max(0, Math.min(1, (progress - threshold * 0.82) / 0.22));
            const opacity = 0.22 + local * 0.78;
            const blur = (1 - local) * 4.5;
            const clean = word.toLowerCase().replace(/[.,;:!?'"’]/g, '');
            const isAccent = normalizedAccent && clean === normalizedAccent.replace(/[.,;:!?'"’]/g, '');

            return (
              <span
                key={`${word}-${idx}`}
                className={`manifesto-word ${isAccent ? 'is-accent' : ''}`}
                style={{
                  opacity,
                  filter: `blur(${blur.toFixed(2)}px)`,
                }}
              >
                {word}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
