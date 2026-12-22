'use client';

import { useRef } from 'react';
import type { TeamMember, TestimonialItem } from '@/types/cms';

interface Props {
  watermark: string;
  teamPhotoUrl: string;
  teamMembers: TeamMember[];
  testimonialsTitle: string;
  testimonialsAccent: string;
  testimonials: TestimonialItem[];
}

export function TeamAndTestimonials({
  watermark,
  teamPhotoUrl,
  teamMembers,
  testimonialsTitle,
  testimonialsAccent,
  testimonials,
}: Props) {
  const stageRef = useRef<HTMLDivElement | null>(null);

  const onStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--tx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--ty', `${e.clientY - rect.top}px`);
  };

  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <>
      <section id="ekip" className="team-section">
        <div className="section-container">
          <div ref={stageRef} className="team-stage" onMouseMove={onStageMove}>
            <div className="team-watermark" aria-hidden="true">
              {watermark}
            </div>
            {teamPhotoUrl && (
              <img src={teamPhotoUrl} alt={watermark} className="team-photo" />
            )}
            <div className="team-gradient-scrim" aria-hidden="true" />
            <div className="team-bios">
              {teamMembers.map((member) => (
                <div key={member.id} className="team-bio-card">
                  <h3>{member.name}</h3>
                  <div className="team-bio-role">{member.role}</div>
                  <p>{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="yorumlar" className="testimonials-section">
        <div className="section-container">
          <h2 className="section-heading">
            {testimonialsTitle}{' '}
            <span className="serif-italic gradient-text" style={{ fontWeight: 400 }}>
              {testimonialsAccent}
            </span>
          </h2>

          <div className="testimonials-grid">
            {testimonials.map((item) => {
              const isWide = item.layout_variant === 'wide';
              return (
                <article
                  key={item.id}
                  className={`testimonial-card spotlight-card ${isWide ? 'is-wide' : ''}`}
                  onMouseMove={handleCardMove}
                >
                  <div>
                    <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
                    <div className="testimonial-author">
                      <strong>{item.author_name}</strong>
                      <span>
                        {item.author_role} · {item.company}
                      </span>
                    </div>
                  </div>

                  {isWide && item.feature_image_url && (
                    <div className="testimonial-visual">
                      <img src={item.feature_image_url} alt={item.company} />
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
