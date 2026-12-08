import { Globe, MapPin } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { AmbientStage } from './components/AmbientStage';
import { DigitalOrb } from './components/DigitalOrb';
import { FloatingActionCard } from './components/FloatingActionCard';
import { SkaleLogo } from './components/SkaleLogo';
import {
  SKALE_INSTAGRAM_URL,
  SKALE_MAPS_URL,
  getWebsiteHref,
  getWhatsAppHref,
} from './config/skale';

function WhatsAppMinimalIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[21px] w-[21px]"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.7 9.4c.2-.4.4-.4.6-.4h.5c.15 0 .35.05.45.3l.6 1.45c.08.2.05.38-.08.53l-.35.42c-.12.14-.15.3-.05.48.35.62.92 1.24 1.68 1.68.18.1.35.07.48-.05l.48-.44c.16-.14.36-.16.55-.07l1.38.65c.23.11.3.28.26.5-.07.56-.45 1.15-1.1 1.32-.6.16-1.45.05-2.6-.48-1.56-.72-2.75-1.95-3.45-3.45-.5-1.08-.62-1.94-.42-2.55.12-.38.4-.72.64-.95z" />
    </svg>
  );
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();

  // Efeito 06 — Scroll Depth (compositor-only y parallax)
  const heroDepthY = useTransform(scrollY, [0, 300], [0, prefersReducedMotion ? 0 : -14]);
  const cardsDepthY = useTransform(scrollY, [0, 300], [0, prefersReducedMotion ? 0 : -5]);

  const whatsappHref = getWhatsAppHref();
  const websiteHref = getWebsiteHref();

  return (
    <div className="relative min-h-[100dvh] w-full bg-[#050505] text-white">
      <AmbientStage />

      <main className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-[440px] flex-col justify-between px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.75rem,env(safe-area-inset-top))] sm:px-6 sm:pb-10 sm:pt-12">
        {/* HERO SECTION */}
        <section aria-label="Apresentação Skale Marketing" className="flex flex-col items-center text-center">
          {/* Logo + Digital Orb Stage */}
          <motion.div
            style={{ y: heroDepthY }}
            className="relative flex h-[132px] w-full items-center justify-center sm:h-[148px]"
          >
            <DigitalOrb />

            {/* Efeito 07 — Logo Reveal */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.93 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex items-center justify-center"
            >
              <SkaleLogo />
            </motion.div>
          </motion.div>

          {/* Identification Lockup */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2 flex flex-col items-center gap-0.5"
          >
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#D8D8D8]">
              SKALE MARKETING
            </p>
            <p className="text-[10px] font-normal tracking-[0.22em] text-[#858585]">
              RIO VERDE • GOIÁS
            </p>
          </motion.div>

          {/* Primary Headline & Value Proposition */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 max-w-[340px] sm:mt-5 sm:max-w-[380px]"
          >
            <h1 className="text-balance text-[24px] font-bold leading-[1.14] tracking-[-0.025em] text-white sm:text-[28px]">
              O próximo nível do seu negócio começa aqui.
            </h1>
            <p className="mt-2.5 text-pretty text-[14px] font-normal leading-[1.5] text-[#A2A2A2] sm:text-[15px]">
              Estratégia, criatividade e performance para empresas que querem crescer.
            </p>
          </motion.div>
        </section>

        {/* THREE FLOATING ACTION SURFACES */}
        <motion.section
          aria-label="Canais oficiais"
          style={{ y: cardsDepthY }}
          className="my-6 flex w-full flex-col gap-3.5 sm:my-8 sm:gap-4"
        >
          {/* Botão 01 — Fale com a Skale */}
          <FloatingActionCard
            variant="primary"
            title="Fale com a Skale"
            subtitle="Converse com nossos especialistas."
            icon={<WhatsAppMinimalIcon />}
            href={whatsappHref}
            floatDuration={5.4}
            floatDelay={0}
            entranceDelay={0.18}
          />

          {/* Botão 02 — Explore nosso site */}
          <FloatingActionCard
            variant="glass"
            title="Explore nosso site"
            subtitle="Conheça a Skale Marketing."
            icon={<Globe className="h-[20px] w-[20px]" strokeWidth={1.65} />}
            href={websiteHref}
            onMissingHrefMessage="Configure VITE_SKALE_WEBSITE_URL para ativar o site oficial."
            floatDuration={6.2}
            floatDelay={0.9}
            entranceDelay={0.24}
          />

          {/* Botão 03 — Onde estamos */}
          <FloatingActionCard
            variant="location"
            title="Onde estamos"
            subtitle="Rio Verde — Goiás."
            icon={<MapPin className="h-[20px] w-[20px]" strokeWidth={1.65} />}
            href={SKALE_MAPS_URL}
            floatDuration={5.8}
            floatDelay={1.6}
            entranceDelay={0.3}
          />
        </motion.section>

        {/* MINIMALIST FOOTER */}
        <motion.footer
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center"
        >
          {/* Ultra-thin hairline divider */}
          <div
            aria-hidden="true"
            className="mb-5 h-px w-full bg-gradient-to-r from-transparent via-white/14 to-transparent"
          />

          <p className="text-[11px] font-medium tracking-[0.24em] text-white/85">
            SKALE MARKETING
          </p>
          <p className="mt-1 text-[12.5px] font-normal text-[#969696]">
            Marketing que entrega. Clientes que comprovam.
          </p>

          <a
            href={SKALE_INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-[44px] items-center rounded-md px-3 text-[12.5px] font-medium text-[#C8C8C8] underline decoration-white/20 underline-offset-4 transition-colors duration-200 hover:text-white hover:decoration-[#FF1717]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF1717]"
          >
            Instagram: @skale.business
          </a>

          <p className="mt-2.5 text-[11px] font-normal text-[#858585]">
            © 2026 Skale Marketing.
          </p>
        </motion.footer>
      </main>
    </div>
  );
}
