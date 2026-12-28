import { getSite } from "./content";

/** Kurumsal WhatsApp hattını, konuya özel hazır mesajla açan adres. */
export function whatsappUrl(subject: string): string {
  const number = getSite().contact.phoneHref.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(`Merhaba, ${subject} hakkında bilgi almak istiyorum.`)}`;
}
