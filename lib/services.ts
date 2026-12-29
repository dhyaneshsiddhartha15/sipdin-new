/**
 * Every word on the service pages. Write for a busy owner of a hotel, shop or yoga school:
 * short sentences, what they get, no promises about results (see /terms).
 *
 * Prices for websites, online stores, apps and custom CRMs live in lib/servicePrices.ts.
 */

import type { WorkKey } from "./clientWork";
import type { PricedService } from "./servicePrices";

export type ServicePrice =
  /** The price tool, for services with three fixed plans. */
  | { kind: "plans"; service: PricedService; start?: string }
  /** Fixed starting prices, listed. A row can link to its own page. */
  | { kind: "list"; note: string; /** Price shown at the top, when the first row alone would mislead. */ start?: string; rows: { name: string; price: string; text: string; href?: string; /** Page where it can be bought online. */ buy?: string }[] }
  /** No public price: say how the price is made. */
  | { kind: "ask"; text: string };

export type Service = {
  slug: string;
  /** Short name for menus, lists and messages. */
  name: string;
  /** Title in Google results. */
  search: string;
  /** Text under the title in Google results. */
  description: string;
  title: string;
  line: string;
  /** Ends the WhatsApp message "I would like to know more about …". */
  ask: string;
  image?: { src: string; alt: string };
  gets: { title: string; text: string }[];
  /** Real work for this service. Leave out when we have none to show. */
  work?: WorkKey[];
  films?: boolean;
  price: ServicePrice;
  faqs: { q: string; a: string }[];
};

export type ServiceCategory = { name: string; text: string; services: Service[]; /** Pages stay open, but the Services page does not list them. */ hidden?: boolean };

const MONTHLY = "The price depends on how much you want us to do each month. Tell us on WhatsApp and you get it in writing. No work starts before you agree.";
const ADVICE = "The first call is free. If you need more, we agree the questions, the time and the price in writing before we start.";

