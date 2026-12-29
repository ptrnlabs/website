import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

type WaveVariant = 'crimson' | 'indigo' | 'emerald';

interface FocusWaveformProps {
  variant: WaveVariant;
}

const WAVE_PALETTES: Record<
  WaveVariant,
  { stroke: string; glow: string; fillTop: string; dot: string }
> = {
  crimson: {
    stroke: '#f87171',
    glow: 'rgba(229, 9, 20, 0.55)',
    fillTop: 'rgba(229, 9, 20, 0.16)',
    dot: '#fca5a5',
  },
  indigo: {
    stroke: '#818cf8',
    glow: 'rgba(99, 102, 241, 0.55)',
    fillTop: 'rgba(99, 102, 241, 0.16)',
    dot: '#c7d2fe',
  },
  emerald: {
    stroke: '#34d399',
    glow: 'rgba(16, 185, 129, 0.55)',
    fillTop: 'rgba(16, 185, 129, 0.16)',
    dot: '#a7f3d0',
  },
};

export function FocusWaveform({ variant }: FocusWaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const palette = WAVE_PALETTES[variant];
    let width = 320;
    let height = 74;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    let animId = 0;
    const startTime = performance.now();

    const sampleY = (nx: number, t: number): number => {
      const center = height * 0.54;
      const env = Math.sin(nx * Math.PI);

      if (variant === 'crimson') {
        // Organic audience cluster pulse wave
        const peak = Math.exp(-Math.pow((nx - (0.5 + Math.sin(t * 0.55) * 0.08)) * 5.2, 2));
        const ripple = Math.sin(nx * 14 - t * 2.1) * 7 * env;
        const surge = Math.sin(nx * 24 - t * 2.8) * 19 * peak;
        return center - surge - ripple;
      }

      if (variant === 'indigo') {
        // Dual harmonic measurement pipeline wave
        const w1 = Math.sin(nx * 9.5 - t * 1.65) * 14 * env;
        const w2 = Math.cos(nx * 16 + t * 1.1) * 6 * env;
        return center - w1 - w2;
      }

      // Emerald: steady upward-trending shipping velocity curve
      const trend = (nx - 0.5) * 20;
      const wave = Math.sin(nx * 10 - t * 1.9) * 11 * env + Math.sin(nx * 19 - t * 2.5) * 3.5 * env;
      return center - trend * 0.7 - wave;
    };

    const render = (now: number) => {
      const t = prefersReducedMotion ? 1.4 : (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      const steps = 64;
      const pts: { x: number; y: number }[] = [];
      for (let i = 0; i <= steps; i++) {
        const nx = i / steps;
        pts.push({ x: nx * width, y: sampleY(nx, t) });
      }

      // Soft gradient area beneath curve
      const areaGrad = ctx.createLinearGradient(0, 8, 0, height);
      areaGrad.addColorStop(0, palette.fillTop);
      areaGrad.addColorStop(1, 'rgba(19, 23, 32, 0)');
      ctx.fillStyle = areaGrad;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, height);
      for (const pt of pts) ctx.lineTo(pt.x, pt.y);
      ctx.lineTo(pts[pts.length - 1].x, height);
      ctx.closePath();
      ctx.fill();

      // Secondary ghost echo wave for organic depth
      ctx.strokeStyle = palette.fillTop;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const nx = i / steps;
        const x = nx * width;
        const y = sampleY(nx, t - 0.55) + 4;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Primary glowing waveform line
      ctx.save();
      ctx.shadowColor = palette.glow;
      ctx.shadowBlur = 12;
      ctx.strokeStyle = palette.stroke;
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      pts.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.stroke();
      ctx.restore();

      // Traveling signal pulse bead along the wave
      const pulseNx = ((t * 0.24) + (variant === 'indigo' ? 0.33 : variant === 'emerald' ? 0.66 : 0)) % 1;
      const pulseX = pulseNx * width;
      const pulseY = sampleY(pulseNx, t);
      const pulseAlpha = Math.sin(pulseNx * Math.PI);

      ctx.fillStyle = palette.glow;
      ctx.globalAlpha = pulseAlpha * 0.55;
      ctx.beginPath();
      ctx.arc(pulseX, pulseY, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = palette.dot;
      ctx.globalAlpha = pulseAlpha;
      ctx.beginPath();
      ctx.arc(pulseX, pulseY, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      if (!prefersReducedMotion) {
        animId = window.requestAnimationFrame(render);
      }
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      observer.disconnect();
    };
  }, [variant, prefersReducedMotion]);

  return (
    <div className="w-full h-[74px] overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}

export function NetDubSignalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 520;
    let height = 148;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    let animId = 0;
    const startTime = performance.now();

    const streams = [
      { yFactor: 0.34, amp: 13, freq: 6.2, speed: 1.5, color: 'rgba(229, 9, 20, 0.85)', glow: 'rgba(229, 9, 20, 0.45)' },
      { yFactor: 0.52, amp: 11, freq: 7.4, speed: 1.2, color: 'rgba(129, 140, 248, 0.72)', glow: 'rgba(99, 102, 241, 0.35)' },
      { yFactor: 0.68, amp: 10, freq: 5.5, speed: 1.8, color: 'rgba(52, 211, 153, 0.78)', glow: 'rgba(16, 185, 129, 0.35)' },
    ];

    const render = (now: number) => {
      const t = prefersReducedMotion ? 1.2 : (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric blooms
      const g1 = ctx.createRadialGradient(width * 0.25, height * 0.45, 5, width * 0.25, height * 0.45, width * 0.42);
      g1.addColorStop(0, 'rgba(229, 9, 20, 0.16)');
      g1.addColorStop(1, 'rgba(11, 13, 18, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(width * 0.78, height * 0.55, 5, width * 0.78, height * 0.55, width * 0.38);
      g2.addColorStop(0, 'rgba(16, 185, 129, 0.14)');
      g2.addColorStop(1, 'rgba(11, 13, 18, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Draw flowing audio/language signal ribbons converging cleanly
      for (let s = 0; s < streams.length; s++) {
        const st = streams[s];
        ctx.save();
        ctx.shadowColor = st.glow;
        ctx.shadowBlur = 10;
        ctx.strokeStyle = st.color;
        ctx.lineWidth = s === 0 ? 2 : 1.5;
        ctx.beginPath();

        for (let i = 0; i <= 72; i++) {
          const nx = i / 72;
          const x = nx * width;
          const taper = Math.sin(nx * Math.PI);
          // Messier signals on left -> cleanly normalized streams on right
          const turbulence = (1 - nx * 0.65) * st.amp;
          const y =
            height * st.yFactor +
            Math.sin(nx * st.freq - t * st.speed + s * 1.5) * turbulence * taper +
            Math.cos(nx * st.freq * 1.9 + t * 1.1) * (turbulence * 0.28) * taper;

          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();

        // Moving luminous packet
        const px = ((t * (0.22 + s * 0.05) + s * 0.31) % 1);
        const taper = Math.sin(px * Math.PI);
        const turbulence = (1 - px * 0.65) * st.amp;
        const py =
          height * st.yFactor +
          Math.sin(px * st.freq - t * st.speed + s * 1.5) * turbulence * taper +
          Math.cos(px * st.freq * 1.9 + t * 1.1) * (turbulence * 0.28) * taper;

        ctx.fillStyle = `rgba(255, 255, 255, ${0.88 * taper})`;
        ctx.beginPath();
        ctx.arc(px * width, py, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animId = window.requestAnimationFrame(render);
      }
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      observer.disconnect();
    };
  }, [prefersReducedMotion]);

  return (
    <div className="relative w-full h-[148px] bg-[#0b0d12]/90 border-b border-[#1e293b]/80 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#131720] to-transparent" />
    </div>
  );
}

export function SignalLabOrbitCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 340;
    let height = 148;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const nodes = Array.from({ length: 18 }, (_, i) => ({
      angle: (i / 18) * Math.PI * 2,
      ring: i % 3,
      speed: (0.28 + (i % 4) * 0.09) * (i % 2 === 0 ? 1 : -1),
      size: 1.5 + (i % 3) * 0.65,
      color: i % 3 === 0 ? '251, 191, 36' : i % 3 === 1 ? '129, 140, 248' : '52, 211, 153',
    }));

    let animId = 0;
    const startTime = performance.now();

    const render = (now: number) => {
      const t = prefersReducedMotion ? 1.5 : (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;

      // Subtle dashed concentric rings
      ctx.setLineDash([3, 5]);
      ctx.strokeStyle = 'rgba(51, 65, 85, 0.55)';
      ctx.lineWidth = 1;
      for (const r of [24, 46, 68]) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * 1.45, r * 0.72, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      const coords = nodes.map((n) => {
        const radius = [24, 46, 68][n.ring];
        const a = n.angle + t * n.speed;
        return {
          x: cx + Math.cos(a) * radius * 1.45,
          y: cy + Math.sin(a) * radius * 0.72,
          size: n.size,
          color: n.color,
        };
      });

      // Soft connecting threads between nearby orbiting nodes
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
      ctx.lineWidth = 1;
      for (let i = 0; i < coords.length; i++) {
        for (let j = i + 1; j < coords.length; j++) {
          const d = Math.hypot(coords[i].x - coords[j].x, coords[i].y - coords[j].y);
          if (d < 54) {
            ctx.beginPath();
            ctx.moveTo(coords[i].x, coords[i].y);
            ctx.lineTo(coords[j].x, coords[j].y);
            ctx.stroke();
          }
        }
      }

      for (const pt of coords) {
        ctx.fillStyle = `rgba(${pt.color}, 0.85)`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animId = window.requestAnimationFrame(render);
      }
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      observer.disconnect();
    };
  }, [prefersReducedMotion]);

  return (
    <div className="relative w-full h-[148px] bg-[#0b0d12]/60 border-b border-dashed border-[#1e293b]/80 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
