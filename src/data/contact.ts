/**
 * Shared official InteractUp contact & community channels.
 * Non-engineers can update links or phone numbers here in one place.
 */
export const CONTACT = {
  whatsappCommunityUrl: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0",
  whatsappNumberDisplay: "+91 83838 48516",
  whatsappDirectUrl: "https://wa.me/918383848516",
  linkedinUrl: "https://www.linkedin.com/company/interactup/",
  instagramUrl: "https://www.instagram.com/interactup/",
} as const;

export function buildWhatsAppPrefillUrl(message: string): string {
  return `${CONTACT.whatsappDirectUrl}?text=${encodeURIComponent(message)}`;
}
