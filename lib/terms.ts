/**
 * Terms of Service content for /terms.
 */

import type { PolicySection } from "@/components/policy/PolicyPage";

export const TERMS_EFFECTIVE = "Effective December 9, 2026";

export const TERMS_INTRO =
  "These Terms of Service (\"Terms\") apply when you use sidpin.digital, contact us, or buy any service from SidPin Digital (\"SidPin\", \"we\", \"us\"), a micro enterprise registered with the Ministry of MSME, Government of India (Udyam Registration No. UDYAM-UK-05-0104688), at 1st Floor, Birla Farm, Miyawalai Dharamshala, Haripur Kalan, Rishikesh, Dehradun, Uttarakhand 249205, India.";

export const TERMS_SECTIONS: PolicySection[] = [
  {
    id: "agreement",
    title: "Agreement",
    body: [
      { type: "p", text: "By using our website or services, you agree to these Terms. Please also read our Privacy Policy." },
    ],
  },
  {
    id: "our-services",
    title: "Our services",
    body: [
      { type: "p", text: "SidPin provides creative production (videography, cinematography, brand films, reels, photography and post-production), digital marketing (social media management, content strategy, SEO and performance marketing), website and technology solutions (business websites, e-commerce, web applications, CRM and automation) and branding and design." },
      { type: "p", text: "The exact work for each project is set out in a written proposal approved by both you and SidPin. If anything in a proposal is different from these Terms, the proposal applies for that project." },
    ],
  },
  {
    id: "enquiries-and-our-ai-assistant",
    title: "Enquiries and our AI assistant",
    body: [
      { type: "p", text: "We use an AI assistant to reply to enquiries on WhatsApp. The assistant gives general information only. Prices, timelines and scope are binding only when they are in a written proposal approved by SidPin. You can ask to talk to a member of our team at any time." },
    ],
  },
  {
    id: "proposals-and-quotations",
    title: "Proposals and quotations",
    body: [
      { type: "ul", items: [
        "Each proposal lists the deliverables, what is not included, the timeline, the number of revision rounds, the price and the payment schedule.",
        "A proposal is valid for the period stated on it. If no period is stated, it is valid for 15 days.",
        "A project starts when you accept the proposal and we receive the advance payment.",
      ] },
    ],
  },
  {
    id: "payments",
    title: "Payments",
    body: [
      { type: "ul", items: [
        "Prices are in Indian Rupees unless the proposal says otherwise. GST is charged extra where applicable.",
        "Unless the proposal says otherwise, we ask for an advance before work starts, and the balance before final delivery, website launch or handover of final files.",
        "You can pay through our payment links (Razorpay) or bank transfer. A payment counts only when it is received in our account. Screenshots are not proof of payment.",
        "If a payment is late, we may pause work until it is received. Timelines will move by the same number of days.",
        "Ad spend on platforms such as Meta or Google, domain, hosting, paid plugins, stock media and other third-party costs are not included unless the proposal says so.",
      ] },
    ],
  },
  {
    id: "your-responsibilities",
    title: "Your responsibilities",
    body: [
      { type: "ul", items: [
        "Share content, materials, access and feedback on time. If these are late, the timeline moves accordingly.",
        "Name one decision-maker who approves work on your side.",
        "Make sure you have the rights to all content you give us (logos, photos, music, text and so on). You are responsible for any claim arising from content you provide.",
        "For shoots at your premises, arrange the required permissions, access and a safe working space.",
      ] },
    ],
  },
  {
    id: "revisions",
    title: "Revisions",
    body: [
      { type: "p", text: "The number of revision rounds included is stated in the proposal. Please send changes as one numbered list per round. Extra rounds, or changes that go beyond the agreed scope, will be quoted separately before we do them." },
    ],
  },
  {
    id: "shoots",
    title: "Shoots",
    body: [
      { type: "ul", items: [
        "Shoot dates are confirmed in writing.",
        "If you need to reschedule, please tell us at least 48 hours before the shoot. Late rescheduling or cancellation may be charged as stated in the proposal.",
        "If weather, safety or other events outside our control affect a shoot, we will agree a new date with you.",
        "Travel and stay outside our service area are charged as stated in the proposal.",
      ] },
    ],
  },
  {
    id: "ownership-and-use-of-work",
    title: "Ownership and use of work",
    body: [
      { type: "ul", items: [
        "When you have paid in full, you own the final deliverables listed in the proposal.",
        "Until full payment, all work remains SidPin's property and may not be used.",
        "SidPin keeps ownership of its own tools, templates, code libraries, methods and unused raw footage, unless the proposal says otherwise. You receive the right to use any of these that are part of your final deliverables.",
        "We show your work in our portfolio or case studies only with your permission.",
      ] },
    ],
  },
  {
    id: "no-guaranteed-results",
    title: "No guaranteed results",
    body: [
      { type: "p", text: "We work hard to get you good results, but we do not guarantee specific outcomes such as search rankings, followers, views, leads or sales. These depend on many things outside our control, including platform algorithms and market conditions." },
    ],
  },
  {
    id: "cancellations-and-refunds",
    title: "Cancellations and refunds",
    body: [
      { type: "ul", items: [
        "Before work starts: if you cancel, we refund the advance minus any payment processing charges.",
        "After work has started: payments for work already done are not refundable. If you cancel during a project, we will charge for the work completed up to that date, and we will hand over the completed work once it is paid for.",
        "Monthly services (such as social media management) can be cancelled with 30 days' written notice, unless the proposal says otherwise.",
        "Approved refunds are made to the original payment method within 7–10 working days.",
      ] },
    ],
  },
  {
    id: "website-support",
    title: "Website support",
    body: [
      { type: "p", text: "The support period after a website goes live is stated in the proposal. After that, support and updates are available through a monthly care plan or at our standard rates." },
    ],
  },
  {
    id: "confidentiality",
    title: "Confidentiality",
    body: [
      { type: "p", text: "We keep your business information confidential and use it only for your project. We never share one client's information or work with another client." },
    ],
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of liability",
    body: [
      { type: "p", text: "To the extent permitted by law, SidPin's total liability for any claim related to a project is limited to the amount you paid for that project. We are not liable for indirect losses, such as loss of profit or business, or for problems caused by third-party platforms and services." },
    ],
  },
  {
    id: "ending-the-agreement",
    title: "Ending the agreement",
    body: [
      { type: "p", text: "Either party may end a project if the other party seriously breaks these Terms and does not fix the problem within 7 days of written notice. Sections on payments, ownership, confidentiality and liability continue to apply after a project ends." },
    ],
  },
  {
    id: "governing-law",
    title: "Governing law",
    body: [
      { type: "p", text: "These Terms are governed by the laws of India. Courts in Dehradun, Uttarakhand have jurisdiction over any dispute." },
    ],
  },
  {
    id: "changes-to-these-terms",
    title: "Changes to these Terms",
    body: [
      { type: "p", text: "We may update these Terms from time to time. The latest version will always be on this page. Projects already agreed continue under the Terms that applied when the proposal was accepted." },
    ],
  },
  {
    id: "contact",
    title: "Contact",
    body: [
      { type: "p", text: "Phone: +91 74538 69244" },
      { type: "p", text: "Email: sidpindigital@gmail.com" },
      { type: "p", text: "Address: 1st Floor, Birla Farm, Miyawalai Dharamshala, Haripur Kalan, Rishikesh, Dehradun, Uttarakhand 249205, India" },
    ],
  },
];
