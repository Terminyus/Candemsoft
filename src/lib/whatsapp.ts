import { getSite } from "./content";

/** Kurumsal WhatsApp hattını, konuya özel hazır mesajla açan adres. */
export function whatsappUrl(subject: string): string {
  const [address] = getSite().contact.whatsapp.split("?");
  return `${address}?text=${encodeURIComponent(`Merhaba, ${subject} hakkında bilgi almak istiyorum.`)}`;
}
