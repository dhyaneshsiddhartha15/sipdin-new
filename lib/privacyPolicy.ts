/**
 * Privacy Policy content for /privacy-policy (DPDP Act 2023 aligned).
 */

import type { PolicySection } from "@/components/policy/PolicyPage";

export const PRIVACY_EFFECTIVE = "Effective December 30, 2026";

export const PRIVACY_INTRO =
  "This Privacy Policy explains how SidPin Digital (\"SidPin\", \"we\", \"us\") collects, uses, shares and protects your personal data when you visit sidpin.digital, contact us on WhatsApp or any other channel, or use our services.";

export const PRIVACY_SECTIONS: PolicySection[] = [
  {
    id: "who-we-are",
    title: "Who We Are",
    body: [
      { type: "p", text: "SidPin Digital is a micro enterprise registered with the Ministry of MSME, Government of India (Udyam Registration No. UDYAM-UK-05-0104688)." },
      { type: "p", text: "Registered address: 1st Floor, Birla Farm, Miyawalai Dharamshala, Haripur Kalan, Rishikesh, Dehradun, Uttarakhand 249205, India" },
      { type: "p", text: "Phone: +91 74538 69244" },
      { type: "p", text: "Email: sidpindigital@gmail.com" },
      { type: "p", text: "We follow the Digital Personal Data Protection Act, 2023, the rules made under it, and the Information Technology Act, 2000." },
    ],
  },
  {
    id: "personal-data-we-collect",
    title: "Personal data we collect",
    body: [
      { type: "ul", items: [
        "Contact details: your name, phone or WhatsApp number, email address, business name and city.",
        "Enquiry details: the service you need, your goals, budget range, timeline, and links to your website or social media accounts.",
        "Messages and calls: what you send us on WhatsApp, email, website forms and social media messages, and notes from calls and meetings.",
        "Project materials: logos, photos, videos, text, product information and other content you share for your project.",
        "Access details: logins you choose to share so we can work on your website, domain, hosting or social media accounts. We ask you to share these through a secure password-sharing link, not in a chat.",
        "Billing details: billing name, address and GSTIN for invoices. Payments are processed by our payment partner (Razorpay). We never see or store your full card, UPI PIN or bank login details.",
        "Website usage data: pages visited, device and browser type, and how you found our website, collected through cookies and analytics tools.",
      ] },
    ],
  },
  {
    id: "how-we-collect-it",
    title: "How we collect it",
    body: [
      { type: "ul", items: [
        "When you fill in a form on our website.",
        "When you message us on WhatsApp, including through our ads on Instagram and Facebook.",
        "When you call, email or message us on social media.",
        "When you complete our onboarding form after becoming a client.",
        "Automatically through cookies when you use our website.",
      ] },
    ],
  },
  {
    id: "why-we-use-your-data",
    title: "Why we use your data",
    body: [
      { type: "ul", items: [
        "To reply to your enquiry and understand what you need.",
        "To book calls and send you proposals and quotations.",
        "To deliver the services you have paid for, and to send project updates.",
        "To create invoices, collect payments and keep accounting and tax records.",
        "To send you service messages about your project on WhatsApp or email.",
        "To send you offers or updates from SidPin, only if you have agreed to receive them. You can stop these at any time.",
        "To improve our website and services.",
        "To meet our legal obligations.",
      ] },
      { type: "p", text: "We do not sell your personal data, and we do not use it for any purpose you would not reasonably expect." },
    ],
  },
  {
    id: "ai-assistants-and-automation",
    title: "AI assistants and automation",
    body: [
      { type: "p", text: "We use automated tools, including an AI assistant, to reply to enquiries on WhatsApp, organise our records and help prepare documents." },
      { type: "ul", items: [
        "Our WhatsApp assistant tells you that it is SidPin's assistant. It does not pretend to be a person.",
        "You can ask to talk to a member of our team at any time.",
        "Prices, proposals and important decisions are always reviewed and approved by a member of our team.",
        "Information shared by the assistant is general. Only a written proposal approved by SidPin is binding.",
      ] },
      { type: "p", text: "To provide this, your messages are processed by our technology providers, including our AI provider, under their data protection terms." },
    ],
  },
  {
    id: "whatsapp-communication",
    title: "WhatsApp communication",
    body: [
      { type: "p", text: "We use the WhatsApp Business Platform provided by Meta." },
      { type: "ul", items: [
        "When you message us on WhatsApp or tick the consent box on our website, you agree that we may reply and contact you on WhatsApp about your enquiry or project.",
        "To stop receiving messages, reply STOP at any time.",
        "Meta's own terms and privacy policy also apply to your use of WhatsApp.",
      ] },
    ],
  },
  {
    id: "who-we-share-your-data-with",
    title: "Who we share your data with",
    body: [
      { type: "p", text: "We share personal data only when needed, and only with:" },
      { type: "ul", items: [
        "Service providers who help us run SidPin, such as hosting for our website and our own CRM (Vercel and Hostinger), payment partner (Razorpay), messaging platform (Meta / WhatsApp), cloud storage (Google), and AI provider (Anthropic). They may use your data only to provide their service to us.",
        "Professional advisers such as our accountants and lawyers, when required.",
        "Government or legal authorities, when the law requires it.",
      ] },
      { type: "p", text: "We never share one client's information or work with another client. We show your work in our portfolio or case studies only with your permission." },
      { type: "p", text: "Some of our service providers may store or process data outside India. When this happens, we do so only as permitted under Indian law." },
    ],
  },
  {
    id: "how-long-we-keep-your-data",
    title: "How long we keep your data",
    body: [
      { type: "ul", items: [
        "Enquiries that do not become projects: up to 24 months after our last conversation, then deleted.",
        "Client records, invoices and contracts: for as long as we work together, and afterwards for as long as tax and accounting laws require.",
        "Project files: for 12 months after the project ends, unless you ask us to keep them longer or delete them sooner.",
      ] },
    ],
  },
  {
    id: "how-we-protect-your-data",
    title: "How we protect your data",
    body: [
      { type: "p", text: "We use access controls, two-step login on our business accounts, secure password sharing, and trusted service providers. Only team members who need your data for their work can access it." },
      { type: "p", text: "No system is completely secure. If a personal data breach affects you, we will inform you and the authorities as required by law." },
    ],
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: [
      { type: "p", text: "Under the Digital Personal Data Protection Act, 2023, you can:" },
      { type: "ul", items: [
        "Ask for a summary of the personal data we hold about you and how we use it.",
        "Ask us to correct, complete or update your data.",
        "Ask us to delete your data when it is no longer needed for the purpose you gave it for, unless the law requires us to keep it.",
        "Withdraw your consent at any time. This does not affect what we did before you withdrew it.",
        "Nominate another person to exercise your rights in case of death or incapacity.",
        "Raise a complaint with us, and if you are not satisfied, with the Data Protection Board of India.",
      ] },
      { type: "p", text: "To use any of these rights, email us at sidpindigital@gmail.com with the subject \"Privacy request\". We will reply within the time required by law." },
    ],
  },
  {
    id: "children",
    title: "Children",
    body: [
      { type: "p", text: "Our services are meant for businesses and adults. We do not knowingly collect personal data from anyone under 18. If you believe a child has shared data with us, please contact us and we will delete it." },
    ],
  },
  {
    id: "cookies",
    title: "Cookies",
    body: [
      { type: "p", text: "Our website uses cookies to make it work properly and to understand how visitors use it. You can block or delete cookies in your browser settings. Some parts of the website may not work correctly without them." },
      { type: "p", text: "We use Google Analytics and Microsoft Clarity to count visits and to see how the website is used: the pages opened, the scrolling, the buttons pressed, and the link or campaign that brought you here." },
    ],
  },
  {
    id: "changes-to-this-policy",
    title: "Changes to this policy",
    body: [
      { type: "p", text: "We may update this policy from time to time. The latest version will always be on this page with its effective date." },
    ],
  },
  {
    id: "contact-and-grievance-officer",
    title: "Contact and grievance officer",
    body: [
      { type: "p", text: "Grievance Officer: Anand Siddhartha, Founder, SidPin Digital" },
      { type: "p", text: "Phone: +91 74538 69244" },
      { type: "p", text: "Email: sidpindigital@gmail.com" },
      { type: "p", text: "Address: 1st Floor, Birla Farm, Miyawalai Dharamshala, Haripur Kalan, Rishikesh, Dehradun, Uttarakhand 249205, India" },
    ],
  },
];
