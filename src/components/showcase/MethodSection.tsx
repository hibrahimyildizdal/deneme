'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, MousePointer2, Sparkles } from 'lucide-react';
import type { LighthouseScores, MethodStep } from '@/types/cms';

interface Props {
  title: string;
  accent: string;
  steps: MethodStep[];
  scores: LighthouseScores;
  revisionsTitle: string;
  revisionsDescription: string;
  satisfactionRate: number;
  satisfactionLabel: string;
}

function LighthouseRing({ label, value, animate }: { label: string; value: number; animate: boolean }) {
  const r = 33;
  const c = 2 * Math.PI * r;
  const target = animate ? c - (Math.min(100, Math.max(0, value)) / 100) * c : c;

  return (
    <div className="lh-ring-wrap">
      <div className="lh-ring">
        <svg width="78" height="78" viewBox="0 0 78 78" aria-hidden="true">
          <circle
            cx="39"
            cy="39"
            r={r}
            fill="none"
            stroke="rgba(255,255,255,0.09)"
            strokeWidth="5"
          />
          <circle
            cx="39"
            cy="39"
            r={r}
            fill="none"
            stroke="#22c55e"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={target}
            transform="rotate(-90 39 39)"
            style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1)' }}
          />
        </svg>
        <span>{animate ? value : 0}</span>
      </div>
      <small>{label}</small>
    </div>
  );
}

export function MethodSection({
  title,
  accent,
  steps,
  scores,
  revisionsTitle,
  revisionsDescription,
  satisfactionRate,
  satisfactionLabel,
}: Props) {
  const guaranteesRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = guaranteesRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) setInView(true);
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="metot" className="method-section">
      <div className="section-container">
        <h2 className="section-heading">
          {title}{' '}
          <span className="serif-italic gradient-text" style={{ fontWeight: 400 }}>
            {accent}
          </span>
        </h2>

        <div className="method-steps">
          {steps.map((step) => (
            <article
              key={step.id}
              className="method-card spotlight-card"
              onMouseMove={handleCardMove}
            >
              <div className="method-card-copy">
                <span className="method-step-num">{step.step_number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                {step.highlights?.length > 0 && (
                  <div className="method-highlights">
                    {step.highlights.map((h, i) => (
                      <span key={i} className="method-pill">
                        {h}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="method-mockup" aria-hidden="true">
                {step.mockup_type === 'listen' && (
                  <div className="mock-window">
                    <div className="mock-dots">
                      <span />
                      <span />
                      <span />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#a4a1a6' }}>
                      <span>15 dk Keşif Görüşmesi</span>
                      <span style={{ color: '#ff6a1a' }}>● Canlı</span>
                    </div>
                    <div className="waveform">
                      {[32, 68, 45, 92, 54, 78, 38, 86, 62, 48, 72, 35].map((h, i) => (
                        <span key={i} style={{ height: `${h}%` }} />
                      ))}
                    </div>
                    <div style={{ display: 'grid', gap: '0.45rem', fontSize: '0.78rem', color: '#d4d2d6' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <CheckCircle2 size={14} color="#22c55e" /> Hedef &amp; kapsam belirlendi
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <CheckCircle2 size={14} color="#22c55e" /> Zaman çizelgesi oluşturuldu
                      </span>
                    </div>
                  </div>
                )}

                {step.mockup_type === 'create' && (
                  <div className="mock-window" style={{ position: 'relative' }}>
                    <div className="mock-dots">
                      <span />
                      <span />
                      <span />
                    </div>
                    <div
                      style={{
                        borderRadius: '10px',
                        padding: '1rem',
                        border: '1px dashed rgba(255,178,122,0.45)',
                        background: 'rgba(255,106,26,0.06)',
                      }}
                    >
                      <div style={{ width: '58%', height: '10px', borderRadius: '99px', background: 'rgba(255,255,255,0.2)', marginBottom: '0.5rem' }} />
                      <div style={{ width: '84%', height: '24px', borderRadius: '8px', background: 'linear-gradient(90deg,#ffb27a,#ff6a1a,#ff2e7e)', opacity: 0.75, marginBottom: '0.75rem' }} />
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                        <div style={{ height: '42px', borderRadius: '8px', background: 'rgba(255,255,255,0.08)' }} />
                        <div style={{ height: '42px', borderRadius: '8px', background: 'rgba(255,255,255,0.08)' }} />
                      </div>
                    </div>
                    <div
                      style={{
                        position: 'absolute',
                        right: '26px',
                        bottom: '20px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        padding: '0.25rem 0.6rem',
                        borderRadius: '999px',
                        background: '#ff6a1a',
                        color: '#111',
                        fontSize: '0.72rem',
                        fontWeight: 600,
                      }}
                    >
                      <MousePointer2 size={12} /> Stüdyo
                    </div>
                  </div>
                )}

                {step.mockup_type === 'launch' && (
                  <div className="mock-window">
                    <div className="mock-dots">
                      <span />
                      <span />
                      <span />
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#a4a1a6', marginBottom: '0.6rem' }}>
                      Canlı Yayın • Vercel Edge
                    </div>
                    <div style={{ fontSize: '1.9rem', fontWeight: 600, letterSpacing: '-0.03em' }}>
                      +124% <span style={{ fontSize: '0.85rem', color: '#22c55e', fontWeight: 500 }}>dönüşüm</span>
                    </div>
                    <div
                      style={{
                        marginTop: '0.85rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        fontSize: '0.76rem',
                        padding: '0.35rem 0.7rem',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.07)',
                      }}
                    >
                      <Sparkles size={13} color="#ffb27a" /> Sınırsız revizyon dahil
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <div ref={guaranteesRef} className="guarantees-grid">
          <div className="guarantee-wide spotlight-card" onMouseMove={handleCardMove}>
            <div>
              <h3 style={{ fontSize: 'clamp(1.5rem, 2.2vw, 2rem)', fontWeight: 500 }}>
                Teknik SEO ve yüksek hız
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.45rem', maxWidth: '40ch' }}>
                Her teslim masaüstü ve mobilde Lighthouse standartlarında optimize edilir.
              </p>
            </div>
            <div className="lighthouse-row">
              <LighthouseRing label="Performans" value={scores.performance} animate={inView} />
              <LighthouseRing label="En İyi Uygul." value={scores.bestPractices} animate={inView} />
              <LighthouseRing label="SEO" value={scores.seo} animate={inView} />
              <LighthouseRing label="Erişilebilirlik" value={scores.accessibility} animate={inView} />
            </div>
          </div>

          <div className="guarantee-half spotlight-card" onMouseMove={handleCardMove}>
            <span className="method-step-num" style={{ fontSize: '1.1rem' }}>
              Garanti
            </span>
            <div>
              <h3 style={{ fontSize: '1.85rem', fontWeight: 500, marginBottom: '0.5rem' }}>
                {revisionsTitle}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                {revisionsDescription}
              </p>
            </div>
          </div>

          <div className="guarantee-half spotlight-card" onMouseMove={handleCardMove}>
            <span className="method-step-num" style={{ fontSize: '1.1rem' }}>
              Skor
            </span>
            <div>
              <div className="big-stat gradient-text">{inView ? satisfactionRate : 0} %</div>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
                {satisfactionLabel}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
