'use client';

import { useState } from 'react';
import { ArrowUpRight, Calendar, Check, Plus, Send } from 'lucide-react';
import type { OfferItem } from '@/types/cms';

interface Props {
  title: string;
  accent: string;
  subtitle: string;
  currency: string;
  offers: OfferItem[];
  selectedOffers: OfferItem[];
  onToggleOffer: (offer: OfferItem) => void;
  referralHeading: string;
  referralCta: string;
}

const TIME_SLOTS = ['09:30', '11:00', '14:00', '16:30'];
const DAY_LABELS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];

function getUpcomingDays(): Array<{ iso: string; day: number; label: string }> {
  const days: Array<{ iso: string; day: number; label: string }> = [];
  const base = new Date();
  for (let i = 1; i <= 14; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    days.push({
      iso: d.toISOString().slice(0, 10),
      day: d.getDate(),
      label: d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }),
    });
  }
  return days;
}

export function ContactSection({
  title,
  accent,
  subtitle,
  currency,
  offers,
  selectedOffers,
  onToggleOffer,
  referralHeading,
  referralCta,
}: Props) {
  const days = getUpcomingDays();
  const [selectedDay, setSelectedDay] = useState(days[1]?.iso ?? days[0].iso);
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[1]);
  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingStatus, setBookingStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [bookingLoading, setBookingLoading] = useState(false);

  const [referralMode, setReferralMode] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [formLoading, setFormLoading] = useState(false);

  const totalEstimate = selectedOffers.reduce(
    (sum, o) => sum + (Number(o.price_amount) || 0),
    0
  );

  const offerPayload = selectedOffers.map((o) => ({
    id: o.id,
    title: o.title,
    price: Number(o.price_amount),
  }));

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingLoading(true);
    setBookingStatus(null);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          selected_date: selectedDay,
          selected_time: selectedTime,
          customer_name: bookingName,
          customer_email: bookingEmail,
          selected_offers: offerPayload,
          total_estimate: totalEstimate,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setBookingStatus({ ok: false, text: data.error || 'Bir hata oluştu.' });
      } else {
        setBookingStatus({ ok: true, text: data.message });
        setBookingName('');
        setBookingEmail('');
      }
    } catch {
      setBookingStatus({ ok: false, text: 'Sunucuya ulaşılamadı.' });
    } finally {
      setBookingLoading(false);
    }
  };

  const handleInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    setFormStatus(null);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName,
          email,
          company,
          phone,
          message,
          referral_mode: referralMode,
          selected_offers: offerPayload,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormStatus({ ok: false, text: data.error || 'Bir hata oluştu.' });
      } else {
        setFormStatus({ ok: true, text: data.message });
        setFullName('');
        setEmail('');
        setCompany('');
        setPhone('');
        setMessage('');
      }
    } catch {
      setFormStatus({ ok: false, text: 'Mesaj gönderilemedi.' });
    } finally {
      setFormLoading(false);
    }
  };

  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const selectedDayLabel = days.find((d) => d.iso === selectedDay)?.label ?? selectedDay;

  return (
    <section id="iletisim" className="contact-section">
      <div className="section-container">
        <h2 className="section-heading">
          {title}{' '}
          <span className="serif-italic gradient-text" style={{ fontWeight: 400 }}>
            {accent}
          </span>
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.85rem', maxWidth: '58ch' }}>
          {subtitle}
        </p>

        {/* Quick Offer Selection Carousel */}
        <div className="mini-carousel" aria-label="Hızlı hizmet seçimi">
          {offers.map((offer) => {
            const active = selectedOffers.some((s) => s.id === offer.id);
            return (
              <button
                key={offer.id}
                type="button"
                className={`mini-offer-pill ${active ? 'is-selected' : ''}`}
                onClick={() => onToggleOffer(offer)}
              >
                {active ? <Check size={14} color="#ff6a1a" /> : <Plus size={14} />}
                <span>{offer.title}</span>
                <small style={{ color: 'var(--text-muted)' }}>
                  {Number(offer.price_amount).toLocaleString('tr-TR')} {currency}
                </small>
              </button>
            );
          })}
        </div>

        <div className="contact-grid">
          {/* Booking Scheduler Card */}
          <form className="calendar-card spotlight-card" onMouseMove={handleCardMove} onSubmit={handleBooking}>
            <div className="calendar-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Calendar size={18} color="#ff6a1a" />
                <strong style={{ fontSize: '1.05rem' }}>15 Dakika Keşif Randevusu</strong>
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {selectedDayLabel}
              </span>
            </div>

            <div className="calendar-days">
              {DAY_LABELS.map((d) => (
                <div key={d} className="calendar-day-label">
                  {d}
                </div>
              ))}
              {days.map((d) => (
                <button
                  key={d.iso}
                  type="button"
                  className={`calendar-day-btn ${selectedDay === d.iso ? 'is-selected' : ''}`}
                  onClick={() => setSelectedDay(d.iso)}
                >
                  {d.day}
                </button>
              ))}
            </div>

            <div className="slots-grid">
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  className={`slot-btn ${selectedTime === slot ? 'is-selected' : ''}`}
                  onClick={() => setSelectedTime(slot)}
                >
                  {slot}
                </button>
              ))}
            </div>

            <div className="field-row">
              <div className="field-group">
                <label htmlFor="booking-name">Ad Soyad</label>
                <input
                  id="booking-name"
                  className="dark-input"
                  value={bookingName}
                  onChange={(e) => setBookingName(e.target.value)}
                  placeholder="Adınız Soyadınız"
                />
              </div>
              <div className="field-group">
                <label htmlFor="booking-email">E-posta</label>
                <input
                  id="booking-email"
                  type="email"
                  className="dark-input"
                  value={bookingEmail}
                  onChange={(e) => setBookingEmail(e.target.value)}
                  placeholder="ad@sirket.com"
                />
              </div>
            </div>

            {selectedOffers.length > 0 && (
              <p style={{ fontSize: '0.82rem', color: 'var(--grad-peach)', marginBottom: '0.9rem' }}>
                Brief&apos;ten {selectedOffers.length} hizmet eklendi • Tahmini toplam:{' '}
                <strong>
                  {totalEstimate.toLocaleString('tr-TR')} {currency}
                </strong>
              </p>
            )}

            <button
              type="submit"
              className="btn-gradient"
              style={{ width: '100%' }}
              disabled={bookingLoading}
            >
              {bookingLoading ? 'Kaydediliyor...' : 'Randevuyu Onayla'}
              <ArrowUpRight size={16} />
            </button>

            {bookingStatus && (
              <p
                style={{
                  marginTop: '0.8rem',
                  fontSize: '0.85rem',
                  color: bookingStatus.ok ? '#4ade80' : '#fb7185',
                }}
              >
                {bookingStatus.text}
              </p>
            )}
          </form>

          {/* Direct Contact Form Card */}
          <form className="form-card spotlight-card" onMouseMove={handleCardMove} onSubmit={handleInquiry}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <strong style={{ fontSize: '1.05rem' }}>
                {referralMode ? 'Referans Yönlendirme Formu (%10)' : 'Proje Mesajı Gönderin'}
              </strong>
              {referralMode && (
                <button
                  type="button"
                  onClick={() => setReferralMode(false)}
                  className="btn-ghost"
                  style={{ padding: '0.3rem 0.7rem', fontSize: '0.76rem' }}
                >
                  Normal forma dön
                </button>
              )}
            </div>

            <div className="field-row">
              <div className="field-group">
                <label htmlFor="full-name">Ad Soyad *</label>
                <input
                  id="full-name"
                  required
                  className="dark-input"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Adınız Soyadınız"
                />
              </div>
              <div className="field-group">
                <label htmlFor="contact-email">E-posta *</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  className="dark-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ad@marka.com"
                />
              </div>
            </div>

            <div className="field-row">
              <div className="field-group">
                <label htmlFor="company">Şirket</label>
                <input
                  id="company"
                  className="dark-input"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Şirket / Girişim"
                />
              </div>
              <div className="field-group">
                <label htmlFor="phone">Telefon</label>
                <input
                  id="phone"
                  className="dark-input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+90 5xx ..."
                />
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="message">Mesajınız</label>
              <textarea
                id="message"
                className="dark-textarea"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  referralMode
                    ? 'Yönlendirmek istediğiniz kişi/şirket ve kısa notunuz...'
                    : 'Hedefiniz, zaman planınız ve hayalinizdeki sonuçtan kısaca bahsedin...'
                }
              />
            </div>

            <button
              type="submit"
              className="btn-white"
              style={{ width: '100%' }}
              disabled={formLoading}
            >
              {formLoading ? 'Gönderiliyor...' : 'Gönder'}
              <Send size={15} />
            </button>

            {formStatus && (
              <p
                style={{
                  marginTop: '0.8rem',
                  fontSize: '0.85rem',
                  color: formStatus.ok ? '#4ade80' : '#fb7185',
                }}
              >
                {formStatus.text}
              </p>
            )}
          </form>
        </div>

        {/* Referral Banner */}
        <div className="referral-banner">
          <p style={{ fontSize: 'clamp(1rem, 1.5vw, 1.2rem)', maxWidth: '56ch' }}>
            {referralHeading}
          </p>
          <button
            type="button"
            className="btn-white"
            onClick={() => {
              setReferralMode(true);
              document.getElementById('full-name')?.focus();
            }}
          >
            {referralCta} <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
