import { WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "../config/site";

/** True once a valid international number is set in config/site.ts. */
export const HAS_WHATSAPP = /^\d{11,15}$/.test(WHATSAPP_NUMBER);

/** Click-to-chat link that opens WhatsApp with the message pre-filled. */
export function whatsappUrl(message = WHATSAPP_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** "254712345678" → "+254 712 345 678" */
export function whatsappDisplay() {
  const n = WHATSAPP_NUMBER;
  if (n.startsWith("254") && n.length === 12) {
    return `+254 ${n.slice(3, 6)} ${n.slice(6, 9)} ${n.slice(9)}`;
  }
  return `+${n}`;
}
