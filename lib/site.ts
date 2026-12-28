/** The live address of the website, without a trailing slash. */
export const SITE_URL = "https://www.sidpin.digital";

/** Sidpin CRM, the company's own product. */
export const CRM_URL = "https://sidpin.com";

/** Sidpin Digital on Google Maps, where the reviews can be read. */
export const GOOGLE_REVIEWS_URL = "https://www.google.com/maps?cid=10862341030747598363";

/** The one public email address. */
export const EMAIL = "sidpindigital@gmail.com";

/** The one public phone number, for calls and WhatsApp. */
export const PHONE = "+91 74538 69244";
export const PHONE_INTERNATIONAL = "+91 74538 69244";
export const PHONE_URL = "tel:+917453869244";

/** MSME (Udyam) registration, and the government website where anyone can check it. */
export const UDYAM_NUMBER = "UDYAM-UK-05-0104688";
export const UDYAM_PORTAL = "https://udyamregistration.gov.in";

/** Opens a WhatsApp chat with Sidpin Digital with a message already written. */
export const whatsappUrl = (text: string) => `https://wa.me/917453869244?text=${encodeURIComponent(text)}`;

/** WhatsApp message for the free video check. */
export const VIDEO_CHECK_URL = whatsappUrl(
  "Namaste, I would like a free video check.\nBusiness name:\nCity:\nInstagram or website:",
);
