import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface ClusterCenter {
  nx: number;
  ny: number;
  color: [number, number, number];
  glowColor: string;
}

interface Particle {
  clusterIndex: number;
  angle: number;
  baseRadius: number;
  radiusJitter: number;
  angularSpeed: number;
  size: number;
  alpha: number;
  phase: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface FlowCurve {
  from: number;
  to: number;
  bendX: number;
  bendY: number;
  phase: number;
  speed: number;
  colorFrom: string;
  colorTo: string;
}

const CLUSTERS: readonly ClusterCenter[] = [
  { nx: 0.27, ny: 0.27, color: [244, 108, 108], glowColor: 'rgba(229, 9, 20, 0.24)' }, // Crimson-coral
  { nx: 0.27, ny: 0.74, color: [196, 132, 252], glowColor: 'rgba(99, 102, 241, 0.24)' }, // Rose-indigo
  { nx: 0.74, ny: 0.27, color: [110, 231, 183], glowColor: 'rgba(16, 185, 129, 0.22)' }, // Mint-emerald
  { nx: 0.74, ny: 0.74, color: [52, 211, 153], glowColor: 'rgba(16, 185, 129, 0.26)' }, // Deep emerald
];

const CURVE_PAIRS: readonly [number, number][] = [
  [0, 2],
  [0, 3],
  [0, 1],
  [1, 2],
  [1, 3],
  [2, 3],
];

function cubicBezierPoint(
  t: number,
  p0x: number,
  p0y: number,
  p1x: number,
  p1y: number,
  p2x: number,
  p2y: number,
  p3x: number,
  p3y: number,
): { x: number; y: number } {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return {
    x: uuu * p0x + 3 * uu * t * p1x + 3 * u * tt * p2x + ttt * p3x,
    y: uuu * p0y + 3 * uu * t * p1y + 3 * u * tt * p2y + ttt * p3y,
  };
}

export default function AudienceClusterCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 560;
    let height = 440;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = { x: -9999, y: -9999, active: false };

    // Deterministic pseudo-random generator for stable organic composition
    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const particles: Particle[] = [];
    const particlesPerCluster = 46;

    for (let c = 0; c < CLUSTERS.length; c++) {
      for (let i = 0; i < particlesPerCluster; i++) {
        const spread = Math.pow(rand(), 0.72);
        const angle = rand() * Math.PI * 2;
        const baseRadius = 10 + spread * 96;
        particles.push({
          clusterIndex: c,
          angle,
          baseRadius,
          radiusJitter: 5 + rand() * 14,
          angularSpeed: (0.12 + rand() * 0.22) * (rand() > 0.5 ? 1 : -1),
          size: 1.15 + Math.pow(1 - spread, 1.5) * 2.4,
          alpha: 0.32 + (1 - spread) * 0.65,
          phase: rand() * Math.PI * 2,
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
        });
      }
    }

