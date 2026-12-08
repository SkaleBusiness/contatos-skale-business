/**
 * Configuração central da Skale Marketing.
 * Atualize as variáveis de ambiente (VITE_SKALE_WHATSAPP_NUMBER e VITE_SKALE_WEBSITE_URL)
 * ou ajuste diretamente os valores abaixo antes da publicação.
 */

const RAW_WHATSAPP_NUMBER = import.meta.env.VITE_SKALE_WHATSAPP_NUMBER || '556499438948';
const RAW_WEBSITE_URL = import.meta.env.VITE_SKALE_WEBSITE_URL || 'https://skalemarketing.com.br';

export const SKALE_WHATSAPP_NUMBER = RAW_WHATSAPP_NUMBER.replace(/\D/g, '');

export const SKALE_WEBSITE_URL = RAW_WEBSITE_URL.trim();

export const SKALE_WHATSAPP_MESSAGE =
  'Olá vim pelo instagram e quero atendimento de um especialista Skale.';

export const SKALE_MAPS_URL =
  'https://www.google.com/maps/place/Skale+Marketing/data=!4m2!3m1!1s0x0:0xb71177fae3f57241?sa=X&ved=1t:2428&ictx=111';

export const SKALE_INSTAGRAM_URL = 'https://www.instagram.com/skale.business/';

export const SKALE_LOGO_SRC = '/assets/aistudio/logomarca_skale_ef9afbc7.png';

export function getWhatsAppHref(): string {
  const encodedMessage = encodeURIComponent(SKALE_WHATSAPP_MESSAGE);
  if (SKALE_WHATSAPP_NUMBER.length > 0) {
    return `https://wa.me/${SKALE_WHATSAPP_NUMBER}?text=${encodedMessage}`;
  }
  return `https://wa.me/?text=${encodedMessage}`;
}

export function getWebsiteHref(): string | null {
  if (!SKALE_WEBSITE_URL) {
    return null;
  }
  if (/^https?:\/\//i.test(SKALE_WEBSITE_URL)) {
    return SKALE_WEBSITE_URL;
  }
  return `https://${SKALE_WEBSITE_URL}`;
}
