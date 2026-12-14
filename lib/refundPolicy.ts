/**
 * Cancellation and Refund Policy content for /refund-policy.
 * Matches the "Cancellations and refunds" and "Payments" sections of /terms.
 */

import type { PolicySection } from "@/components/policy/PolicyPage";

export const REFUND_EFFECTIVE = "Effective December 10, 2026";

export const REFUND_INTRO =
  "This policy explains how cancellations and refunds work for services bought from SidPin Digital (\"SidPin\", \"we\", \"us\"), a micro enterprise registered with the Ministry of MSME, Government of India (Udyam Registration No. UDYAM-UK-05-0104688), at 1st Floor, Birla Farm, Miyawalai Dharamshala, Haripur Kalan, Rishikesh, Dehradun, Uttarakhand 249205, India. It is part of our Terms of Service. If your signed proposal says something different, the proposal applies.";

export const REFUND_SECTIONS: PolicySection[] = [
  {
    id: "what-we-sell",
    title: "What this policy covers",
    body: [
      { type: "p", text: "We sell services: video and photo production, digital marketing, websites and technology, and branding and design. Every project has a written proposal that lists the deliverables, timeline, price and payment schedule." },
    ],
  },
  {
    id: "before-work-starts",
    title: "Cancelling before work starts",
    body: [
      { type: "p", text: "A project starts when you accept the proposal and we receive the advance payment. If you cancel before we start work, we refund the advance minus any payment processing charges." },
    ],
  },
  {
    id: "after-work-starts",
    title: "Cancelling after work has started",
    body: [
      { type: "ul", items: [
        "Payments for work already done are not refundable.",
        "If you cancel during a project, we charge for the work completed up to that date.",
        "We hand over the completed work once it is paid for.",
      ] },
    ],
  },
  {
    id: "shoots",
    title: "Shoots",
    body: [
      { type: "p", text: "If you need to reschedule a shoot, please tell us at least 48 hours before the shoot. Late rescheduling or cancellation may be charged as stated in the proposal." },
    ],
  },
  {
    id: "monthly-services",
    title: "Monthly services",
    body: [
      { type: "p", text: "Monthly services, such as social media management, can be cancelled with 30 days' written notice, unless the proposal says otherwise." },
    ],
  },
  {
    id: "how-refunds-are-paid",
    title: "How refunds are paid",
    body: [
      { type: "ul", items: [
        "Approved refunds are made to the original payment method within 7–10 working days.",
        "Payments made online through Razorpay are refunded through Razorpay to the same card, UPI or bank account. Bank transfers are refunded to the account they came from.",
        "Your bank may take a few more days to show the refund in your account.",
      ] },
    ],
  },
  {
    id: "how-to-ask",
    title: "How to cancel or ask for a refund",
    body: [
      { type: "p", text: "Email sidpindigital@gmail.com or call +91 74538 69244 with your name, the invoice or proposal number and the reason." },
    ],
  },
];
