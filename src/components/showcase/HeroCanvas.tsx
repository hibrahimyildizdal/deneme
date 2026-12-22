'use client';

import { useEffect, useRef } from 'react';

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let rafId = 0;
    const pointer = { x: 0.72, y: 0.42, targetX: 0.72, targetY: 0.42 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer.targetX = (e.clientX - rect.left) / rect.width;
      pointer.targetY = (e.clientY - rect.top) / rect.height;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });

    let t = 0;
    const draw = () => {
      t += prefersReduced ? 0 : 0.012;
      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // Subtle halftone dot-matrix field
      const spacing = width < 768 ? 34 : 28;
      const lensX = width * pointer.x;
      const lensY = height * pointer.y;
      const lensRadius = Math.min(width, height) * 0.23;

      for (let y = spacing; y < height; y += spacing) {
        for (let x = spacing; x < width; x += spacing) {
          const dx = x - lensX;
          const dy = y - lensY;
          const dist = Math.hypot(dx, dy);

          const wave = Math.sin(x * 0.014 + t) * Math.cos(y * 0.014 - t * 0.7);
          let alpha = 0.07 + wave * 0.03;
          let radius = 1.05;
          let color = `rgba(243, 241, 238, ${alpha})`;

          if (dist < lensRadius) {
            const p = 1 - dist / lensRadius;
            radius = 1.15 + p * 1.45;
            alpha = 0.18 + p * 0.52;
            color =
              p > 0.5
                ? `rgba(255, 178, 122, ${alpha})`
                : `rgba(255, 46, 126, ${alpha * 0.9})`;
          }

          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Optical lens chromatic ring + golden ratio spiral (1.618)
      if (width > 640) {
        const ringR = Math.min(185, lensRadius * 0.85);
        ctx.save();
        ctx.translate(lensX, lensY);

        // Outer chromatic halos
        ctx.strokeStyle = 'rgba(255, 106, 26, 0.28)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(-2, -1, ringR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 46, 126, 0.22)';
        ctx.beginPath();
        ctx.arc(2, 1, ringR + 2, 0, Math.PI * 2);
        ctx.stroke();

        // Crisp optical crosshair ring
        ctx.strokeStyle = 'rgba(255, 222, 196, 0.36)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, ringR - 1, 0, Math.PI * 2);
        ctx.stroke();

        // Golden spiral trace
        ctx.strokeStyle = 'rgba(255, 178, 122, 0.22)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i < 160; i++) {
          const theta = i * 0.11 + t * 0.3;
          const r = Math.min(ringR * 0.92, 4 * Math.exp(0.145 * i * 0.14));
          const px = Math.cos(theta) * r;
          const py = Math.sin(theta) * r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        ctx.font = '500 10px ui-monospace, SFMono-Regular, monospace';
        ctx.fillStyle = 'rgba(255, 222, 196, 0.55)';
        ctx.fillText('φ 1.618', -22, ringR - 14);
        ctx.restore();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}
