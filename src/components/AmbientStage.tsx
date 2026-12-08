import type { CSSProperties } from 'react';

interface ParticleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
  dx: string;
  opacity: number;
}

const PARTICLES: ParticleSpec[] = [
  { id: 1, left: '14%', top: '26%', size: 2, duration: '18s', delay: '-2s', dx: '10px', opacity: 0.34 },
  { id: 2, left: '28%', top: '62%', size: 1.5, duration: '22s', delay: '-9s', dx: '-8px', opacity: 0.24 },
  { id: 3, left: '42%', top: '38%', size: 2, duration: '16s', delay: '-5s', dx: '6px', opacity: 0.32 },
  { id: 4, left: '61%', top: '22%', size: 1.5, duration: '20s', delay: '-13s', dx: '-10px', opacity: 0.26 },
  { id: 5, left: '76%', top: '48%', size: 2.5, duration: '19s', delay: '-7s', dx: '12px', opacity: 0.3 },
  { id: 6, left: '84%', top: '72%', size: 1.5, duration: '24s', delay: '-15s', dx: '-6px', opacity: 0.2 },
  { id: 7, left: '21%', top: '80%', size: 2, duration: '17s', delay: '-4s', dx: '8px', opacity: 0.25 },
  { id: 8, left: '53%', top: '76%', size: 1.5, duration: '21s', delay: '-11s', dx: '-9px', opacity: 0.22 },
  { id: 9, left: '68%', top: '64%', size: 2, duration: '15s', delay: '-3s', dx: '7px', opacity: 0.28 },
  { id: 10, left: '36%', top: '18%', size: 1.5, duration: '23s', delay: '-17s', dx: '5px', opacity: 0.22 },
  { id: 11, left: '88%', top: '30%', size: 2, duration: '19s', delay: '-8s', dx: '-11px', opacity: 0.26 },
  { id: 12, left: '9%', top: '50%', size: 1.5, duration: '20s', delay: '-12s', dx: '9px', opacity: 0.22 },
];

export function AmbientStage() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden bg-[#050505]"
    >
      {/* Primary studio crimson diffused spotlight behind hero */}
      <div
        className="animate-skale-ambient absolute left-1/2 top-[-6%] h-[460px] w-[540px] -translate-x-1/2 rounded-full blur-[110px] sm:h-[540px] sm:w-[680px]"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(194, 1, 0, 0.26) 0%, rgba(101, 0, 0, 0.16) 44%, rgba(5, 5, 5, 0) 76%)',
        }}
      />

      {/* Secondary warm crimson depth bounce below cards */}
      <div
        className="animate-skale-ambient-secondary absolute bottom-[-14%] left-1/2 h-[380px] w-[460px] -translate-x-1/2 rounded-full blur-[120px] sm:w-[620px]"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(101, 0, 0, 0.22) 0%, rgba(194, 1, 0, 0.08) 46%, rgba(5, 5, 5, 0) 78%)',
        }}
      />

      {/* Ultra-subtle architectural radial hairline horizon */}
      <div
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 24%, rgba(255, 255, 255, 0.035) 0%, transparent 58%)',
        }}
      />

      {/* Sparse slow-moving crimson dust particles */}
      {PARTICLES.map((p) => {
        const style: CSSProperties & {
          '--particle-duration': string;
          '--particle-delay': string;
          '--particle-dx': string;
          '--particle-opacity': number;
        } = {
          left: p.left,
          top: p.top,
          width: `${p.size}px`,
          height: `${p.size}px`,
          '--particle-duration': p.duration,
          '--particle-delay': p.delay,
          '--particle-dx': p.dx,
          '--particle-opacity': p.opacity,
          background: 'radial-gradient(circle, #FF1717 0%, #C20100 60%, transparent 100%)',
          boxShadow: '0 0 6px rgba(255, 23, 23, 0.4)',
        };
        return (
          <span
            key={p.id}
            className="animate-skale-particle absolute rounded-full opacity-0"
            style={style}
          />
        );
      })}

      {/* Subtle tactile studio film grain */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.025] mix-blend-overlay"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="skale-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#skale-grain)" />
      </svg>
    </div>
  );
}