export const serviceCategories: ServiceCategory[] = [
  {
    name: "Websites and apps",
    text: "So people can find you, trust you and buy.",
    services: [
      {
        slug: "web-development",
        name: "Websites",
        search: "Website Development in Haridwar",
        description: "Business websites for Haridwar, Rishikesh and Dehradun from ₹15,000. Quick on phones, ready for Google, with enquiries on your WhatsApp.",
        title: "Websites that bring you enquiries",
        line: "We design and build your website, set it up for Google and send every enquiry to your WhatsApp.",
        ask: "a website",
        image: { src: "/clients/panchbhoot-yatra.webp", alt: "The Panchbhoot Yatra travel website we built" },
        gets: [
          { title: "Pages that answer customers", text: "What you do, what it costs, where you are and how to book." },
          { title: "Made for phones first", text: "Most people will open it on a phone, so that is where we start." },
          { title: "Ready for Google", text: "Clear titles, quick pages and a Google Maps link, so people nearby can find you." },
          { title: "Enquiries on WhatsApp", text: "A visitor taps once and the message reaches your phone." },
          { title: "It belongs to you", text: "The domain, the design and the text are yours after the final payment." },
        ],
        work: ["panchbhootYatra", "dohabus", "rescue", "agFitness"],
        price: { kind: "plans", service: "website" },
        faqs: [
          { q: "How long does it take?", a: "Most business websites take 2 to 4 weeks. A website with bookings or payments takes longer. You get the date in writing before we start." },
          { q: "What do you need from me?", a: "Your logo, photos, prices and contact details. If you don't have good photos or text, we can make them for you." },
          { q: "Do you make websites for NGOs?", a: "Yes. For NGOs and animal shelters we also connect the website to an app, so one person can keep it up to date from a phone. See the Rescue by Anuj project above." },
          { q: "Can I change it myself later?", a: "Yes, from the Business plan. We show you how to change text, photos and prices." },
          { q: "What happens after it goes live?", a: "Support is included for the time written in your plan. After that you can take a monthly care plan or pay only when you need something." },
        ],
      },
      {
        slug: "ecommerce-development",
        name: "Online stores",
        search: "Online Store Development (Shopify) in Haridwar",
        description: "Online stores from ₹35,000, with UPI and card payments, shipping and stock. We built the stores of Rudradharma and Camera Market Dehradun.",
        title: "Online stores that are easy to buy from",
        line: "We build your store, add your products, connect UPI and cards, and show you how to run it.",
        ask: "an online store",
        image: { src: "/work/home/rudradharma.webp", alt: "The Rudradharma online store we built" },
        gets: [
          { title: "Product pages that explain", text: "Clear photos, price, size and delivery, so people don't have to ask first." },
          { title: "UPI, cards and net banking", text: "The money goes straight to your own payment account." },
          { title: "Stock, shipping and tax", text: "Set up before you open, so your first order goes smoothly." },
          { title: "Coupons and reviews", text: "Give people a reason to buy now and to come back." },
          { title: "Training for you", text: "We show you how to add a product, pack an order and see your sales." },
        ],
        work: ["rudradharma", "cameraMarket"],
        price: { kind: "plans", service: "ecommerce" },
        faqs: [
          { q: "Do I have to use Shopify?", a: "No. Shopify is the easiest to run yourself, so we suggest it for most shops. If another system fits you better, we will tell you why." },
          { q: "Are there other costs?", a: "Shopify charges a monthly fee and payment companies take a small part of each sale. You pay these to them directly, and we explain them before you start." },
          { q: "Can you move my old store?", a: "Yes. We move your products, customers and orders, and send your old links to the new pages." },
          { q: "Will you help me get sales?", a: "Yes, with ads, Google and social media. These are separate services, so you only pay for what you need." },
        ],
      },
      {
        slug: "app-development",
        name: "Mobile apps",
        search: "Mobile App Development Services",
        description: "Android and iPhone apps from ₹1,50,000, with login, a dashboard and help with the Play Store. You own the code.",
        title: "Mobile apps your customers will use",
        line: "We design and build your app, the system behind it and a dashboard where you run everything.",
        ask: "a mobile app",
        image: { src: "/work/home/wafeeq.webp", alt: "Wafeeq, the sign language learning platform we built" },
        gets: [
          { title: "Android, or Android and iPhone", text: "Start with one, or build for both together." },
          { title: "A dashboard for you", text: "See users, orders and payments, and change things without a developer." },
          { title: "Login, payments and messages", text: "Only the parts your business needs." },
          { title: "Help with the stores", text: "We help you put it on the Play Store and the App Store." },
          { title: "The code is yours", text: "If you leave us one day, you take everything with you." },
        ],
        work: ["wafeeq", "solbit"],
        price: { kind: "plans", service: "app" },
        faqs: [
          { q: "Do I really need an app?", a: "Maybe not. If people use you once or twice a year, a good website is cheaper and enough. An app makes sense when they come back every week. We will tell you honestly." },
          { q: "How long does it take?", a: "The smallest plan takes 6 to 8 weeks. A larger app takes 3 to 4 months. You see it as we build it." },
          { q: "What does it cost to run?", a: "Google and Apple charge for a store account, and the server has a monthly cost. We tell you these before you start." },
          { q: "What if something breaks later?", a: "Help after launch is included for the time written in your plan. After that you can take a care plan." },
        ],
      },
      {
        slug: "ui-ux-design",
        name: "App and website design",
        search: "UI/UX Design Services",
        description: "Website and app screens that people understand at once. You see and click every screen before anyone writes code.",
        title: "Screens people understand at once",
        line: "We plan and design every screen of your website or app before anyone writes code, while changes are still quick and cheap.",
        ask: "website or app design",
        image: { src: "/work/home/dohabus.webp", alt: "The Dohabus website we designed" },
        gets: [
          { title: "A look at what you have", text: "We use your website or app like a customer and show you where people get stuck." },
          { title: "A plan of every step", text: "Fewer screens and fewer taps from opening it to buying or booking." },
          { title: "A design you can click", text: "Try it on your own phone before it is built." },
          { title: "Colours, letters and buttons", text: "One clear style, so everything looks like your brand." },
          { title: "Files for your developer", text: "Your own team can build it, or we can." },
        ],
        work: ["wafeeq", "dohabus", "solbit"],
        price: { kind: "ask", text: "The price depends on how many screens you need. Send us the idea or your current app and you get a price in writing." },
        faqs: [
          { q: "Can you improve what I already have?", a: "Yes. We keep what your customers already know and change the parts that make them leave." },
          { q: "Do you only design, or also build?", a: "Both. You can take the design to your own developer or let us build it." },
          { q: "What do you design in?", a: "Mostly in Figma. You get the files, and they are yours." },
        ],
      },
    ],
  },
  {
    name: "Social media and ads",
    text: "So people see you again and again.",
    services: [
      {
        slug: "social-media-management",
        name: "Social media",
        search: "Social Media Management in Haridwar",
        description: "We plan, shoot, design and post for you on Instagram, Facebook and YouTube every month. You approve everything first.",
        title: "Your social media, done for you every month",
        line: "We plan, shoot, design and post on Instagram, Facebook and YouTube. You approve everything before it goes out.",
        ask: "social media management",
        image: { src: "/clients/a-himalayan-yogi.webp", alt: "A film made for A Himalayan Yogi" },
        gets: [
          { title: "A plan for the month", text: "What we post, on which day and why. You see it first." },
          { title: "Reels, photos and designs", text: "Shot at your place by our own team, not taken from the internet." },
          { title: "Captions people read", text: "In English, Hindi or both, written for your customers." },
          { title: "Comments and messages", text: "We answer the simple ones and pass real enquiries to you." },
          { title: "A report you understand", text: "What worked, what didn't and what we change next month." },
        ],
        films: true,
        work: ["pottery", "cameraMarket", "agFitness"],
        price: { kind: "ask", text: MONTHLY },
        faqs: [
          { q: "How many posts do I get?", a: "Usually 12 to 30 a month, with reels, posts and stories. A few good ones are better than one every day that nobody watches." },
          { q: "How soon will I see growth?", a: "Give it 2 to 3 months of regular posting. We can't promise a number of followers, but you see the report every month." },
          { q: "Do I have to be on camera?", a: "No, but people trust a face. We make it easy, and we can film your place, your team and your customers too." },
          { q: "Can I stop?", a: "Yes, with 30 days' written notice. Your accounts and your content stay with you." },
        ],
      },
      {
        slug: "social-media-marketing",
        name: "Facebook and Instagram ads",
        search: "Facebook and Instagram Ads in Haridwar",
        description: "Facebook and Instagram ads from ₹18,000 a month plus ad spend. We make the ads, run them and show you which ad brought which enquiry.",
        title: "Facebook and Instagram ads that bring enquiries",
        line: "We make the ads, show them to the right people near you and send the enquiries to your WhatsApp.",
        ask: "Facebook and Instagram ads",
        image: { src: "/work/home/camera-market-dehradun.webp", alt: "Camera Market Dehradun, one of the businesses we market" },
        gets: [
          { title: "Ads made from your real work", text: "Your place, your product, your prices. No stock photos." },
          { title: "The right people", text: "By area, age and interest, and people who already visited you online." },
          { title: "An easy way to reply", text: "One tap opens WhatsApp, a call or a short form." },
          { title: "A check every week", text: "We stop the weak ads and put the money on the good ones." },
          { title: "Your own ad account", text: "You pay Meta directly and you see every rupee." },
        ],
        work: ["rudradharma", "cameraMarket"],
        price: {
          kind: "list",
          note: "Ad money is separate. You pay it straight to Meta from your own account.",
          rows: [{ name: "30-Day Enquiry Plan", price: "₹18,000 a month", text: "Ads on one platform, three ads, an enquiry page, tracking, a weekly check and a monthly report.", buy: "/buy/ads-first-month" }],
        },
        faqs: [
          { q: "How much should I spend on ads?", a: "We suggest starting with about ₹500 a day. When we know what an enquiry costs you, we decide together if you should spend more." },
          { q: "How soon do enquiries come?", a: "Ads can bring enquiries soon after they start. The first weeks show us what works, so expect it to get better after that." },
          { q: "Do you promise a number of enquiries?", a: "No, and be careful of anyone who does. It depends on your area, price and season. You see the exact spend and enquiries every week." },
          { q: "Can I stop after a month?", a: "Yes. After 30 days you decide whether to continue." },
        ],
      },
    ],
  },
  {
    name: "Google search and ads",
    text: "So people who are already looking find you.",
    services: [
      {
        slug: "seo",
        name: "Google search (SEO)",
        search: "SEO Services in Haridwar, Rishikesh and Dehradun",
        description: "Help customers find you on Google Search and Maps. We fix your website and Google listing and show you the report every month.",
        title: "Get found on Google when people look for what you sell",
        line: "We fix your website and your Google Maps listing, so people nearby find you without you paying for every click.",
        ask: "Google search (SEO)",
        gets: [
          { title: "The words customers use", text: "We find what people really type before they book or buy." },
          { title: "Your Google Maps listing", text: "Correct details, good photos, the right category and more reviews from real customers." },
          { title: "A website Google can read", text: "Quick pages, clear titles and no broken links." },
          { title: "New pages that answer", text: "Useful pages about your services and your area, written in plain words." },
          { title: "A report every month", text: "Where you stand, what we did and what comes next." },
        ],
        price: { kind: "ask", text: MONTHLY },
        faqs: [
          { q: "How long does it take?", a: "Usually 3 to 6 months. A new website or a busy market can take longer." },
          { q: "Can you make me number one?", a: "Nobody can promise that, because Google decides. We fix what holds you back and show you the results every month." },
          { q: "Should I do SEO or ads?", a: "Ads are quicker and stop when you stop paying. SEO is slower and keeps working. If you need customers this month, start with ads." },
          { q: "Can ChatGPT and Google's AI find me too?", a: "Clear pages and a complete Google listing help there as well. We set them up so these tools can read you, but nobody controls their answers." },
        ],
      },
      {
        slug: "ppc",
        name: "Google Ads",
        search: "Google & Meta Ads in Haridwar",
        description: "Google Ads from ₹18,000 a month plus ad spend, for people already searching for you. You see the spend and the enquiries every week.",
        title: "Google Ads for people who are already looking",
        line: "Someone searches for a hotel, a course or a service near them. Your ad shows up, and they call or message you.",
        ask: "Google Ads",
        gets: [
          { title: "The right searches only", text: "We choose the words that buyers use and block the ones that waste money." },
          { title: "Ads that say the price or the place", text: "So the wrong people don't click." },
          { title: "A page that gets the enquiry", text: "Short, quick and with one clear button." },
          { title: "Call and form tracking", text: "You see which search brought which enquiry." },
          { title: "A check every week", text: "We stop what costs money and brings nobody." },
        ],
        price: {
          kind: "list",
          note: "Ad money is separate. You pay it straight to Google from your own account.",
          rows: [
            { name: "30-Day Enquiry Plan", price: "₹18,000 a month", text: "Ads on one platform, three ads, an enquiry page, tracking, a weekly check and a monthly report.", buy: "/buy/ads-first-month" },
            { name: "For solar installers", price: "₹18,000 a month", text: "The same plan, made for solar companies in Uttarakhand.", href: "/solar-enquiries" },
          ],
        },
        faqs: [
          { q: "How much should I spend on ads?", a: "We suggest starting with about ₹500 a day. After a few weeks you know what one enquiry costs, and you decide from there." },
          { q: "Is it better than Facebook ads?", a: "Google is better when people already search for what you sell. Facebook and Instagram are better when they need to see it first. We tell you which one fits you." },
          { q: "Who owns the ad account?", a: "You do. If you stop working with us, the account and its history stay with you." },
          { q: "Do you promise results?", a: "No honest company can. You see the real spend and the real enquiries every week, good or bad." },
        ],
      },
    ],
  },
  {
    name: "Films and design",
    text: "So people remember you.",
    services: [
      {
        slug: "video-production",
        name: "Films and reels",
        search: "Video Production in Haridwar & Rishikesh",
        description: "Films, reels and photos for hotels, cafes, yoga schools and brands in Haridwar, Rishikesh and Dehradun. Cafe reels ₹6,999. Hotel shoots from ₹18,000.",
        title: "Films and reels that make people stop and watch",
        line: "We plan, shoot and edit films for hotels, cafes, yoga schools and brands in Rishikesh, Haridwar and Dehradun.",
        ask: "a film or reels",
        image: { src: "/work/home/raga-steps.webp", alt: "People meditating on stone steps beside the Ganga, from our film for Raga on the Ganges" },
        gets: [
          { title: "An idea before the camera", text: "We agree the story and the shots with you first, so the shoot day is easy." },
          { title: "A small, quiet team", text: "We work around your guests and customers." },
          { title: "Film and reels together", text: "One shoot gives you a main film and short reels for Instagram." },
          { title: "Colour, sound and music", text: "Finished properly, not just cut together." },
          { title: "Files for every place", text: "Website, Instagram, YouTube, WhatsApp and booking sites." },
        ],
        films: true,
        price: {
          kind: "list",
          start: "From ₹6,999",
          note: "Brand films, events and product videos are different every time. Tell us the idea and you get a price in writing.",
          rows: [
            { name: "Cafe Reel Pack", price: "₹6,999", text: "One shoot of up to 2 hours at your cafe and 3 finished reels.", href: "/cafe-reels-rishikesh" },
            { name: "Hotel, homestay or retreat", price: "From ₹18,000", text: "One film, vertical reels and photos.", href: "/hotel-video-production-rishikesh" },
          ],
        },
        faqs: [
          { q: "How long does it take?", a: "A brand film usually takes 2 to 4 weeks from the idea to the final film. Reels are quicker." },
          { q: "Do I need to write the script?", a: "No. We talk to you, find the story and write it. You approve it before we shoot." },
          { q: "Do you use a drone?", a: "Yes, where it is allowed and the weather is safe. Some places near the river and in the hills need permission, so we check first." },
          { q: "Do you travel?", a: "Yes. Travel and stay outside Haridwar, Rishikesh and Dehradun are added to the quote, so you know them before you say yes." },
        ],
      },
      {
        slug: "video-editing",
        name: "Video editing",
        search: "Video Editing Services",
        description: "Send us your footage from a camera or phone. We send back finished reels, YouTube videos and ads with colour, sound and captions.",
        title: "Send us your footage. Get back a finished video.",
        line: "Reels, YouTube videos and ads, edited with clean colour, good sound and captions people can read.",
        ask: "video editing",
        image: { src: "/work/home/neelkanth.webp", alt: "A film we edited for A Himalayan Yogi, with the title Neelkanth" },
        gets: [
          { title: "A strong first second", text: "Most people decide to stay or leave right away, so we start there." },
          { title: "Only the good parts", text: "We watch everything and keep what tells the story." },
          { title: "Colour and sound", text: "So shots from different days and cameras look and sound like one film." },
          { title: "Captions and text", text: "Many people watch without sound, so the words are on the screen." },
          { title: "The right shape", text: "Tall for reels, wide for YouTube, ready to upload." },
        ],
        films: true,
        price: { kind: "ask", text: "The price depends on the length and how much footage you have. Send us a sample on WhatsApp and you get a price before we start." },
        faqs: [
          { q: "How quickly do I get it?", a: "Reels usually take 1 to 2 days. Longer videos take 3 to 5 days. Tell us if you are in a hurry." },
          { q: "Can I ask for changes?", a: "Yes. You tell us the time in the video and what to change. The number of rounds is written in your quote." },
          { q: "Is phone footage okay?", a: "Yes. Good light and clear sound matter more than the camera." },
        ],
      },
      {
        slug: "graphic-designing",
        name: "Design and branding",
        search: "Logo, Branding and Graphic Design",
        description: "Logos, brand guidelines, social media posts, menus, posters and packaging. You get every file, ready for screen and print.",
        title: "Logos and designs people remember",
        line: "From your first logo to your menu, posters and Instagram posts, so everything looks like one brand.",
        ask: "design and branding",
        image: { src: "/work/home/dharohar.webp", alt: "The Dharohar Dhaagon Ki logo we designed" },
        gets: [
          { title: "A logo with a reason", text: "2 or 3 different ideas to choose from, then we improve the one you like." },
          { title: "Colours and letters", text: "A small guide, so every post and board matches." },
          { title: "Social media designs", text: "Posts, stories and covers you can use again." },
          { title: "Things you print", text: "Menus, cards, boards, brochures and packaging." },
          { title: "All the files", text: "For screens and for the printer. They are yours." },
        ],
        work: ["dharohar", "pottery", "trimurti"],
        price: { kind: "ask", text: "A logo, a full brand and one poster are very different jobs. Tell us what you need and you get a price in writing." },
        faqs: [
          { q: "What do I get with a logo?", a: "The main logo, a small version and a simple icon, in files for screens and print, with a short guide on how to use them." },
          { q: "Can you work with my old logo?", a: "Yes. We can clean it up and build the rest around it, so your customers still know you." },
          { q: "Can I ask for changes?", a: "Yes. The rounds of changes are written in your quote, so there are no surprises." },
        ],
      },
    ],
  },
  {
    name: "Business systems",
    text: "So no customer is forgotten.",
    services: [
      {
        slug: "crm-solutions",
        name: "CRM for your business",
        search: "CRM for Hotels, Yoga Schools, Cafes and Tours",
        description: "Sidpin CRM keeps enquiries, bookings, bills and follow-ups in one place. Free to start. A CRM built only for you starts at ₹2,50,000.",
        title: "Every enquiry, booking and bill in one place",
        line: "Start free with Sidpin CRM, our own app for small businesses. If you need something special, we build it only for you.",
        ask: "a CRM",
        image: { src: "/crm/app/yoga-computer.webp", alt: "Sidpin CRM on a computer, showing students, fees and batches of a yoga school" },
        gets: [
          { title: "All customers in one list", text: "From WhatsApp, calls, your website and walk-ins." },
          { title: "Reminders", text: "It tells you who needs a reply and who still has to pay." },
          { title: "Made for your work", text: "A hotel sees rooms, a yoga school sees batches, a cafe sees tables." },
          { title: "Bills in seconds", text: "A booking or order becomes a bill without typing it again." },
          { title: "Your team sees only its part", text: "You decide who can see what." },
        ],
        work: ["rescue", "solbit"],
        price: { kind: "plans", service: "crm", start: "Free to start" },
        faqs: [
          { q: "Which one do I need?", a: "Most small teams need Sidpin CRM. It is free to start, and paid plans begin at ₹999 a month. Choose a custom CRM only if your work doesn't fit a ready app." },
          { q: "Is it hard to learn?", a: "No. If you can use WhatsApp, you can use it. We help you and your team start." },
          { q: "Can you move my Excel sheets?", a: "Yes. Send us your lists of customers and we help you bring them in." },
          { q: "Can I try it first?", a: "Yes. Open Sidpin CRM on sidpin.com and start with the free plan. No payment needed." },
        ],
      },
      {
        slug: "marketing-automation",
        name: "Automatic follow-ups",
        search: "WhatsApp and Email Automation",
        description: "Replies, reminders and follow-ups on WhatsApp and email that send themselves, so no customer waits.",
        title: "Follow-ups that send themselves",
        line: "A customer writes at night. They get a reply at once, and you get a reminder in the morning.",
        ask: "automatic follow-ups",
        image: { src: "/crm/app/yoga-computer.webp", alt: "Sidpin CRM on a computer, showing which customers need attention" },
        gets: [
          { title: "An instant first reply", text: "Every new enquiry gets an answer, even when you are closed." },
          { title: "Reminders for customers", text: "Bookings, fees, renewals and appointments." },
          { title: "Reminders for you", text: "Who asked, who didn't reply and who to call today." },
          { title: "Messages in your words", text: "Polite and short, written like you would write them." },
          { title: "Works with your tools", text: "WhatsApp, email, your website and your CRM." },
        ],
        work: ["solbit"],
        price: { kind: "ask", text: "The price depends on how many messages and tools you want to connect. WhatsApp also charges for some messages. We show you both before you start." },
        faqs: [
          { q: "Will it feel like a robot?", a: "Not if it is done well. We keep messages short and useful, and a person takes over when a customer asks something real." },
          { q: "Can it send messages to anyone?", a: "No. We only message people who contacted you or agreed to hear from you. It is the rule, and it keeps your number safe." },
          { q: "Do I need a CRM for this?", a: "It works best with one. If you don't have one, you can start free with Sidpin CRM." },
        ],
      },
      {
        slug: "software-development",
        name: "Custom software",
        search: "Custom Software Development",
        description: "Software built around how your business works, from ₹3,00,000. Stock, bookings, billing and reports in one place.",
        title: "Software built around how you work",
        line: "When registers, Excel and five different apps slow you down, we build one system that does the job.",
        ask: "custom software",
        image: { src: "/work/home/solbit.webp", alt: "SOLBiT CRM, a business system we built" },
        gets: [
          { title: "We watch how you work", text: "Before we plan anything, we follow a real order or booking from start to end." },
          { title: "One place for everything", text: "Orders, stock, staff, bills and reports." },
          { title: "Built in small parts", text: "You use the first part early and tell us what to change." },
          { title: "Connected to your tools", text: "Payments, WhatsApp, your website and accounting." },
          { title: "The code is yours", text: "With notes, so another developer can continue it." },
        ],
        work: ["solbit", "wafeeq"],
        price: {
          kind: "list",
          note: "These are starting prices. You get the exact price and dates in writing after we understand your work.",
          rows: [
            { name: "A tool for your team", price: "From ₹3,00,000", text: "One job done well, such as stock or bookings. 10 to 12 weeks." },
            { name: "A system for the whole business", price: "From ₹7,00,000", text: "Many users, several departments and connections to other tools. 14 to 20 weeks." },
            { name: "A product you can sell", price: "From ₹15,00,000", text: "Many customers, each with their own account and subscription. 20 weeks or more." },
          ],
        },
        faqs: [
          { q: "Can a ready app do this for less?", a: "Often, yes. We check that first. If a ready app or Sidpin CRM can do it, we will say so." },
          { q: "What if I need changes later?", a: "That is normal. We build it so it can grow, and you can take a care plan or pay per change." },
          { q: "Is my data safe?", a: "Each person has their own login and sees only what you allow. We make regular backups. You own the data." },
        ],
      },
      {
        slug: "managed-cloud",
        name: "Hosting and care",
        search: "Managed Cloud Hosting",
        description: "We host, watch and update your website or app, with backups and help when something goes wrong.",
        title: "Hosting and care for your website or app",
        line: "We keep it online, updated and backed up, so you don't have to think about servers.",
        ask: "hosting and care",
        gets: [
          { title: "The right size", text: "You pay for what you use, not for a big server you don't need." },
          { title: "We watch it", text: "If it goes down, we get an alert and start fixing it." },
          { title: "Backups", text: "So one mistake doesn't lose your work." },
          { title: "Updates and safety", text: "Security updates and safe logins, done on time." },
          { title: "Moving from another host", text: "We move your website, email and data, and choose a quiet hour for it." },
        ],
        price: { kind: "ask", text: "Hosting for a small website costs little. A busy app costs more. Send us your link and you get a monthly price in writing." },
        faqs: [
          { q: "Which hosting do you use?", a: "We choose what fits you, such as AWS, Google Cloud, Microsoft Azure or DigitalOcean. The account can be in your name." },
          { q: "Will my website go offline when you move it?", a: "Usually only for a short time, or not at all. We tell you before we start." },
          { q: "Can you look after a website someone else built?", a: "Yes, in most cases. We check it first and tell you what needs fixing." },
        ],
      },
    ],
  },
  {
    name: "AI for your business",
    text: "Only where it saves you time or money.",
    services: [
      {
        slug: "ai-chatbot",
        name: "AI chatbot",
        search: "AI Chatbot for Website and WhatsApp",
        description: "A chatbot that answers customers on your website or WhatsApp from your own information, from ₹1,50,000.",
        title: "A chatbot that answers customers day and night",
        line: "It knows your prices, rooms, courses and timings, and gives the chat to a person when it should.",
        ask: "an AI chatbot",
        image: { src: "/work/home/wafeeq.webp", alt: "Wafeeq, a platform we built with its own AI assistants" },
        gets: [
          { title: "Answers from your information", text: "It uses your own prices, rules and questions, not guesses from the internet." },
          { title: "On your website or WhatsApp", text: "Where your customers already write to you." },
          { title: "More than one language", text: "English, Hindi and others." },
          { title: "It asks for the details", text: "Name, dates and what they need, so you can call back." },
          { title: "A person can take over", text: "With the whole chat in front of them." },
        ],
        work: ["wafeeq", "solbit"],
        price: {
          kind: "list",
          note: "These are starting prices. AI and WhatsApp also have a monthly cost for each message, and we show it to you first.",
          rows: [
            { name: "One place", price: "From ₹1,50,000", text: "Website or WhatsApp. Common questions and customer details. 4 to 6 weeks." },
            { name: "Several places", price: "From ₹3,00,000", text: "It also uses your documents and asks the right questions. 6 to 8 weeks." },
            { name: "Everywhere, with your CRM", price: "From ₹5,00,000", text: "All channels, with your own steps and reports. 8 weeks or more." },
          ],
        },
        faqs: [
          { q: "Can it give a wrong answer?", a: "Yes, any AI can. We limit it to your information, test it with real questions, and let it say \"I'll ask the team\" when it isn't sure." },
          { q: "Do I need one?", a: "If you get only a few messages a day, a good list of answers and quick replies are enough. A chatbot helps when you can't keep up." },
          { q: "Can I change the answers?", a: "Yes. You can change prices, timings and rules, and we show you how." },
        ],
      },
      {
        slug: "ai-integration",
        name: "AI in your tools",
        search: "AI Integration Services",
        description: "Add AI to the CRM, website or tools you already use, from ₹1,50,000. No need to start again.",
        title: "Add AI to the tools you already use",
        line: "Keep your CRM, website and sheets. We add AI only to the steps that take too long.",
        ask: "adding AI to our tools",
        image: { src: "/work/home/solbit.webp", alt: "SOLBiT CRM, a system we built with AI inside" },
        gets: [
          { title: "One slow job first", text: "Such as sorting enquiries, writing replies or filling forms." },
          { title: "Your tools stay", text: "We connect to them. You don't have to learn a new system." },
          { title: "You check before it sends", text: "Until you trust it." },
          { title: "Limits on data and cost", text: "You decide what it can see and how much it can spend." },
        ],
        work: ["solbit", "wafeeq"],
        price: {
          kind: "list",
          note: "These are starting prices. AI also has a monthly cost for use, and we show it to you first.",
          rows: [
            { name: "One tool", price: "From ₹1,50,000", text: "AI inside one tool you use. 4 to 6 weeks." },
            { name: "Several tools", price: "From ₹4,00,000", text: "AI that works across them. 6 to 10 weeks." },
            { name: "The whole company", price: "From ₹8,00,000", text: "Many teams, with rules and reports. 10 weeks or more." },
          ],
        },
        faqs: [
          { q: "Which tools can you connect?", a: "Most tools that allow connections, such as CRMs, help desks, databases and websites. Tell us yours and we check." },
          { q: "Is our data safe?", a: "We agree what the AI may see before we start, and private data can stay on your side." },
          { q: "What if it doesn't help?", a: "That is why we start with one small job. If it saves no time, you stop there." },
        ],
      },
      {
        slug: "generative-ai",
        name: "AI assistants",
        search: "Generative AI Development",
        description: "An AI assistant that answers from your own documents, or does a job for your team, from ₹3,00,000.",
        title: "An assistant that knows your documents",
        line: "Your team asks a question and gets the answer from your own files, with the source.",
        ask: "an AI assistant",
        gets: [
          { title: "Answers from your files", text: "Manuals, price lists, rules and old replies." },
          { title: "It shows the source", text: "So your team can check it." },
          { title: "It can do small jobs", text: "Write a first draft, fill a form or prepare a report." },
          { title: "Private", text: "Only the people you choose can use it." },
        ],
        work: ["wafeeq", "solbit"],
        price: {
          kind: "list",
          note: "These are starting prices. AI also has a monthly cost for use, and we show it to you first.",
          rows: [
            { name: "One assistant", price: "From ₹3,00,000", text: "One job, using your documents. 6 to 8 weeks." },
            { name: "An assistant for several jobs", price: "From ₹6,00,000", text: "In more than one place, with tools it can use. 8 to 12 weeks." },
            { name: "For a large company", price: "From ₹12,00,000", text: "Several assistants, with testing and rules. 12 weeks or more." },
          ],
        },
        faqs: [
          { q: "Can it make things up?", a: "AI can. We make it answer only from your files, show the source and say when it doesn't know. Important answers should still be checked." },
          { q: "Which AI do you use?", a: "We compare a few on your own questions and choose the best one for quality, privacy and cost." },
          { q: "Can we use ChatGPT instead?", a: "For simple writing, yes, and it is cheaper. Build your own when it has to know your files or work inside your tools." },
        ],
      },
      {
        slug: "ai-development",
        name: "AI features",
        search: "AI Development Services",
        description: "One useful AI feature for your app or business, from ₹2,00,000. We start small and prove that it helps.",
        title: "AI that does one real job",
        line: "We start with a problem you have today, build a small version and check that it helps before you spend more.",
        ask: "an AI feature",
        gets: [
          { title: "A clear problem", text: "What takes too long or goes wrong, and how we will know it is better." },
          { title: "A small first version", text: "Tried by your own team, with your own data." },
          { title: "Inside your app", text: "Added to what you have, not a separate tool." },
          { title: "Someone watching it", text: "AI gets worse if nobody checks it, so we do." },
        ],
        work: ["wafeeq", "solbit"],
        price: {
          kind: "list",
          note: "These are starting prices. You get the exact price and dates in writing.",
          rows: [
            { name: "One feature", price: "From ₹2,00,000", text: "Added to a product you have. 6 to 8 weeks." },
            { name: "A system", price: "From ₹5,00,000", text: "Several features, trained on your data. 10 to 14 weeks." },
            { name: "A large platform", price: "From ₹12,00,000", text: "Many users and constant checking. 14 weeks or more." },
          ],
        },
        faqs: [
          { q: "Do I need a lot of data?", a: "Not always. Many jobs can use AI that is already trained. We check what you have first." },
          { q: "How do I know it works?", a: "We agree on a test before we build, such as minutes saved or mistakes avoided, and we measure it." },
          { q: "What if AI is the wrong answer?", a: "Then we will tell you. A simple rule or a better form is often cheaper." },
        ],
      },
      {
        slug: "machine-learning",
        name: "Forecasts from your data",
        search: "Machine Learning and Forecasting",
        description: "Use your own sales, bookings and stock data to plan ahead. We check your data first and tell you honestly if it is enough.",
        title: "Use your own data to plan ahead",
        line: "Past sales, bookings and stock can show what is likely next month. We turn them into a simple forecast.",
        ask: "forecasts from our data",
        gets: [
          { title: "A check of your data", text: "Is there enough, and is it correct? You hear this before you pay for more." },
          { title: "Forecasts", text: "Sales, bookings, stock or staff you may need." },
          { title: "Warnings", text: "When something looks unusual, such as a strange order or a sudden drop." },
          { title: "A page your team can read", text: "Clear numbers, not formulas." },
        ],
        price: { kind: "ask", text: "It depends on your data, so we look at a sample first. Then you get a price in writing, or an honest \"not yet\"." },
        faqs: [
          { q: "How much data do I need?", a: "Usually at least a year of regular records. If you have less, start collecting it well. A CRM helps." },
          { q: "How correct is a forecast?", a: "It is an estimate, never a promise. We test it on your past months, so you see how close it gets." },
          { q: "Where does my data stay?", a: "With you, or in an account in your name. We agree this before we start." },
        ],
      },
      {
        slug: "ai-saas",
        name: "AI products",
        search: "AI SaaS Development",
        description: "Turn your AI idea into a product with accounts, payments and a dashboard, from ₹8,00,000.",
        title: "Turn your AI idea into a product you can sell",
        line: "Accounts, payments, a dashboard and the AI itself, built step by step until customers can use it.",
        ask: "building an AI product",
        image: { src: "/work/home/solbit.webp", alt: "SOLBiT CRM, a product we built" },
        gets: [
          { title: "The smallest version first", text: "So you can show it to customers before you spend it all." },
          { title: "Accounts and payments", text: "Sign-up, plans and monthly billing." },
          { title: "Separate data for each customer", text: "Nobody sees anyone else's work." },
          { title: "Costs you can see", text: "AI costs money each time it is used. We show you what each customer costs." },
        ],
        work: ["solbit", "wafeeq"],
        price: {
          kind: "list",
          note: "These are starting prices. You get the exact price and dates in writing.",
          rows: [
            { name: "First version", price: "From ₹8,00,000", text: "The main AI feature, accounts and billing. 12 to 16 weeks." },
            { name: "Full product", price: "From ₹15,00,000", text: "Everything you need to sell and support it. 16 to 20 weeks." },
            { name: "Large platform", price: "From ₹25,00,000", text: "For many customers and big companies. 20 weeks or more." },
          ],
        },
        faqs: [
          { q: "Will people pay for my idea?", a: "Nobody knows before customers try it. We can start with a design you can click and show to ten of them first." },
          { q: "Do I own it?", a: "Yes. The code, the design and the accounts are yours after the final payment." },
          { q: "Who runs it after launch?", a: "You, with our help if you want it. We can look after hosting and updates every month." },
        ],
      },
    ],
  },
  {
    name: "Advice",
    text: "So you spend on the right thing.",
    hidden: true,
    services: [
      {
        slug: "it-consulting",
        name: "Technology advice",
        search: "IT Consulting",
        description: "Know what to buy, build or stop paying for before you spend. A clear plan in plain words.",
        title: "Know what to buy or build before you spend",
        line: "We look at the tools you use and tell you what to keep, what to change and what to stop paying for.",
        ask: "technology advice",
        gets: [
          { title: "A list of what you have", text: "Tools, costs and problems on one page." },
          { title: "What to do first", text: "In order, with the reason and a rough cost." },
          { title: "Honest choices", text: "We tell you when a ready tool is better than something we could build." },
        ],
        price: { kind: "ask", text: ADVICE },
        faqs: [
          { q: "Do you work with my own team?", a: "Yes. They know the business best. We bring a fresh view and a plan." },
          { q: "Can you also do the work?", a: "Yes, but you don't have to choose us. The plan is yours to use with anyone." },
        ],
      },
      {
        slug: "software-consulting",
        name: "Software advice",
        search: "Software Consulting",
        description: "A second opinion on your software, your developer's plan or a quote, in plain words.",
        title: "A second opinion on your software",
        line: "Before you rebuild, change developers or accept a big quote, let us look at it.",
        ask: "software advice",
        gets: [
          { title: "A check of the code", text: "What is good, what is risky and what can wait." },
          { title: "A check of the quote", text: "Is the plan right, and is the price fair for the work?" },
          { title: "A plan your team can follow", text: "Small steps, most important first." },
        ],
        price: { kind: "ask", text: ADVICE },
        faqs: [
          { q: "Will my developer be upset?", a: "We are there to help, not to blame. We can talk to them directly and stay polite." },
          { q: "What do you need?", a: "Access to look at the software and one person who can answer questions." },
        ],
      },
      {
        slug: "mobile-consulting",
        name: "App advice",
        search: "Mobile App Consulting",
        description: "Find out why people don't download your app or stop using it, and what to fix first.",
        title: "Find out why your app isn't growing",
        line: "We use your app like a new customer and show you where people give up.",
        ask: "advice on our app",
        gets: [
          { title: "The first five minutes", text: "Where a new user gets stuck or leaves." },
          { title: "Your store page", text: "Better words, pictures and answers to reviews." },
          { title: "What to fix first", text: "A short list, with the easy wins at the top." },
        ],
        price: { kind: "ask", text: ADVICE },
        faqs: [
          { q: "Should I build for Android or iPhone first?", a: "In India, usually Android. For customers in the Gulf or the US, iPhone matters more. We look at your customers and tell you." },
          { q: "Can you make the changes too?", a: "Yes. Or your own developer can use our list." },
        ],
      },
      {
        slug: "ai-consulting",
        name: "AI advice",
        search: "AI Consulting",
        description: "Find out where AI can help your business and where it can't, before you spend on it.",
        title: "Where AI can help you, and where it can't",
        line: "We look at how you work and tell you which jobs AI can do well today, what it costs and what to leave alone.",
        ask: "advice on using AI",
        gets: [
          { title: "Your three best chances", text: "Jobs where AI can save real time, in order." },
          { title: "Ready tool or your own", text: "Often a cheap ready tool is enough. We say so when it is." },
          { title: "What it really costs", text: "To build, and every month after that." },
        ],
        price: { kind: "ask", text: ADVICE },
        faqs: [
          { q: "I don't know anything about AI. Is that okay?", a: "Yes. You know your business, and that is what we need. We explain the rest in plain words." },
          { q: "Will it replace my staff?", a: "Usually it takes the boring part of a job, not the whole job. People still check, decide and talk to customers." },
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
  return serviceCategories.find((category) => category.services.some((service) => service.slug === slug));
}
