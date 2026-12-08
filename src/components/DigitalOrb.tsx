import { motion, useReducedMotion } from 'motion/react';

export function DigitalOrb() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReducedMotion ? { opacity: 0.9 } : { opacity: 0, scale: 0.86 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
    >
      {/* Outer diffused red volumetric aura */}
      <div
        className="absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[34px] sm:h-[250px] sm:w-[250px]"
        style={{
          background:
            'radial-gradient(circle, rgba(194, 1, 0, 0.34) 0%, rgba(101, 0, 0, 0.22) 48%, rgba(5, 5, 5, 0) 76%)',
        }}
      />

      {/* Dark obsidian-crimson 3D sphere */}
      <div
        className="relative h-[148px] w-[148px] overflow-hidden rounded-full sm:h-[164px] sm:w-[164px]"
        style={{
          background:
            'radial-gradient(125% 125% at 32% 24%, rgba(255, 23, 23, 0.14) 0%, rgba(101, 0, 0, 0.42) 28%, rgba(17, 17, 17, 0.94) 64%, rgba(5, 5, 5, 0.98) 100%)',
          boxShadow:
            'inset 0 1px 1px rgba(255, 255, 255, 0.14), inset 0 -18px 34px rgba(194, 1, 0, 0.24), 0 0 48px rgba(101, 0, 0, 0.32)',
        }}
      >
        {/* Slow rotating metallic crimson sheen */}
        <div
          className="animate-skale-orb absolute -inset-6 opacity-55"
          style={{
            background:
              'conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(255, 23, 23, 0.22) 45deg, transparent 115deg, rgba(194, 1, 0, 0.18) 220deg, transparent 310deg)',
          }}
        />

        {/* Deep matte core mask so foreground logo stays razor sharp */}
        <div
          className="absolute inset-[1px] rounded-full"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(5, 5, 5, 0.68) 0%, rgba(11, 6, 6, 0.56) 54%, rgba(101, 0, 0, 0.18) 84%, rgba(255, 23, 23, 0.14) 100%)',
          }}
        />

        {/* Crisp specular rim highlight */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            border: '1px solid rgba(255, 255, 255, 0.08)',
            maskImage: 'linear-gradient(160deg, black 0%, transparent 65%)',
            WebkitMaskImage: 'linear-gradient(160deg, black 0%, transparent 65%)',
          }}
        />
      </div>
    </motion.div>
  );
}
