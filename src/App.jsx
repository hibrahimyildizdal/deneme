import { useState } from 'react';
import './App.css';

const COLOR_PALETTE = [
  {
    name: 'İndigo',
    hex: '#4f46e5',
    hover: '#4338ca',
    glow: 'rgba(79, 70, 229, 0.24)',
    soft: 'rgba(79, 70, 229, 0.12)',
  },
  {
    name: 'Zümrüt',
    hex: '#059669',
    hover: '#047857',
    glow: 'rgba(5, 150, 105, 0.24)',
    soft: 'rgba(5, 150, 105, 0.12)',
  },
  {
    name: 'Mercan',
    hex: '#e11d48',
    hover: '#be123c',
    glow: 'rgba(225, 29, 72, 0.24)',
    soft: 'rgba(225, 29, 72, 0.12)',
  },
  {
    name: 'Kehribar',
    hex: '#d97706',
    hover: '#b45309',
    glow: 'rgba(217, 119, 6, 0.24)',
    soft: 'rgba(217, 119, 6, 0.12)',
  },
  {
    name: 'Gökyüzü',
    hex: '#0284c7',
    hover: '#0369a1',
    glow: 'rgba(2, 132, 199, 0.24)',
    soft: 'rgba(2, 132, 199, 0.12)',
  },
  {
    name: 'Mor',
    hex: '#7c3aed',
    hover: '#6d28d9',
    glow: 'rgba(124, 58, 237, 0.24)',
    soft: 'rgba(124, 58, 237, 0.12)',
  },
];

export default function App() {
  const [colorIndex, setColorIndex] = useState(0);
  const [clickCount, setClickCount] = useState(0);

  const activeColor = COLOR_PALETTE[colorIndex];

  const handleColorChange = () => {
    setColorIndex((prev) => (prev + 1) % COLOR_PALETTE.length);
    setClickCount((prev) => prev + 1);
  };

  const handleSelectColor = (index) => {
    setColorIndex(index);
    setClickCount((prev) => prev + 1);
  };

  const accentStyle = {
    '--accent': activeColor.hex,
    '--accent-hover': activeColor.hover,
    '--accent-glow': activeColor.glow,
    '--accent-soft': activeColor.soft,
  };

  return (
    <main className="page" style={accentStyle}>
      <div className="ambient-glow" aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true" />

      <section className="hero-card" aria-labelledby="main-heading">
        <div className="badge">
          <span className="badge-dot" aria-hidden="true" />
          Vercel&apos;de Yayına Hazır
        </div>

        <h1 id="main-heading" className="title">
          Merhaba Dünya - İlk Sitem
        </h1>

        <p className="subtitle">
          React ve Vite ile hazırlanmış modern, hızlı ve tek sayfalık başlangıç
          projesi. Aşağıdaki butona tıklayarak rengi değiştirebilirsiniz.
        </p>

        <div className="action-area">
          <button
            type="button"
            className="color-button"
            onClick={handleColorChange}
            aria-label={`Buton rengini değiştir. Şu anki renk: ${activeColor.name}`}
          >
            <span className="button-swatch" aria-hidden="true" />
            <span>Rengi Değiştir</span>
          </button>

          <p className="status-text" aria-live="polite">
            Aktif renk: <strong>{activeColor.name}</strong>
            <span className="separator" aria-hidden="true">
              •
            </span>
            Tıklama: <strong>{clickCount}</strong>
          </p>

          <div
            className="palette-dots"
            role="group"
            aria-label="Renk seçenekleri"
          >
            {COLOR_PALETTE.map((color, index) => {
              const isActive = index === colorIndex;
              return (
                <button
                  key={color.hex}
                  type="button"
                  className={`palette-dot ${isActive ? 'is-active' : ''}`}
                  style={{ '--dot-color': color.hex }}
                  onClick={() => handleSelectColor(index)}
                  aria-label={`${color.name} rengini seç`}
                  aria-pressed={isActive}
                  title={color.name}
                />
              );
            })}
          </div>
        </div>

        <footer className="card-footer">
          <span>React</span>
          <span className="footer-dot" aria-hidden="true" />
          <span>Vite</span>
          <span className="footer-dot" aria-hidden="true" />
          <span>Vercel</span>
        </footer>
      </section>
    </main>
  );
}
