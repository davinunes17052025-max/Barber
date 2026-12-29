import { getWhatsAppUrl } from '../lib/utils.js';
import { WhatsAppIcon } from './Icons.jsx';

/** Botão flutuante presente em todas as telas para agendar pelo WhatsApp. */
export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar horário pelo WhatsApp"
      title="Agendar pelo WhatsApp"
      className="animate-pulse-soft fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform duration-300 hover:-translate-y-1 hover:scale-105 sm:bottom-8 sm:right-8 sm:h-16 sm:w-16"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
