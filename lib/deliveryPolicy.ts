/**
 * Shipping and Delivery Policy content for /shipping-delivery-policy.
 * SidPin sells services; deliverables are sent digitally.
 */

import type { PolicySection } from "@/components/policy/PolicyPage";

export const DELIVERY_EFFECTIVE = "Effective December 10, 2026";

export const DELIVERY_INTRO =
  "SidPin Digital (\"SidPin\", \"we\", \"us\"), Udyam Registration No. UDYAM-UK-05-0104688, Rishikesh, Uttarakhand, India, sells creative production, digital marketing, website and branding services. We do not sell or ship physical products. This page explains how and when you receive what you paid for.";

export const DELIVERY_SECTIONS: PolicySection[] = [
  {
    id: "how-we-deliver",
    title: "How we deliver",
    body: [
      { type: "ul", items: [
        "Videos, photos, designs, documents and other files are delivered digitally, by email, WhatsApp, a Google Drive folder or a download link.",
        "Websites and online work are delivered by publishing them on your domain or account, or by handing over access.",
        "Shoots take place at the location agreed in the proposal.",
        "Nothing is shipped by post or courier. If a project ever includes a physical item, delivery is agreed in writing first.",
      ] },
    ],
  },
  {
    id: "when-we-deliver",
    title: "When we deliver",
    body: [
      { type: "ul", items: [
        "Each proposal lists the deliverables and the timeline.",
        "A project starts when you accept the proposal and we receive the advance payment.",
        "Unless the proposal says otherwise, the balance is due before final delivery, website launch or handover of final files.",
        "If a payment is late, we may pause work until it is received, and the timeline moves by the same number of days. If content, materials, access or feedback from you are late, the timeline moves accordingly.",
      ] },
    ],
  },
  {
    id: "delivery-charges",
    title: "Delivery charges",
    body: [
      { type: "p", text: "There is no extra charge for digital delivery. Travel and stay outside our service area are charged as stated in the proposal." },
    ],
  },
  {
    id: "problems",
    title: "If something is missing",
    body: [
      { type: "p", text: "If you have not received a deliverable by the date in your proposal, or a link does not work, email sidpindigital@gmail.com or call +91 74538 69244." },
    ],
  },
];
