import { SKALE_LOGO_SRC } from '../config/skale';

interface SkaleLogoProps {
  className?: string;
}

/**
 * Renderiza a logomarca oficial da Skale Marketing sem deformações ou alterações,
 * ajustando apenas o enquadramento sobre a margem transparente do arquivo original (1920x1080)
 * para centralização óptica perfeita sobre o Orbe Digital.
 */
export function SkaleLogo({ className = '' }: SkaleLogoProps) {
  return (
    <div
      className={`relative aspect-[1530/453] w-[206px] select-none overflow-hidden sm:w-[236px] ${className}`}
      style={{
        filter: 'drop-shadow(0 10px 28px rgba(0, 0, 0, 0.85))',
      }}
    >
      <img
        src={SKALE_LOGO_SRC}
        alt="Skale Marketing"
        referrerPolicy="no-referrer"
        draggable={false}
        className="pointer-events-none absolute max-w-none select-none"
        style={{
          width: '125.4902%',
          height: '238.4106%',
          left: '-11.9608%',
          top: '-71.3024%',
        }}
      />
    </div>
  );
}
