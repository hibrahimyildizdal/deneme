'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import type { OfferItem } from '@/types/cms';

interface Props {
  title: string;
  accent: string;
  subtitle: string;
  currency: string;
  offers: OfferItem[];
  selectedIds: string[];
  onToggleOffer: (offer: OfferItem) => void;
}

export function OffersTrack({
  title,
  accent,
  subtitle,
  currency,
  offers,
  selectedIds,
  onToggleOffer,
}: Props) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const outer = outerRef.current;
      const rail = railRef.current;
      if (!outer || !rail) return;

      if (window.innerWidth <= 767) {
        rail.style.transform = 'translate3d(0,0,0)';
        return;
      }

      const rect = outer.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const p = Math.max(0, Math.min(1, -rect.top / scrollable));
      setProgress(p);

      const maxTranslate = Math.max(0, rail.scrollWidth - window.innerWidth + 120);
      rail.style.transform = `translate3d(${-p * maxTranslate}px, 0, 0)`;
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [offers.length]);

  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const activeSegIndex = Math.min(
    offers.length - 1,
    Math.floor(progress * offers.length)
  );

  return (
    <section id="hizmetler" className="offers-section">
      <div className="section-container offers-intro">
        <h2 className="section-heading">
          {title}{' '}
          <span className="serif-italic gradient-text" style={{ fontWeight: 400 }}>
            {accent}
          </span>
        </h2>
        <p className="offers-subtitle">{subtitle}</p>
      </div>

      <div ref={outerRef} className="offers-track-outer">
        <div className="offers-sticky">
          <div ref={railRef} className="offers-rail">
            {offers.map((offer, idx) => {
              const isSelected = selectedIds.includes(offer.id);
              return (
                <article
                  key={offer.id}
                  className="offer-card spotlight-card"
                  onMouseMove={handleCardMove}
                  style={
                    {
                      '--offer-accent': offer.accent_color || '#ff6a1a',
                    } as React.CSSProperties
                  }
                >
                  <div className="offer-card-left">
                    <div>
                      <div className="offer-top-meta">
                        <span className="offer-index">
                          {offer.index_label || String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="offer-category">{offer.category}</span>
                      </div>

                      <h3 className="offer-title">{offer.title}</h3>
                      <p className="offer-desc">{offer.description}</p>

                      {offer.deliverables?.length > 0 && (
                        <ul className="offer-deliverables">
                          {offer.deliverables.slice(0, 4).map((item, i) => (
                            <li key={i}>
                              <Check size={13} color="#ff6a1a" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div>
                      <div className="offer-price-row">
                        <div className="offer-price">
                          {Number(offer.price_amount).toLocaleString('tr-TR')} {currency}
                          <small>{offer.price_suffix}</small>
                        </div>
                        <span className="offer-duration">{offer.duration_label}</span>
                      </div>

                      <div className="offer-card-actions">
                        <button
                          type="button"
                          className={isSelected ? 'btn-gradient' : 'btn-white'}
                          onClick={() => onToggleOffer(offer)}
                        >
                          {isSelected ? (
                            <>
                              <Check size={15} /> Brief&apos;te
                            </>
                          ) : (
                            <>
                              <Plus size={15} /> Brief&apos;e Ekle
                            </>
                          )}
                        </button>
                        <a href="#iletisim" className="btn-ghost">
                          Detay &amp; Teklif <ArrowUpRight size={15} />
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="offer-card-right" aria-hidden="true">
                    <div className="offer-orb" />
                    <span className="offer-orb-label">{offer.category}</span>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="offers-progress" aria-hidden="true">
            {offers.map((offer, i) => (
              <div key={offer.id} className="offers-progress-seg">
                <span
                  style={{
                    width:
                      i < activeSegIndex
                        ? '100%'
                        : i === activeSegIndex
                        ? `${Math.max(18, (progress * offers.length - i) * 100)}%`
                        : '0%',
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
