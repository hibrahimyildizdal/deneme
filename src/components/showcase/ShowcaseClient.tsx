'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUp, ArrowUpRight, Menu, Play, Settings2, X } from 'lucide-react';
import type { CmsBundle, OfferItem } from '@/types/cms';
import { LenisProvider } from './LenisProvider';
import { HeroCanvas } from './HeroCanvas';
import { ManifestoReveal } from './ManifestoReveal';
import { ProjectsLens } from './ProjectsLens';
import { OffersTrack } from './OffersTrack';
import { MethodSection } from './MethodSection';
import { TeamAndTestimonials } from './TeamAndTestimonials';
import { ContactSection } from './ContactSection';

export function ShowcaseClient({ data }: { data: CmsBundle }) {
  const { settings, clientLogos, projects, offers, methodSteps, teamMembers, testimonials } =
    data;

  const [navSolid, setNavSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [selectedOfferIds, setSelectedOfferIds] = useState<string[]>([]);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setNavSolid(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleOffer = (offer: OfferItem) => {
    setSelectedOfferIds((prev) =>
      prev.includes(offer.id) ? prev.filter((id) => id !== offer.id) : [...prev, offer.id]
    );
  };

  const selectedOffers = offers.filter((o) => selectedOfferIds.includes(o.id));
  const totalEstimate = selectedOffers.reduce(
    (sum, o) => sum + (Number(o.price_amount) || 0),
    0
  );

  const handleWordmarkMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wordmarkRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--fx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--fy', `${e.clientY - rect.top}px`);
  };

  const brandClean = settings.brand_name.endsWith('.')
    ? settings.brand_name.slice(0, -1)
    : settings.brand_name;
  const brandHasDot = settings.brand_name.endsWith('.');

  return (
    <LenisProvider>
      {/* FIXED NAVBAR */}
      <header className={`site-nav ${navSolid ? 'is-solid' : ''}`}>
        <a href="#hero" className="nav-brand">
          <span>{brandClean}</span>
          {brandHasDot && <span className="brand-dot">.</span>}
        </a>

        <nav className="nav-center" aria-label="Ana menü">
          {settings.nav_links.map((link) => (
            <a key={`${link.href}-${link.label}`} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <Link href="/admin" className="nav-admin-link" title="Yönetim Paneli">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Settings2 size={14} /> Panel
            </span>
          </Link>
          <a href="#iletisim" className="btn-gradient">
            {settings.nav_cta_label} <ArrowUpRight size={15} />
          </a>
          <button
            type="button"
            className="nav-burger"
            aria-label="Menüyü aç/kapat"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      <div className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}>
        <div className="mobile-drawer-links">
          {settings.nav_links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <Link href="/admin" onClick={() => setMenuOpen(false)} className="gradient-text">
            Yönetim Paneli →
          </Link>
        </div>
        <a
          href="#iletisim"
          className="btn-gradient"
          style={{ width: '100%' }}
          onClick={() => setMenuOpen(false)}
        >
          {settings.nav_cta_label} <ArrowUpRight size={16} />
        </a>
      </div>

      <main>
        {/* 1. HERO */}
        <section id="hero" className="hero-section">
          <div className="hero-bg-layer" aria-hidden="true">
            {settings.hero_image_url && (
              <img
                src={settings.hero_image_url}
                alt=""
                className="hero-sculpture-img"
              />
            )}
            <div className="hero-vignette" />
            <HeroCanvas />
          </div>

          <div className="section-container hero-content">
            <div className="hero-kicker">
              <span className="hero-kicker-dot" aria-hidden="true" />
              <span>{settings.hero_kicker}</span>
            </div>

            <h1 className="hero-title">
              <span>{settings.hero_title_line1}</span>
              <span className="hero-accent">{settings.hero_title_accent}</span>
            </h1>

            <p className="hero-subtitle">{settings.hero_subtitle}</p>

            <div className="hero-ctas">
              <a href="#iletisim" className="btn-gradient">
                {settings.hero_cta_primary} <ArrowUpRight size={16} />
              </a>
              <a href="#projeler" className="btn-white">
                {settings.hero_cta_secondary}
              </a>
            </div>

            <div className="hero-bottom-bar">
              <button
                type="button"
                className="showreel-trigger"
                onClick={() => setShowreelOpen(true)}
              >
                <span className="showreel-icon">
                  <Play size={14} fill="currentColor" />
                </span>
                <span>{settings.hero_showreel_label}</span>
              </button>
              <span className="hero-scroll-hint">{settings.location_text} ↓</span>
            </div>
          </div>
        </section>

        {/* 2. CLIENT LOGOS (6x2) */}
        <section className="logos-section">
          <div className="section-container">
            <div className="logos-header">
              <span className="logos-kicker">{settings.logos_kicker}</span>
              <span className="logos-accent">{settings.logos_accent}</span>
            </div>

            <div className="logos-grid">
              {clientLogos.map((logo) => (
                <div key={logo.id} className="logo-cell">
                  {logo.logo_url ? (
                    <img src={logo.logo_url} alt={logo.name} />
                  ) : (
                    <span className="logo-wordmark">{logo.name}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. MANIFESTO (SCROLL BLUR TO SHARP) */}
        <ManifestoReveal
          text={settings.manifesto_text}
          accentWord={settings.manifesto_accent_word}
        />

        {/* 4. SELECTED PROJECTS (FLOATING LENS) */}
        <ProjectsLens
          title={settings.projects_title}
          hint={settings.projects_hint}
          projects={projects}
        />

        {/* 5. OFFERS (PINNED HORIZONTAL TRACK) */}
        <OffersTrack
          title={settings.offers_title}
          accent={settings.offers_accent}
          subtitle={settings.offers_subtitle}
          currency={settings.currency_symbol}
          offers={offers}
          selectedIds={selectedOfferIds}
          onToggleOffer={toggleOffer}
        />

        {/* 6. METHOD & GUARANTEES */}
        <MethodSection
          title={settings.method_title}
          accent={settings.method_accent}
          steps={methodSteps}
          scores={settings.lighthouse_scores}
          revisionsTitle={settings.revisions_title}
          revisionsDescription={settings.revisions_description}
          satisfactionRate={settings.satisfaction_rate}
          satisfactionLabel={settings.satisfaction_label}
        />

        {/* 7. TEAM & TESTIMONIALS */}
        <TeamAndTestimonials
          watermark={settings.team_watermark}
          teamPhotoUrl={settings.team_photo_url}
          teamMembers={teamMembers}
          testimonialsTitle={settings.testimonials_title}
          testimonialsAccent={settings.testimonials_accent}
          testimonials={testimonials}
        />

        {/* 8. CONTACT, SCHEDULER & REFERRAL */}
        <ContactSection
          title={settings.contact_title}
          accent={settings.contact_accent}
          subtitle={settings.contact_subtitle}
          currency={settings.currency_symbol}
          offers={offers}
          selectedOffers={selectedOffers}
          onToggleOffer={toggleOffer}
          referralHeading={settings.referral_heading}
          referralCta={settings.referral_cta}
        />
      </main>

      {/* FLOATING BRIEF BAR */}
      <div className={`brief-bar ${selectedOffers.length > 0 ? 'is-visible' : ''}`}>
        <div className="brief-chips">
          {selectedOffers.map((offer) => (
            <span key={offer.id} className="brief-chip">
              <span>{offer.title}</span>
              <button
                type="button"
                aria-label={`${offer.title} kaldır`}
                onClick={() => toggleOffer(offer)}
              >
                <X size={13} />
              </button>
            </span>
          ))}
        </div>

        <div className="brief-total">
          <small>{selectedOffers.length} hizmet seçildi</small>
          <strong>
            {totalEstimate.toLocaleString('tr-TR')} {settings.currency_symbol}
          </strong>
        </div>

        <a href="#iletisim" className="btn-gradient">
          Randevuya Bağla <ArrowUpRight size={15} />
        </a>
      </div>

      {/* SHOWREEL MODAL */}
      {showreelOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowreelOpen(false)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <strong style={{ fontSize: '1.15rem' }}>{settings.hero_showreel_label}</strong>
              <button
                type="button"
                className="btn-ghost"
                style={{ padding: '0.4rem' }}
                onClick={() => setShowreelOpen(false)}
                aria-label="Kapat"
              >
                <X size={18} />
              </button>
            </div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              Showreel bağlantısını yönetim panelinden dilediğiniz Vimeo veya YouTube videosu ile güncelleyebilirsiniz.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a
                href={settings.showreel_url}
                target="_blank"
                rel="noreferrer"
                className="btn-gradient"
              >
                Videoyu Aç <ArrowUpRight size={16} />
              </a>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => setShowreelOpen(false)}
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="section-container">
          <div className="footer-top">
            <div>
              <h2 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.7rem)', fontWeight: 500, letterSpacing: '-0.03em' }}>
                {settings.footer_cta_title}{' '}
                <span className="serif-italic gradient-text" style={{ fontWeight: 400 }}>
                  {settings.footer_cta_accent}
                </span>
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.85rem', maxWidth: '46ch' }}>
                {settings.footer_cta_body}
              </p>
              <div style={{ marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <a href="#iletisim" className="btn-gradient">
                  {settings.hero_cta_primary} <ArrowUpRight size={15} />
                </a>
                <Link href="/admin" className="btn-ghost">
                  Yönetim Paneli
                </Link>
              </div>
            </div>

            <div className="footer-col">
              <h4>Sayfa İçi</h4>
              <ul>
                {settings.nav_links.map((link) => (
                  <li key={`f-${link.href}`}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
                <li>
                  <a href="#iletisim">İletişim</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Bağlantılar</h4>
              <ul>
                {settings.social_links.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer">
                      {s.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${settings.contact_email}`}>{settings.contact_email}</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-projects-row">
            <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>Projeler:</span>
            {projects.map((p) => (
              <Link key={p.id} href={`/projeler/${p.slug}`}>
                {p.title}
              </Link>
            ))}
          </div>

          <div
            ref={wordmarkRef}
            className="footer-wordmark"
            onMouseMove={handleWordmarkMove}
          >
            {settings.brand_name}
          </div>

          <div className="footer-bottom">
            <span>{settings.footer_copyright}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <Link href="/yasal">Yasal Bildirim</Link>
              <a href="#hero" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                Yukarı çık <ArrowUp size={14} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </LenisProvider>
  );
}
