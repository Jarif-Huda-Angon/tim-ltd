import React, { useEffect, useRef } from 'react';

interface EmberParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  flickerPhase: number;
  flickerSpeed: number;
  variant: 0 | 1;
}

interface GlowWisp {
  xRatio: number;
  yRatio: number;
  radiusRatio: number;
  phase: number;
  speed: number;
}

const createSprite = (innerRgba: string, midRgba: string, outerRgba: string, dim = 64) => {
  const c = document.createElement('canvas');
  c.width = dim;
  c.height = dim;
  const g = c.getContext('2d');
  if (g) {
    const half = dim / 2;
    const grad = g.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, innerRgba);
    grad.addColorStop(0.32, midRgba);
    grad.addColorStop(1, outerRgba);
    g.fillStyle = grad;
    g.fillRect(0, 0, dim, dim);
  }
  return c;
};

/**
 * Lightweight pre-baked sprite 2D Canvas backdrop matching YouTube LcF6ut-1M94's
 * glowing orange ember & volumetric smoke aesthetic. Ensures crisp continuous
 * hero motion in White Mode, Dark Mode, Mobile, and GitHub Pages builds while
 * the YouTube embed buffers or if third-party video embeds are blocked.
 */
export const HeroEmberCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let timerId = 0;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let isDark = document.documentElement.classList.contains('dark');
    let stopped = false;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lightEmberA = createSprite(
      'rgba(234, 88, 12, 0.95)',
      'rgba(249, 115, 22, 0.45)',
      'rgba(234, 88, 12, 0)',
    );
    const lightEmberB = createSprite(
      'rgba(249, 115, 22, 0.9)',
      'rgba(245, 158, 11, 0.42)',
      'rgba(245, 158, 11, 0)',
    );
    const darkEmberA = createSprite(
      'rgba(254, 215, 170, 0.98)',
      'rgba(249, 115, 22, 0.52)',
      'rgba(234, 88, 12, 0)',
    );
    const darkEmberB = createSprite(
      'rgba(251, 146, 60, 0.95)',
      'rgba(234, 88, 12, 0.46)',
      'rgba(234, 88, 12, 0)',
    );
    const lightWispSprite = createSprite(
      'rgba(234, 88, 12, 0.14)',
      'rgba(249, 115, 22, 0.05)',
      'rgba(234, 88, 12, 0)',
      128,
    );
    const darkWispSprite = createSprite(
      'rgba(249, 115, 22, 0.18)',
      'rgba(234, 88, 12, 0.07)',
      'rgba(234, 88, 12, 0)',
      128,
    );

    const embers: EmberParticle[] = Array.from({ length: 42 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0005,
      vy: -(0.0008 + Math.random() * 0.0014),
      size: 12 + Math.random() * 24,
      alpha: 0.35 + Math.random() * 0.6,
      flickerPhase: Math.random() * Math.PI * 2,
      flickerSpeed: 0.05 + Math.random() * 0.07,
      variant: i % 2 === 0 ? 0 : 1,
    }));

    const wisps: GlowWisp[] = [
      { xRatio: 0.7, yRatio: 0.42, radiusRatio: 0.55, phase: 0, speed: 0.015 },
      { xRatio: 0.32, yRatio: 0.68, radiusRatio: 0.46, phase: 2.1, speed: 0.012 },
      { xRatio: 0.84, yRatio: 0.78, radiusRatio: 0.4, phase: 4.2, speed: 0.018 },
    ];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const observer = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark');
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    resize();
    window.addEventListener('resize', resize);

    let tick = 0;

    const drawFrame = () => {
      if (stopped) return;
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      const wispSprite = isDark ? darkWispSprite : lightWispSprite;
      const baseDim = Math.max(width, height);

      ctx.globalAlpha = 1;
      for (const wisp of wisps) {
        wisp.phase += wisp.speed;
        const cx = (wisp.xRatio + Math.sin(wisp.phase) * 0.05) * width;
        const cy = (wisp.yRatio + Math.cos(wisp.phase * 0.8) * 0.04) * height;
        const size = baseDim * wisp.radiusRatio;
        ctx.drawImage(wispSprite, cx - size / 2, cy - size / 2, size, size);
      }

      const spriteA = isDark ? darkEmberA : lightEmberA;
      const spriteB = isDark ? darkEmberB : lightEmberB;

      for (const p of embers) {
        if (!reducedMotion) {
          p.flickerPhase += p.flickerSpeed;
          p.x += p.vx + Math.sin(tick * 0.03 + p.flickerPhase) * 0.00035;
          p.y += p.vy;

          if (p.y < -0.06) {
            p.y = 1.06;
            p.x = Math.random();
          }
          if (p.x < -0.06) p.x = 1.06;
          if (p.x > 1.06) p.x = -0.06;
        }

        const px = p.x * width;
        const py = p.y * height;
        const pulse = 0.72 + 0.28 * Math.sin(p.flickerPhase);
        ctx.globalAlpha = p.alpha * pulse * (isDark ? 0.92 : 0.78);
        const sprite = p.variant === 0 ? spriteA : spriteB;
        ctx.drawImage(sprite, px - p.size / 2, py - p.size / 2, p.size, p.size);
      }

      ctx.globalAlpha = 1;

      if (!reducedMotion && !stopped) {
        timerId = window.setTimeout(() => {
          rafId = window.requestAnimationFrame(drawFrame);
        }, 32);
      }
    };

    drawFrame();

    return () => {
      stopped = true;
      window.removeEventListener('resize', resize);
      observer.disconnect();
      if (timerId) window.clearTimeout(timerId);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="hero-ember-canvas"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
};
