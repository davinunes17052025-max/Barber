import { site } from '../config/site.js';

/** Link do WhatsApp com a mensagem automática de agendamento. */
export function getWhatsAppUrl(message = site.whatsapp.message) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

/** Endereço completo em uma linha (usado nos links de mapa). */
export function getFullAddress() {
  const { street, neighborhood, city, state, zip } = site.address;
  return `${street}, ${neighborhood}, ${city} - ${state}, ${zip}`;
}

/** Abre o Google Maps com a rota até a barbearia. */
export function getDirectionsUrl() {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(getFullAddress())}`;
}

/** Mapa incorporado (não exige chave de API). */
export function getMapEmbedUrl() {
  return `https://www.google.com/maps?q=${encodeURIComponent(getFullAddress())}&output=embed`;
}

/** Texto do horário de um dia, ou "a definir" enquanto estiver vazio. */
export function formatHours({ open, close }) {
  return open && close ? `${open} às ${close}` : 'a definir';
}