    // Build curved neural streams bridging the 4 clusters
    const curves: FlowCurve[] = [];
    for (const [from, to] of CURVE_PAIRS) {
      const strands = from === 0 && to === 3 ? 5 : from === 1 && to === 2 ? 5 : 4;
      for (let s = 0; s < strands; s++) {
        const offset = (s - (strands - 1) / 2) * 0.11;
        const cFrom = CLUSTERS[from].color;
        const cTo = CLUSTERS[to].color;
        curves.push({
          from,
          to,
          bendX: offset + (rand() - 0.5) * 0.06,
          bendY: offset + (rand() - 0.5) * 0.06,
          phase: rand(),
          speed: 0.08 + rand() * 0.09,
          colorFrom: `rgba(${cFrom[0]}, ${cFrom[1]}, ${cFrom[2]}, 0.34)`,
          colorTo: `rgba(${cTo[0]}, ${cTo[1]}, ${cTo[2]}, 0.34)`,
        });
      }
    }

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

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);

    let animId = 0;
    const startTime = performance.now();

    const drawFrame = (now: number) => {
      const elapsed = prefersReducedMotion ? 1.8 : (now - startTime) * 0.001;
      const scale = Math.min(width, height) / 430;

      ctx.clearRect(0, 0, width, height);

      // Compute gently breathing cluster centers
      const centers = CLUSTERS.map((c, idx) => {
        const driftX = Math.sin(elapsed * 0.55 + idx * 1.7) * 9 * scale;
        const driftY = Math.cos(elapsed * 0.48 + idx * 2.1) * 9 * scale;
        return {
          x: c.nx * width + driftX,
          y: c.ny * height + driftY,
          color: c.color,
          glowColor: c.glowColor,
        };
      });

      // Soft organic atmospheric glows behind each cluster
      for (const center of centers) {
        const radius = 128 * scale;
        const grad = ctx.createRadialGradient(center.x, center.y, 2, center.x, center.y, radius);
        grad.addColorStop(0, center.glowColor);
        grad.addColorStop(1, 'rgba(11, 13, 18, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(center.x, center.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw curved organic flow filaments & moving signal pulses
      const midX = width * 0.5;
      const midY = height * 0.5;

      for (let i = 0; i < curves.length; i++) {
        const curve = curves[i];
        const a = centers[curve.from];
        const b = centers[curve.to];

        const wave = Math.sin(elapsed * 0.7 + i * 0.9) * 18 * scale;
        const cp1x = midX + curve.bendX * width + wave * 0.45;
        const cp1y = midY + curve.bendY * height - wave * 0.35;
        const cp2x = midX - curve.bendX * width * 0.7 - wave * 0.3;
        const cp2y = midY - curve.bendY * height * 0.7 + wave * 0.45;

        const strokeGrad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        strokeGrad.addColorStop(0, curve.colorFrom);
        strokeGrad.addColorStop(0.5, 'rgba(148, 163, 184, 0.14)');
        strokeGrad.addColorStop(1, curve.colorTo);

        ctx.strokeStyle = strokeGrad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, b.x, b.y);
        ctx.stroke();

        // Luminous traveling signal dot along every other filament
        if (i % 2 === 0) {
          const t = (curve.phase + elapsed * curve.speed) % 1;
          const pt = cubicBezierPoint(t, a.x, a.y, cp1x, cp1y, cp2x, cp2y, b.x, b.y);
          const fade = Math.sin(t * Math.PI);
          ctx.fillStyle = `rgba(255, 255, 255, ${0.82 * fade})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.75 * scale, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Update & draw glowing cluster particles with subtle cursor attraction
      for (const p of particles) {
        const center = centers[p.clusterIndex];
        const orbitAngle = p.angle + elapsed * p.angularSpeed;
        const breathing = Math.sin(elapsed * 1.15 + p.phase) * p.radiusJitter;
        const targetX = center.x + Math.cos(orbitAngle) * (p.baseRadius + breathing) * scale;
        const targetY = center.y + Math.sin(orbitAngle) * (p.baseRadius + breathing) * scale;

        if (p.x === 0 && p.y === 0) {
          p.x = targetX;
          p.y = targetY;
        } else {
          p.x += (targetX - p.x) * 0.08;
          p.y += (targetY - p.y) * 0.08;
        }

        let extraGlow = 0;
        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy);
          const maxDist = 115 * scale;
          if (dist < maxDist && dist > 1) {
            const pull = (1 - dist / maxDist) * 14 * scale;
            p.x += (dx / dist) * pull * 0.14;
            p.y += (dy / dist) * pull * 0.14;
            extraGlow = (1 - dist / maxDist) * 0.35;
          }
        }

        const [r, g, b] = center.color;
        const twinkle = 0.78 + 0.22 * Math.sin(elapsed * 2.1 + p.phase);
        const alpha = Math.min(1, (p.alpha + extraGlow) * twinkle);
        const radius = p.size * scale;

        // Soft outer halo for brighter focal nodes
        if (p.size > 2.3) {
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.24})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius * 2.6, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle =
          p.size > 2.6
            ? `rgba(255, 250, 250, ${alpha})`
            : `rgba(${r}, ${g}, ${b}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    animId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.cancelAnimationFrame(animId);
      observer.disconnect();
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="relative w-full h-[340px] sm:h-[420px] lg:h-[470px] select-none">
      <canvas
        ref={canvasRef}
        aria-label="Animated organic constellation of connected audience signal clusters"
        className="w-full h-full block cursor-crosshair"
      />
    </div>
  );
}
