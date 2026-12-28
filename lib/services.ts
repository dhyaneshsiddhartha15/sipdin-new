export type Offering = {
  title: string;
  description: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  name: string;
  heroTitle: string;
  tagline: string;
  description: string;
  intro: string;
  aboutLabel: string;
  aboutTitle: string;
  aboutText: string;
  offeringsTitle: string;
  offerings: Offering[];
  faqIntro: string;
  faqs: Faq[];
};

export type ServiceCategory = {
  name: string;
  services: Service[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    name: "Design & Development Services",
    services: [
      {
        slug: "web-development",
        name: "Web Development",
        heroTitle: "Website Design & Development in Haridwar",
        tagline: "Websites that bring local calls, WhatsApp messages and bookings",
        description:
          "Website design in Haridwar and Rishikesh: fast, mobile-friendly business websites with WhatsApp, Google Maps and enquiry forms, plus our own photos and video.",
        intro:
          "We are based at Haripur Kalan, between Haridwar and Rishikesh, so we can visit your business, see how your customers find you, and plan the pages around the questions they ask before they call.",
        aboutLabel: "Web Development",
        aboutTitle: "A website your local customers can use in seconds",
        aboutText:
          "Most people searching for a business in Haridwar or Rishikesh are on a phone and want one thing quickly: what you offer, where you are, and how to call or WhatsApp you. We build websites that load fast on mobile data, show that information clearly, and are set up for Google from day one, with proper page titles, a sitemap and a link to your Google Business Profile. Sidpin Digital is also a video and photography studio, so we can shoot your rooms, food, products or team, and your website shows your real business instead of stock photos.",
        offeringsTitle: "What We Build",
        offerings: [
          { title: "Business Websites", description: "Who you are, what you do, where you are and how to reach you." },
          { title: "Landing Pages", description: "One page for one offer, made to go with your ads." },
          { title: "Web Applications", description: "Logins, dashboards and forms for your staff or customers." },
          { title: "CMS Websites", description: "Change text, prices and photos yourself, without calling us." },
          { title: "Website Redesigns", description: "We keep what works in your old site and fix the rest." },
          { title: "Performance Optimization", description: "If your site is slow, we find out why and make it faster." },
        ],
        faqIntro:
          "Questions business owners in Haridwar and Rishikesh usually ask us before starting a website.",
        faqs: [
          { question: "Can you meet us at our business in Haridwar or Rishikesh?", answer: "Yes. Our office is at Haripur Kalan, between Haridwar and Rishikesh, so a visit to see your business and plan the website is easy to arrange." },
          { question: "How long does it take to build a website?", answer: "A standard business website takes 2–4 weeks. Larger websites or custom web applications typically take 6–10 weeks depending on scope and features." },
          { question: "Will my website work on mobile devices?", answer: "Yes. Every website we build is fully responsive and tested across phones, tablets, and desktops to ensure a seamless experience everywhere." },
          { question: "Will my website show up on Google?", answer: "We set up every website so Google can read it properly: page titles and descriptions, a sitemap, fast loading and a link to your Google Business Profile. Nobody can honestly guarantee a ranking; ongoing SEO is a separate service." },
          { question: "Can you shoot photos and video for the website?", answer: "Yes. We started as filmmakers, so we can shoot your property, products or team for the site. This is planned and quoted separately, based on what you need." },
          { question: "Do you provide maintenance after launch?", answer: "Yes. We offer maintenance plans covering updates, backups, security monitoring, and content changes so your website stays fast and secure." },
        ],
      },
      {
        slug: "app-development",
        name: "App Development",
        heroTitle: "Mobile App Development Services",
        tagline: "Native and cross-platform apps that drive real engagement",
        description:
          "We design and develop high-performance mobile applications for iOS and Android. Our apps are built for speed, security, and seamless user experiences that drive real business outcomes.",
        intro:
          "From concept and design to development and store launch, we ensure a smooth process that results in scalable, user-friendly apps tailored to your market and business goals.",
        aboutLabel: "Mobile App Development",
        aboutTitle: "Apps users keep coming back to",
        aboutText:
          "A great app is more than code — it's the experience users have every day. We build native and cross-platform mobile applications focused on performance, intuitive interfaces, and measurable business results — from customer portals to full product platforms.",
        offeringsTitle: "What We Build",
        offerings: [
          { title: "iOS & Android Apps", description: "Native performance on both platforms with shared codebase for efficiency." },
          { title: "Cross-Platform Apps", description: "React Native and Flutter apps that run beautifully on iOS and Android." },
          { title: "Business & Utility Apps", description: "Tools that streamline operations, bookings, and customer management." },
          { title: "E-commerce Mobile Apps", description: "Shopping experiences with secure payments, push notifications, and order tracking." },
          { title: "Social & Content Apps", description: "Apps with real-time features, media sharing, and community engagement." },
          { title: "App Redesigns & Upgrades", description: "Modernize existing apps with improved UX, performance, and new features." },
        ],
        faqIntro:
          "Our mobile app development focuses on performance, user experience, and business results. From technical architecture to store submission and ongoing support, we build apps that users keep and businesses rely on.",
        faqs: [
          { question: "Do you build for both iOS and Android?", answer: "Yes. We build native and cross-platform apps that deliver excellent performance on both platforms from a single efficient codebase." },
          { question: "How long does app development take?", answer: "Most apps take 8–16 weeks from concept to store submission. Complex apps with integrations or custom features may take longer." },
          { question: "Will you handle App Store and Play Store submission?", answer: "Yes. We manage the entire submission process including screenshots, descriptions, compliance, and technical requirements for both stores." },
          { question: "Do you provide maintenance and updates?", answer: "Yes. We offer ongoing support including bug fixes, OS version updates, performance monitoring, and feature enhancements after launch." },
        ],
      },
      {
        slug: "ui-ux-design",
        name: "UI/UX Design",
        heroTitle: "UI/UX Design Services",
        tagline: "Interfaces that feel effortless and convert better",
        description:
          "We design user interfaces and experiences that improve usability, retention, and customer engagement across web and mobile products.",
        intro:
          "Every screen is designed with intent — reducing friction, guiding users to action, and making your product a pleasure to use.",
        aboutLabel: "Experience Design",
        aboutTitle: "Design that works as good as it looks",
        aboutText:
          "Good design is invisible — users just get where they want to go. We combine research, wireframing, and visual design to craft interfaces that lower drop-offs and raise conversions.",
        offeringsTitle: "What We Design",
        offerings: [
          { title: "UX Research & Audits", description: "Usability audits and user research that uncover friction points and opportunities." },
          { title: "Wireframes & Prototypes", description: "Clickable prototypes that validate flows before a single line of code is written." },
          { title: "Web & App UI Design", description: "Pixel-perfect, consistent interface design systems for web and mobile products." },
          { title: "Design Systems", description: "Reusable component libraries that keep your product consistent as it scales." },
          { title: "Conversion Optimization", description: "Data-driven design improvements to landing pages and funnels that lift conversions." },
          { title: "Interaction Design", description: "Micro-interactions and motion that make products feel responsive and alive." },
        ],
        faqIntro:
          "Our design process is grounded in how real users think and behave. From research to polished UI, we design experiences that keep users engaged and drive measurable results.",
        faqs: [
          { question: "What tools do you design in?", answer: "We primarily work in Figma, delivering organized files, components, and developer-ready specs your team can build from directly." },
          { question: "Do you redesign existing products?", answer: "Yes. We audit your current product, identify usability issues, and redesign it while preserving what already works for your users." },
          { question: "How do you measure design success?", answer: "We define metrics up front — conversion rate, task completion, retention — and validate designs against them through testing and analytics." },
          { question: "Can you work with our developers?", answer: "Absolutely. We hand off clean specs, assets, and design tokens, and stay available during development to ensure faithful implementation." },
        ],
      },
      {
        slug: "ecommerce-development",
        name: "E-commerce Development",
        heroTitle: "E-commerce Development Services",
        tagline: "High-converting stores engineered for revenue growth",
        description:
          "We build online stores engineered for repeat purchases and revenue growth — fast product pages, frictionless checkout, and everything in between.",
        intro:
          "From catalog architecture to payment integration and post-purchase automation, we build stores that sell around the clock.",
        aboutLabel: "E-commerce Architecture",
        aboutTitle: "Stores built to sell, not just to exist",
        aboutText:
          "An online store is a revenue machine — every second of load time and every extra checkout step costs sales. We engineer commerce experiences that maximize conversion and customer lifetime value.",
        offeringsTitle: "What We Deliver",
        offerings: [
          { title: "Custom Online Stores", description: "Your own store, with product pages that answer real questions." },
          { title: "Payment & Shipping Integration", description: "UPI, cards, cash on delivery, courier partners and tax settings." },
          { title: "Categories and search", description: "Categories and filters, so people find the right product quickly." },
          { title: "Store Migrations", description: "Move your products, customers and orders to a new store carefully." },
          { title: "Better product and checkout pages", description: "Small tested changes to the pages where people leave." },
          { title: "Marketing Integrations", description: "Reminders for people who left without buying, and clear sales reports." },
        ],
        faqIntro:
          "Our e-commerce solutions focus on the metrics that matter — conversion rate, average order value, and repeat purchases. We build stores that grow revenue, not just process orders.",
        faqs: [
          { question: "Which e-commerce platforms do you work with?", answer: "We build on modern stacks and popular platforms alike, recommending the best fit based on your catalog size, budget, and growth plans." },
          { question: "Can you migrate my existing store?", answer: "Yes. We move products, customers and orders, and point the old page addresses to the new ones. We plan the switch for a quiet hour." },
          { question: "Do you integrate payment gateways for India?", answer: "Yes. We integrate Razorpay, PayU, Stripe, UPI, and international gateways with proper security and compliance." },
          { question: "How do you improve store conversions?", answer: "We make pages faster, shorten the checkout, show clear photos and policies, and remind people who left without buying. Then we measure what changed. We cannot promise a number in advance." },
        ],
      },
    ],
  },
  {
    name: "Social Media Services",
    services: [
      {
        slug: "social-media-management",
        name: "Social Media Management",
        heroTitle: "Social Media Management Services",
        tagline: "We grow brands across all platforms",
        description:
          "Strategic content, community engagement, and data-driven growth. We manage your social presence so you can focus on running your business.",
        intro:
          "From content calendars to community management and monthly reporting, we run your social channels like a growth engine.",
        aboutLabel: "Social Media Management",
        aboutTitle: "Consistent presence, compounding growth",
        aboutText:
          "Social media rewards consistency. We plan, create, publish, and engage on your behalf — building real audiences with organic strategies backed by analytics, not vanity metrics.",
        offeringsTitle: "What We Manage",
        offerings: [
          { title: "Content Strategy & Calendars", description: "What goes out on which day, and why, for the whole month." },
          { title: "Content Creation", description: "Reels, posts and stories, with captions in Hindi or English." },
          { title: "Community Management", description: "We answer simple questions and send the real enquiries to you." },
          { title: "Profile Optimization", description: "Bio, highlights, links and contact buttons, set up properly." },
          { title: "Local collaborations", description: "Collaborations with local pages and people your guests already follow." },
          { title: "Analytics & Reporting", description: "One short report a month: what worked, what did not, and what we do next." },
        ],
        faqIntro:
          "Every brand has its own voice, audience, and goals on social media. We create tailored strategies that build brand awareness, increase engagement, and turn followers into loyal customers across all major platforms.",
        faqs: [
          { question: "Which platforms do you manage?", answer: "Instagram, Facebook, LinkedIn, YouTube, and X (Twitter). We recommend the mix that fits your audience rather than spreading thin everywhere." },
          { question: "How many posts per month do you create?", answer: "Plans typically range from 12 to 30 posts per month including reels, carousels, and stories — tailored to your goals and budget." },
          { question: "How soon will I see growth?", answer: "It is different for every page, and we will not promise a number. Give it about three months of steady posting before you judge it. We show you the numbers every month." },
          { question: "Do I need to approve content before posting?", answer: "Yes. You review the monthly calendar in advance, request changes, and approve everything before it goes live." },
        ],
      },
      {
        slug: "social-media-marketing",
        name: "Social Media Marketing",
        heroTitle: "Social Media Marketing Services",
        tagline: "Paid social campaigns that turn attention into revenue",
        description:
          "We plan and run paid social campaigns across every major platform — engineered for qualified leads, sales, and measurable return on ad spend.",
        intro:
          "Audience research, creative production, campaign management, and optimization — a complete paid social system under one roof.",
        aboutLabel: "Social Media Marketing",
        aboutTitle: "Every platform, one growth strategy",
        aboutText:
          "Each platform has its own audience and ad playbook. We match your offer to the right channels and creatives, then optimize relentlessly toward cost per lead and return on ad spend.",
        offeringsTitle: "Platforms We Run Ads On",
        offerings: [
          { title: "Instagram & Facebook Ads", description: "Messages, calls, form enquiries or online sales, whichever you need." },
          { title: "LinkedIn Ads", description: "For companies that sell to other companies." },
          { title: "YouTube Ads", description: "Your film shown before other videos, in the cities you choose." },
          { title: "Google Ads", description: "For people who are searching for what you sell right now." },
          { title: "Reminder ads", description: "A gentle reminder for people who looked but did not book." },
          { title: "Creative & Ad Copy", description: "We film, design and write the ads, then keep the ones that work." },
        ],
        faqIntro:
          "Our paid social campaigns are built on audience research, strong creative, and continuous optimization — designed to deliver qualified leads and measurable return on every rupee spent.",
        faqs: [
          { question: "What budget do I need to start?", answer: "About ₹500 a day is a sensible start for a local business. You pay it straight to Meta or Google. If it works, you can raise it." },
          { question: "How do you measure campaign success?", answer: "By what each enquiry or sale cost you. You see the spend and the enquiries every week." },
          { question: "Do you create the ad creatives too?", answer: "Yes. Ad design, video edits, and copywriting are all included — creative quality is the biggest lever in paid social performance." },
          { question: "How long before campaigns become profitable?", answer: "Nobody can promise that. The first two weeks are for learning. After about a month you will have enough numbers to decide whether to continue." },
        ],
      },
    ],
  },
  {
    name: "SEO & PPC Services",
    services: [
      {
        slug: "seo",
        name: "SEO Services",
        heroTitle: "Search Engine Optimization Services",
        tagline: "Rank higher, get found, grow organic traffic",
        description:
          "Technical SEO, authority building, and keyword growth strategy — including AI-ready search visibility for the way people search today.",
        intro:
          "We build sustainable organic growth systems: technical foundations, content that ranks, and authority that compounds over time.",
        aboutLabel: "Search Optimization",
        aboutTitle: "Organic traffic that compounds",
        aboutText:
          "Paid traffic stops when you stop paying. SEO compounds — every ranking you earn keeps working for you. We combine technical excellence with content strategy to win searches that matter to your revenue.",
        offeringsTitle: "What We Optimize",
        offerings: [
          { title: "Technical SEO", description: "Speed, broken pages and anything that stops Google from reading your site." },
          { title: "Keyword Strategy", description: "The words your customers really type, and how many people type them." },
          { title: "On-Page SEO", description: "Clear titles, headings and links on every page." },
          { title: "Content SEO", description: "Pages that answer the questions people search for." },
          { title: "Local SEO", description: "Your Google listing: category, photos, services, reviews and posts." },
          { title: "Mentions on other websites", description: "Mentions on real local websites and directories." },
        ],
        faqIntro:
          "Our SEO campaigns are built for sustainable, long-term growth — technical foundations, content that answers real search intent, and authority that keeps compounding.",
        faqs: [
          { question: "How long does SEO take to show results?", answer: "Usually months, not weeks. A small town search can move in a few weeks. A crowded search in a big city can take a year, or may not be worth it." },
          { question: "Do you guarantee #1 rankings?", answer: "No, and be careful of anyone who does. We promise the work, a clear monthly report and the truth about where you stand." },
          { question: "What is AI-ready search visibility?", answer: "People now ask Google and ChatGPT full questions. We write clear facts about your business on your site, so these tools can read and quote them." },
          { question: "Do you provide SEO reports?", answer: "Yes. Monthly reports covering rankings, organic traffic, conversions, and completed work — plus a clear plan for the next month." },
        ],
      },
      {
        slug: "ppc",
        name: "Performance PPC",
        heroTitle: "Performance PPC Services",
        tagline: "ROI-focused campaigns that capture buyers at the right moment",
        description:
          "ROI-focused campaigns across Google Ads and remarketing systems — built to capture high-intent buyers and convert them.",
        intro:
          "Every rupee of ad spend is tracked to a result. We build, optimize, and scale campaigns with relentless focus on cost per acquisition.",
        aboutLabel: "Performance PPC",
        aboutTitle: "Paid search that pays for itself",
        aboutText:
          "PPC puts you in front of buyers at the exact moment of intent. We combine precise targeting, compelling ad copy, and conversion-optimized landing pages so clicks become customers, not costs.",
        offeringsTitle: "Campaigns We Run",
        offerings: [
          { title: "Google Search Ads", description: "Your ad when someone searches for your service in your area." },
          { title: "Display & Discovery Ads", description: "Picture ads on websites and apps, for being remembered." },
          { title: "Shopping Ads", description: "Your products with photo and price at the top of Google." },
          { title: "Reminder ads", description: "Ads for people who visited your site and left." },
          { title: "Landing Page Optimization", description: "The page people reach after the click, made for that one ad." },
          { title: "Call and form tracking", description: "So you know which ad brought which call." },
        ],
        faqIntro:
          "Our PPC management is built around one metric: return on investment. We optimize continuously — keywords, bids, ads, and landing pages — to drive down cost per acquisition.",
        faqs: [
          { question: "How is PPC different from SEO?", answer: "With ads you pay for each click and appear the same day. SEO takes months, but you do not pay for clicks. Many businesses begin with ads and build SEO slowly." },
          { question: "What's the minimum ad budget?", answer: "About ₹500 a day is a sensible start for a local business. You pay it straight to Google." },
          { question: "How quickly will I see leads?", answer: "Ads can bring the first enquiries within days, because people are already searching. The cost depends on your area and your competition, and we show it to you every week." },
          { question: "Do you manage the entire funnel?", answer: "Yes — keyword research, ads, landing pages, tracking, and reporting. You get a complete acquisition system, not just ad management." },
        ],
      },
    ],
  },
  {
    name: "Creative Services",
    services: [
      {
        slug: "video-production",
        name: "Video Production",
        heroTitle: "Video Production Services",
        tagline: "Cinematic brand films that people remember",
        description:
          "Professional video shooting that captures your brand story — from concept and scripting to final cut, in 4K cinematic quality.",
        intro:
          "Great brands are built through stories people remember. We plan, shoot, and deliver films that cut through the noise.",
        aboutLabel: "Video Production",
        aboutTitle: "Filmmaking first, marketing second",
        aboutText:
          "We don't start with marketing — we start with storytelling. Professional lighting, cinematic camera work, and narrative structure that makes your brand impossible to ignore.",
        offeringsTitle: "What We Shoot",
        offerings: [
          { title: "Brand Films", description: "One film that explains who you are, for your website and first meetings." },
          { title: "Product Videos", description: "The product in use, close up, with the details buyers ask about." },
          { title: "Corporate Videos", description: "Your people, your factory or office, and how the work is done." },
          { title: "Event Coverage", description: "Launches, camps, festivals and conferences, with a short highlight film." },
          { title: "Testimonial Videos", description: "Your real customers, in their own words." },
          { title: "Ad Film Production", description: "Short films made for Instagram, YouTube and Google ads." },
        ],
        faqIntro:
          "From concept to final delivery, our production process is built to make filming easy for you and the results unforgettable for your audience.",
        faqs: [
          { question: "Do you handle scripting and concepts?", answer: "Yes. Every production starts with concept development, scripting, and storyboarding so the shoot day is smooth and the story is strong." },
          { question: "What equipment do you shoot on?", answer: "We shoot in 4K with professional cameras, lights and sound. We bring only what your place needs, so your day is not disturbed." },
          { question: "How long does a video project take?", answer: "A typical brand film takes 2–4 weeks from concept to final delivery. Simple product or testimonial videos can be faster." },
          { question: "Do you travel for shoots?", answer: "Yes. We shoot on location wherever your story is — offices, factories, events, or outdoor locations." },
        ],
      },
      {
        slug: "video-editing",
        name: "Video Editing",
        heroTitle: "Video Editing Services",
        tagline: "Edits that keep audiences watching to the end",
        description:
          "Professional editing that turns raw footage into engaging content — cinematic edits, reels, and long-form videos built for retention.",
        intro:
          "Pacing, sound design, motion graphics, and color — every cut is made to hold attention and drive action.",
        aboutLabel: "Video Editing",
        aboutTitle: "Where raw footage becomes content that performs",
        aboutText:
          "The edit is where videos win or lose. We craft hooks in the first three seconds, pace for retention, and polish with color grading, captions, and sound design that make content feel premium.",
        offeringsTitle: "What We Edit",
        offerings: [
          { title: "Reels & Shorts", description: "Vertical videos with a strong first second and clean captions." },
          { title: "YouTube Videos", description: "Long videos with a clear story, music and chapters." },
          { title: "Ad Creatives", description: "Several openings of the same ad, so you can test them." },
          { title: "Motion Graphics", description: "Moving titles, maps and simple explanations." },
          { title: "Color Grading", description: "All clips matched, natural skin, one look from start to end." },
          { title: "Podcast & Interview Edits", description: "The full conversation, and short clips for Instagram." },
        ],
        faqIntro:
          "We edit for the platform and the goal — a YouTube video, an Instagram reel, and a paid ad each demand a different rhythm. Our editors know the difference.",
        faqs: [
          { question: "What's your typical turnaround time?", answer: "Reels and shorts: 24–48 hours. Long-form videos: 3–5 days. Rush delivery is available for time-sensitive campaigns." },
          { question: "How do revisions work?", answer: "Every project includes revision rounds. You give timestamped feedback and we refine until it's right." },
          { question: "Can you edit from our existing footage?", answer: "Yes. Send us raw footage from any camera or phone and we'll turn it into polished, platform-ready content." },
          { question: "Do you provide captions and subtitles?", answer: "Yes. Styled captions, subtitles, and on-screen text are included — essential for social media where most videos play muted." },
        ],
      },
      {
        slug: "graphic-designing",
        name: "Graphic Designing",
        heroTitle: "Graphic Design Services",
        tagline: "Visual identities that make brands memorable",
        description:
          "From logos to brand identity, social media graphics to print materials — we create visuals that make your brand instantly recognizable.",
        intro:
          "Consistent, striking design across every touchpoint — so your brand looks as good as it performs.",
        aboutLabel: "Graphic Design",
        aboutTitle: "Design that builds recognition",
        aboutText:
          "People remember what they see. We craft visual systems — logos, colors, typography, and templates — that make every post, page, and pitch unmistakably yours.",
        offeringsTitle: "What We Design",
        offerings: [
          { title: "Logo & Brand Identity", description: "Distinctive logos and complete identity systems with usage guidelines." },
          { title: "Social Media Graphics", description: "Post, story, and carousel templates that keep your feed on-brand." },
          { title: "Marketing Collateral", description: "Brochures, flyers, banners, and presentations that sell professionally." },
          { title: "Packaging Design", description: "Product packaging that stands out on shelves and in unboxing videos." },
          { title: "Ad Creatives", description: "Static and animated ad designs built for click-through and conversions." },
          { title: "Print Design", description: "Business cards, signage, and print materials with press-ready files." },
        ],
        faqIntro:
          "Great design is strategy made visible. Every color, font, and layout choice we make is in service of how you want your brand to be perceived.",
        faqs: [
          { question: "What do I receive with a logo project?", answer: "Full logo suite — primary, secondary, and icon versions in all formats (AI, SVG, PNG, PDF) plus a brand guideline document." },
          { question: "How many concepts do you present?", answer: "We present 2–3 distinct concepts, then refine your chosen direction through revision rounds until it's perfect." },
          { question: "Can you match our existing brand style?", answer: "Yes. We work within your existing guidelines or help evolve them — whichever your brand needs." },
          { question: "Do you design for both digital and print?", answer: "Yes. From Instagram posts to billboards, we deliver correctly formatted, production-ready files for any medium." },
        ],
      },
    ],
  },
  {
    name: "Other Services",
    services: [
      {
        slug: "crm-solutions",
        name: "CRM Solutions",
        heroTitle: "CRM Software Solutions",
        tagline: "Your business doesn't need more leads. It needs a better system.",
        description:
          "Sidpin Digital CRM helps businesses organize operations, automate workflows, and create a seamless customer experience — from first inquiry to repeat purchase.",
        intro:
          "One system for inquiries, customers, follow-ups, payments, and communication — tailored to how your business actually works.",
        aboutLabel: "CRM Solutions",
        aboutTitle: "One CRM. Built for every business.",
        aboutText:
          "Most businesses lose opportunities because there's no structured process to manage them. Our CRM brings leads, bookings, payments, and follow-ups into one organized dashboard your team will actually use.",
        offeringsTitle: "Industries We Serve",
        offerings: [
          { title: "Yoga & TTC Centers", description: "Batch enrolments, automated reminders, and student progress tracking." },
          { title: "Hotels & Resorts", description: "Seamless guest management from booking inquiry to checkout." },
          { title: "Restaurants & Cafés", description: "Reservation systems with loyalty programs and customer history." },
          { title: "Travel Agencies", description: "Itinerary builders, visa tracking, and complete documentation workflows." },
          { title: "Schools & Colleges", description: "Student lifecycle management from admission inquiry to alumni." },
          { title: "Custom CRM Builds", description: "Tailored CRM systems designed around your unique business process." },
        ],
        faqIntro:
          "Our CRM is built for real businesses — hotels, schools, studios, and agencies that need structure, not complexity. Simple enough for your team, powerful enough for your growth.",
        faqs: [
          { question: "Is the CRM customizable to my business?", answer: "Yes. Modules, fields, and workflows are configured around your process — you don't change how you work to fit the software." },
          { question: "Does it include WhatsApp and email automation?", answer: "Yes. Automated follow-ups, booking confirmations, and reminders go out via WhatsApp, email, and SMS." },
          { question: "How long does implementation take?", answer: "Standard implementations go live in 1–2 weeks including data import, configuration, and team training." },
          { question: "Is my business data secure?", answer: "Yes. Role-based access, encrypted storage, and daily backups keep your customer data safe and private." },
        ],
      },
      {
        slug: "marketing-automation",
        name: "Marketing Automation",
        heroTitle: "Marketing Automation Services",
        tagline: "Growth systems that work while you sleep",
        description:
          "Lead nurturing, CRM flows, email automation, and scalable growth systems that convert leads consistently — without manual effort.",
        intro:
          "We design automated journeys that follow up with every lead, every time — so nothing falls through the cracks.",
        aboutLabel: "Marketing Automation",
        aboutTitle: "Every lead followed up. Automatically.",
        aboutText:
          "Speed and consistency win deals. We build automation that responds to inquiries instantly, nurtures leads with the right message at the right time, and hands your sales team warm, ready buyers.",
        offeringsTitle: "What We Automate",
        offerings: [
          { title: "Messages after a quote", description: "A polite reminder two days later, and one more after a week. It stops when the person replies." },
          { title: "Booking reminders", description: "The time, the place and a way to change it, sent the day before." },
          { title: "Forgotten carts", description: "A reminder to people who added a product to your store and left." },
          { title: "Review requests", description: "A thank-you and your Google review link after the visit or the delivery." },
          { title: "A list that fills itself", description: "Enquiries from your website and ads go into one place, with the name, number and source." },
          { title: "A weekly report", description: "New enquiries, answered, waiting and sold, sent to your phone." },
        ],
        faqIntro:
          "Automation isn't about replacing the human touch — it's about making sure every lead gets attention instantly, and your team spends time on conversations that close.",
        faqs: [
          { question: "Will it feel like spam to my customers?", answer: "Not if it is done with care. People get a message because of something they did, it uses your words, and they can stop it at any time." },
          { question: "Which tools do you use?", answer: "Sidpin CRM for most businesses. If you already use another CRM or an email tool, we look at it first and tell you if it can be connected." },
          { question: "Do the messages cost extra?", answer: "WhatsApp and email companies charge for some messages. We show you those charges before you begin." },
          { question: "How will I know it is working?", answer: "We note how fast you reply and how many enquiries go cold today, and look at the same two numbers after a month." },
        ],
      },
    ],
  },
  {
    name: "Software Engineering",
    services: [
      {
        slug: "software-development",
        name: "Software Development",
        heroTitle: "Custom Software Development Services",
        tagline: "Custom enterprise tools engineered around how you actually work",
        description:
          "We design and build custom software — internal tools, dashboards, and enterprise platforms — that automate operations and scale with your business.",
        intro:
          "From discovery and architecture to development and deployment, we build reliable software tailored to your exact workflows and data.",
        aboutLabel: "Software Development",
        aboutTitle: "Software built around your business, not the other way around",
        aboutText:
          "Off-the-shelf tools force you to change how you work. We build custom software that fits your exact processes — clean architecture, secure data, and interfaces your team will actually use.",
        offeringsTitle: "What We Build",
        offerings: [
          { title: "Enterprise Web Apps", description: "Scalable internal platforms and portals built around your operations and roles." },
          { title: "Internal Dashboards", description: "Admin panels and dashboards that put your data and controls in one place." },
          { title: "Workflow Automation", description: "Tools that remove repetitive manual work and connect your business processes." },
          { title: "API & System Integrations", description: "Connect the tools you already use into one reliable, automated system." },
          { title: "SaaS Platforms", description: "Multi-tenant products with billing, roles, and dashboards ready to ship." },
          { title: "Legacy Modernization", description: "Rebuild slow or outdated systems into fast, secure, maintainable software." },
        ],
        faqIntro:
          "Our custom software is built to solve real operational problems — reliable, secure, and shaped around the way your business actually runs.",
        faqs: [
          { question: "How do you scope a custom software project?", answer: "We start with a discovery phase — mapping your workflows, data, and goals — then deliver a clear scope, architecture, and phased plan before development begins." },
          { question: "Do you build on modern, maintainable stacks?", answer: "Yes. We use proven, well-supported technologies and clean architecture so your software stays fast, secure, and easy to extend over time." },
          { question: "Can you integrate with our existing tools?", answer: "Absolutely. We integrate CRMs, payment systems, ERPs, and third-party APIs so your software fits into your current stack." },
          { question: "Do you provide support after launch?", answer: "Yes. We offer maintenance, monitoring, and feature development so your software keeps evolving with your business." },
        ],
      },
    ],
  },
  {
    name: "AI Services",
    services: [
      {
        slug: "ai-chatbot",
        name: "AI Chatbot",
        heroTitle: "AI Chatbot Development Services",
        tagline: "Intelligent customer support that never sleeps",
        description:
          "We build AI chatbots for web, app, and WhatsApp that answer questions, qualify leads, and support customers 24/7 — grounded on your business knowledge.",
        intro:
          "From knowledge grounding to human handoff, we build chatbots that resolve real queries and hand off cleanly when a human is needed.",
        aboutLabel: "AI Chatbot",
        aboutTitle: "Support and sales that run around the clock",
        aboutText:
          "Customers expect instant answers. We build AI chatbots grounded on your knowledge base that resolve questions, capture leads, and escalate to your team when it matters — across web, app, and WhatsApp.",
        offeringsTitle: "What We Build",
        offerings: [
          { title: "Answers on WhatsApp", description: "Timings, prices, address and photos, sent the moment somebody asks." },
          { title: "Answers on your website", description: "A small chat box that helps visitors find the right page or the right price." },
          { title: "Your facts only", description: "You write or approve the list. When the answer is not on it, the assistant says so." },
          { title: "Takes the details", description: "Name, dates, number of people and phone number, ready for you to confirm." },
          { title: "Hindi, English and more", description: "It replies in the language the customer wrote in, and we test the languages you need." },
          { title: "Hands over to a person", description: "Complaints, special prices and anything unusual come straight to you with the whole chat." },
        ],
        faqIntro:
          "Our AI chatbots are grounded on your knowledge and designed to resolve real queries — with clean human handoff whenever a person is needed.",
        faqs: [
          { question: "Will customers know it is not a person?", answer: "Yes. The first message says so, and there is always a way to reach you." },
          { question: "What if it gives a wrong answer?", answer: "It can happen, so we test it with real questions before it goes live and you can read every conversation. When you correct a fact, the next answer uses it." },
          { question: "Can it take bookings?", answer: "It can collect the dates and details. A person confirms, unless you have a booking system that shows live availability." },
          { question: "Do I need one?", answer: "If you get a few enquiries a day, probably not yet. It helps when the same questions arrive many times, or when most of them come at night." },
        ],
      },
    ],
  },
];

export function getAllServices(): Service[] {
  return serviceCategories.flatMap((category) => category.services);
}

export function getServiceBySlug(slug: string): Service | undefined {
  return getAllServices().find((service) => service.slug === slug);
}

export function getCategoryForService(slug: string): ServiceCategory | undefined {
  return serviceCategories.find((category) =>
    category.services.some((service) => service.slug === slug)
  );
}
