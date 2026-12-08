import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export type CardVariant = 'primary' | 'glass' | 'location';

interface FloatingActionCardProps {
  variant: CardVariant;
  title: string;
  subtitle: string;
  icon: ReactNode;
  href: string | null;
  onMissingHrefMessage?: string;
  floatDuration: number;
  floatDelay: number;
  entranceDelay: number;
}

export function FloatingActionCard({
  variant,
  title,
  subtitle,
  icon,
  href,
  onMissingHrefMessage,
  floatDuration,
  floatDelay,
  entranceDelay,
}: FloatingActionCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isPressed, setIsPressed] = useState(false);
  const [showConfigHint, setShowConfigHint] = useState(false);

  const isPrimary = variant === 'primary';
  const isLocation = variant === 'location';

  const handlePressStart = () => {
    setIsPressed(true);
  };

  const handlePressEnd = () => {
    window.setTimeout(() => setIsPressed(false), 180);
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!href) {
      e.preventDefault();
      setShowConfigHint((prev) => !prev);
    }
  };

  const cardSurfaceClass = isPrimary
    ? 'bg-gradient-to-b from-[#130707]/95 via-[#0B0606]/95 to-[#070505]/95 shadow-[0_18px_40px_-14px_rgba(194,1,0,0.34),0_6px_18px_-6px_rgba(0,0,0,0.9)]'
    : 'bg-gradient-to-b from-[#161616]/88 via-[#111111]/90 to-[#0B0B0B]/92 shadow-[0_16px_36px_-14px_rgba(0,0,0,0.92),0_4px_12px_-4px_rgba(101,0,0,0.18)]';

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.48,
        delay: entranceDelay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="w-full"
    >
      {/* Efeito 01 — Floating Buttons (staggered gentle drift) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                y: [0, -3.5, 0],
              }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : {
                duration: floatDuration,
                delay: floatDelay,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
      >
        <motion.a
          href={href ?? '#configurar-link'}
          target={href ? '_blank' : undefined}
          rel={href ? 'noopener noreferrer' : undefined}
          onClick={handleClick}
          onPointerDown={handlePressStart}
          onPointerUp={handlePressEnd}
          onPointerCancel={handlePressEnd}
          onPointerLeave={handlePressEnd}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.978 }}
          transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className={`group relative flex min-h-[76px] w-full touch-manipulation items-center justify-between gap-3.5 overflow-hidden rounded-[20px] px-4 py-3.5 backdrop-blur-xl transition-[box-shadow,background-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF1717] sm:min-h-[82px] sm:px-5 ${cardSurfaceClass}`}
        >
          {/* Base ultra-thin hairline border */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-[20px] border transition-colors duration-200 ${
              isPrimary
                ? 'border-[#C20100]/45 group-hover:border-[#FF1717]/65'
                : 'border-white/[0.08] group-hover:border-[#C20100]/40'
            }`}
          />

          {/* Primary CTA: continuous circulating crimson perimeter beam */}
          {isPrimary && (
            <span
              aria-hidden="true"
              className="skale-border-mask pointer-events-none absolute inset-0 rounded-[20px] p-[1px]"
            >
              <span
                className="animate-skale-beam absolute left-1/2 top-1/2 h-[220%] w-[220%]"
                style={{
                  background:
                    'conic-gradient(from 0deg, transparent 0deg, rgba(194,1,0,0.18) 25deg, #FF1717 58deg, rgba(255,23,23,0.45) 80deg, transparent 115deg, transparent 360deg)',
                }}
              />
            </span>
          )}

          {/* Secondary / Location cards: horizontal specular red border sweep on hover/press */}
          {!isPrimary && (
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-6 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF1717]/60 to-transparent transition-all duration-300 ${
                isPressed
                  ? 'opacity-100 scale-x-100'
                  : 'opacity-25 scale-x-75 group-hover:opacity-85 group-hover:scale-x-100'
              }`}
            />
          )}

          {/* Efeito 04 — Smoked dark glass top reflection */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-[20px] bg-gradient-to-b from-white/[0.045] to-transparent"
          />

          {/* Efeito 03 — Tactile touch crimson illumination burst */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-[20px] transition-opacity duration-200 ${
              isPressed ? 'opacity-100' : 'opacity-0 group-hover:opacity-40'
            }`}
            style={{
              background: isPrimary
                ? 'radial-gradient(85% 110% at 50% 50%, rgba(255, 23, 23, 0.16) 0%, rgba(194, 1, 0, 0.06) 55%, transparent 100%)'
                : 'radial-gradient(85% 110% at 50% 50%, rgba(194, 1, 0, 0.13) 0%, transparent 72%)',
              boxShadow: isPressed
                ? 'inset 0 0 0 1px rgba(255, 23, 23, 0.55)'
                : undefined,
            }}
          />

          {/* Left Icon Well + Text Stack */}
          <div className="relative z-10 flex min-w-0 items-center gap-3.5">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border transition-all duration-200 sm:h-12 sm:w-12 ${
                isPrimary
                  ? 'border-[#C20100]/45 bg-gradient-to-b from-[#C20100]/22 to-[#650000]/16 text-[#FF1717] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_20px_-4px_rgba(255,23,23,0.45)] group-hover:border-[#FF1717]/70'
                  : 'border-white/[0.09] bg-white/[0.03] text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] group-hover:border-[#C20100]/45 group-hover:text-white'
              } ${
                isLocation
                  ? 'group-hover:-translate-y-0.5 group-active:-translate-y-0.5'
                  : 'group-hover:scale-[1.03]'
              }`}
            >
              {icon}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="truncate text-[15.5px] font-medium leading-tight tracking-[-0.01em] text-white sm:text-[16.5px]">
                  {title}
                </span>
              </div>
              <p className="mt-0.5 truncate text-[13px] font-normal leading-snug text-[#969696] transition-colors duration-200 group-hover:text-[#B5B5B5] sm:text-[13.5px]">
                {showConfigHint && onMissingHrefMessage ? onMissingHrefMessage : subtitle}
              </p>
            </div>
          </div>

          {/* Right clickable affordance arrow */}
          <div
            aria-hidden="true"
            className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
              isPrimary
                ? 'bg-[#C20100]/18 text-[#FF1717] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#C20100]/30'
                : 'text-[#858585] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white'
            }`}
          >
            <ArrowUpRight className="h-[17px] w-[17px]" strokeWidth={1.75} />
          </div>
        </motion.a>
      </motion.div>
    </motion.div>
  );
}
