/** Local pages: one per service and city, and only where we have real work to show in or around that city. */

import { t } from "#i18n";
import { planPrice } from "@/lib/servicePrices";

export type City = {
  path: string;
  name: string;
  /** What the page is about, in the words people search with. */
  service: "Website design" | "Digital marketing" | "Video production";
  seo: { title: string; description: string };
  /** Picture shown when the page is shared. */
  share?: string;
  title: string;
  intro: string;
  work: ["case-studies" | "recent-work", string][];
  workTitle: string;
  kinds: { title: string; text: string; label: string; href: string }[];
  kindsTitle: string;
  /** Named in the questions of the website pages. */
  areas?: string;
  /** Set on the marketing and video pages. The website pages share their prices and questions. */
  own?: {
    /** First line of the WhatsApp message. */
    ask: string;
    /** Shows our films, which play on the page. */
    films?: boolean;
    prices: { name: string; price: string; text: string; href: string }[];
    from: number;
    result?: { number: string; text: string };
    advice: { title: string; text: string; items: { title: string; text: string }[] };
    questions: { q: string; a: string }[];
  };
};

export const CITIES: City[] = [
  {
    path: "/website-design-rishikesh",
    name: "Rishikesh",
    service: "Website design",
    share: "/work/cs/yatra-1.webp",
    seo: {
      title: "Website Design in Rishikesh, from ₹2,499 | Sidpin Digital",
      description: "Websites for hotels, yoga schools, cafes and travel companies in Rishikesh. See local work, clear prices and your own name on a finished design.",
    },
    title: "Website design in Rishikesh, by a team you can meet",
    intro: "Our office is at Haripur Kalan, between Haridwar and Rishikesh. We can come to your place, see it, film it and build the website. Ready-made from ₹2,499, made for you from ₹15,000.",
    workTitle: "Our work in Rishikesh and nearby",
    work: [["recent-work", "raga-rishikesh"], ["case-studies", "rescue-by-anuj-animal-rescue-website"], ["case-studies", "rishikesh-pottery-studio-brand"], ["case-studies", "panchbhoot-yatra-travel-website"], ["recent-work", "himalayan-yogi"], ["case-studies", "trimurti-photography-wedding-website"]],
    kindsTitle: "What do you run here?",
    kinds: [
      { title: "A hotel, homestay or resort", text: "Rooms with prices, the view, and enquiries with the dates already written.", label: "Hotel websites", href: "/hotel-website-design" },
      { title: "A yoga school", text: "Courses with dates and fees, for students who choose from far away.", label: "Yoga websites", href: "/yoga-website-design" },
      { title: "A cafe or a restaurant", text: "The menu, the hours and the way there, and a QR code for your tables.", label: "Cafe websites", href: "/cafe-website-design" },
      { title: "Rafting, camping, treks or yatras", text: "Every trip with its days, its price and what is included.", label: "Travel websites", href: "/travel-website-design" },
    ],
    areas: "Tapovan, Laxman Jhula, Ram Jhula, Swargashram, Muni Ki Reti, Shyampur, Raiwala and Haripur Kalan",
  },
  {
    path: "/website-design-dehradun",
    name: "Dehradun",
    service: "Website design",
    share: "/work/cs/camera-1.webp",
    seo: {
      title: "Website Design in Dehradun, with Clear Prices | Sidpin Digital",
      description: "Websites and online stores for institutes, shops, hotels and gyms in Dehradun. See our work for RITM and Camera Market Dehradun. From ₹2,499.",
    },
    title: "Website design in Dehradun, with work you can check",
    intro: "We built the website of the hospitality institute RITM and the online store of Camera Market Dehradun. Open both, then talk to us. Ready-made from ₹2,499, made for you from ₹15,000.",
    workTitle: "Our work in Dehradun and nearby",
    work: [["case-studies", "ritm-hospitality-institute-website"], ["case-studies", "camera-market-dehradun-photography-e-commerce"], ["case-studies", "panchbhoot-yatra-travel-website"]],
    kindsTitle: "What do you run here?",
    kinds: [
      { title: "A shop", text: "Products with price and stock, online payment, and a shop that is open at night too.", label: "Online stores", href: "/services/ecommerce-development" },
      { title: "An institute or a school", text: "Courses side by side, in English and Hindi, with enquiries on WhatsApp.", label: "Websites made for you", href: "/services/web-development" },
      { title: "A hotel or a cafe", text: "Rooms or menu, prices, photos and the way there.", label: "Ready-made designs", href: "/website-builder" },
      { title: "A gym", text: "Fees, batches, trainers and a trial day.", label: "Gym websites", href: "/gym-website-design" },
    ],
    areas: "Rajpur Road, Clement Town, Prem Nagar, Sahastradhara Road, Doiwala, Mussoorie and Haripur Kalan",
  },
  {
    path: "/website-design-haridwar",
    name: "Haridwar",
    service: "Website design",
    share: "/work/cs/trimurti-1.webp",
    seo: {
      title: "Website Design in Haridwar, from ₹2,499 | Sidpin Digital",
      description: "Websites for hotels, ashrams, yatra companies, clinics and studios in Haridwar. See two we built here, with clear prices. Office at Haripur Kalan.",
    },
    title: "Website design in Haridwar, from a team close by",
    intro: "We built the websites of Trimurti Photography and Shri Shyam Akhada Parishad in Haridwar. Look at both, then come and sit with us. Ready-made from ₹2,499, made for you from ₹15,000.",
    workTitle: "Our work in Haridwar and nearby",
    work: [["case-studies", "trimurti-photography-wedding-website"], ["case-studies", "akhil-bhartiya-shri-shyam-akhada-parishad"], ["case-studies", "panchbhoot-yatra-travel-website"]],
    kindsTitle: "What do you run here?",
    kinds: [
      { title: "A hotel, guest house or dharamshala", text: "Rooms, the rate for normal and snan days, and the way to the ghat from the station.", label: "Hotel websites", href: "/hotel-website-design" },
      { title: "An ashram, a temple or a trust", text: "Your story, your service work and your events, with a safe way to give.", label: "Websites for trusts and NGOs", href: "/ngo-website-design" },
      { title: "A yatra or taxi company", text: "Every route with its days and its price, and an enquiry that arrives with the dates.", label: "Travel websites", href: "/travel-website-design" },
      { title: "A clinic, a shop or a studio", text: "What you do, when you are open and one tap to call. A shop can sell online too.", label: "Websites made for you", href: "/services/web-development" },
    ],
    areas: "Har Ki Pauri, Ranipur More, Jwalapur, Kankhal, SIDCUL, Bhupatwala, Raiwala and Haripur Kalan",
  },
];

const ADS = { name: "Google or Meta ads", price: "₹18,000 a month", text: "Ads, an enquiry page, tracking and a weekly check. You pay the ad money yourself.", href: "/services/ppc" };
const MADE = (text: string) => ({ name: "Website made for you", price: planPrice("website", 0), text, href: "/services/web-development" });
const PROMISE = { q: "Can you make us first on Google?", a: "Nobody can promise that, and be careful with anyone who does. We fix the listing, the reviews, the photos and the website, and show you every month where you stand." };

/** After this day the Haridwar page stops talking about the Ardh Kumbh. */
const KUMBH_ENDS = new Date("2027-04-21T00:00:00+05:30");

export const MARKETING_CITIES: City[] = [
  {
    path: "/digital-marketing-haridwar",
    name: "Haridwar",
    service: "Digital marketing",
    seo: {
      title: "Digital Marketing Company in Haridwar | Sidpin Digital",
      description: "Google Maps, websites, ads and films for hotels, ashrams, clinics and shops in Haridwar. 5.0 on Google. Websites from ₹2,499, ads ₹18,000 a month.",
    },
    title: "Digital marketing for businesses in Haridwar",
    intro: "We help hotels, ashrams, clinics, shops and contractors get found on Google and get more calls. Our office is at Haripur Kalan, just outside the city, so you can come and sit with us.",
    workTitle: "Our work in and around Haridwar",
    work: [["case-studies", "trimurti-photography-wedding-website"], ["case-studies", "akhil-bhartiya-shri-shyam-akhada-parishad"]],
    kindsTitle: "Where we would start",
    kinds: [
      { title: "A hotel or a dharamshala", text: "Real photos of the rooms, the rate for normal and snan days, and the way to the ghat.", label: "Hotel websites", href: "/hotel-website-design" },
      { title: "A clinic, a shop or a contractor", text: "Your Google Maps listing first. A person who needs you today looks there and calls.", label: "Google Maps and search", href: "/services/seo" },
      { title: "An ashram or a trust", text: "Your story, your service work and your events in one place people can trust.", label: "Websites for trusts and NGOs", href: "/ngo-website-design" },
      { title: "A yatra or taxi company", text: "Every route with its days and its price, and an enquiry that arrives with the dates.", label: "Travel websites", href: "/travel-website-design" },
    ],
    own: {
      ask: "I want more customers",
      from: 2499,
      result: { number: "213 calls", text: "In 5 months for Nautiyal Drilling Co., a borewell contractor in Rishikesh and Haridwar. They came from its Google listing, not from ads." },
      prices: [
        { name: "Google Maps and search", price: "After a free check", text: "Your listing, photos, reviews and website, so people nearby find you.", href: "/services/seo" },
        ADS,
        MADE("Up to 6 pages with WhatsApp, a map and your timings."),
        { name: "Hotel and ashram films", price: "From ₹18,000", text: "The rooms, the food and the walk to the ghat, filmed honestly.", href: "/hotel-video-production-rishikesh" },
      ],
      advice: {
        title: "Do these four things today, free",
        text: "You don't need us for these.",
        items: [
          { title: "Call your own number from Google", text: "Many businesses lose calls because the number is old or the timing says closed." },
          { title: "Add ten new photos", text: "The entrance from the road, parking, reception, one real room, the food and the way to the nearest ghat." },
          { title: "Write your rates and rules once", text: "Normal days and snan days, check-in time, advance and refund. Save it as a quick reply on WhatsApp." },
          { title: "Ask every happy guest for a review", text: "Ask when they pay, and send the link the same minute. Never buy reviews. Google removes them." },
        ],
      },
      questions: [
        { q: "Can we meet?", a: "Yes. Our office is at Haripur Kalan, on the Rishikesh side of Haridwar. Message us first, because we are often out on a shoot. We can also come to you." },
        PROMISE,
        { q: "How long does it take?", a: "A wrong number or missing photos can be fixed in a day. Moving up on the map for a popular search usually takes months of steady reviews and work." },
        { q: "Do you work in Hindi?", a: "Yes. We talk to you in Hindi or English, and make films, posts and websites in both." },
      ],
    },
  },
  {
    path: "/digital-marketing-rishikesh",
    name: "Rishikesh",
    service: "Digital marketing",
    share: "/work/home/raga-on-the-ganges-film.webp",
    seo: {
      title: "Digital Marketing Agency in Rishikesh | Sidpin Digital",
      description: "Films, reels, social media and ads for hotels, yoga schools, cafes and rafting companies in Rishikesh and Tapovan. Three cafe reels for ₹6,999.",
    },
    title: "Films and digital marketing in Rishikesh",
    intro: "People choose Rishikesh with their eyes. We film your hotel, school, cafe or camp, put it in front of the right travellers and make it easy for them to book.",
    workTitle: "Filmed and made in Rishikesh",
    work: [["recent-work", "raga-rishikesh"], ["recent-work", "himalayan-yogi"], ["case-studies", "rishikesh-pottery-studio-brand"]],
    kindsTitle: "Where we would start",
    kinds: [
      { title: "A hotel, homestay or retreat", text: "One honest film of the rooms and the river, then reels and photos from the same shoot.", label: "Hotel films", href: "/hotel-video-production-rishikesh" },
      { title: "A yoga school", text: "Teachers, classes and daily life, planned and posted for the whole month.", label: "Social media", href: "/services/social-media-management" },
      { title: "A cafe", text: "One visit of up to 2 hours, three reels with captions.", label: "Cafe Reel Pack", href: "/cafe-reels-rishikesh" },
      { title: "Rafting, camping or treks", text: "Ads in the cities your guests come from, and a page that answers price and safety first.", label: "Instagram and Facebook ads", href: "/services/social-media-marketing" },
    ],
    own: {
      ask: "I want more customers",
      from: 6999,
      prices: [
        { name: "Hotel and homestay films", price: "From ₹18,000", text: "Half a day, up to 5 rooms. One film and 3 reels.", href: "/hotel-video-production-rishikesh" },
        { name: "Cafe Reel Pack", price: "₹6,999", text: "One shoot of up to 2 hours and 3 finished reels.", href: "/cafe-reels-rishikesh" },
        ADS,
        { name: "Social media every month", price: "After we talk", text: "One monthly amount, for the posts, reels and shoots you need.", href: "/services/social-media-management" },
      ],
      advice: {
        title: "Four clips you can film today",
        text: "They answer what travellers ask before they book. A phone is enough.",
        items: [
          { title: "The walk to the Ganga", text: "Start at your gate and walk to the river without cutting. The time on the video says more than “5 minutes away”." },
          { title: "The room, from door to window", text: "One slow shot, with the bathroom. People forgive a small room. They do not forgive a surprise." },
          { title: "A real class or a real table", text: "Yoga schools: ten seconds of a teacher helping a student. Cafes: the dish on its way from the kitchen to the table." },
          { title: "The person who will meet them", text: "The host says hello in one line, with English captions. Many people watch without sound." },
        ],
      },
      questions: [
        { q: "Do you shoot in Tapovan and beside the river?", a: "Yes. Rishikesh, Tapovan and Laxman Jhula are in our normal area, with no travel charge." },
        { q: "Can you fly a drone here?", a: "Only where it is allowed and safe. Some places near the river need permission, so we check first and promise nothing before that." },
        { q: "Most of our guests come from other countries. Does that change the work?", a: "Yes. We add English captions, show prices and distances clearly, and run ads in the countries your guests come from." },
        { q: "Do you also post the videos?", a: "Yes, as a monthly service. If somebody on your team can post, we give you the files and a simple plan." },
        PROMISE,
      ],
    },
  },
  {
    path: "/digital-marketing-dehradun",
    name: "Dehradun",
    service: "Digital marketing",
    share: "/work/cs/camera-1.webp",
    seo: {
      title: "Digital Marketing Company in Dehradun | Sidpin Digital",
      description: "Online stores, websites, ads and films for shops, institutes, clinics and brands in Dehradun. See our work for Camera Market Dehradun and RITM, with prices.",
    },
    title: "Digital marketing for shops and institutes in Dehradun",
    intro: "People in Dehradun compare a few names online before they visit. We make sure yours is found, looks right and answers quickly.",
    workTitle: "Made for Dehradun",
    work: [["case-studies", "camera-market-dehradun-photography-e-commerce"], ["case-studies", "ritm-hospitality-institute-website"]],
    kindsTitle: "Where we would start",
    kinds: [
      { title: "A shop or a showroom", text: "An online store, with reels of new products and offers.", label: "Online stores", href: "/services/ecommerce-development" },
      { title: "An institute or a coaching centre", text: "A film, a page for each course and ads before admissions open.", label: "Google and Meta ads", href: "/services/ppc" },
      { title: "A clinic or a local service", text: "Your Google Maps listing, reviews and one clear page for each treatment or service.", label: "Google Maps and search", href: "/services/seo" },
      { title: "A brand or a factory", text: "Product films, photos and a design people recognise.", label: "Films and photos", href: "/services/video-production" },
    ],
    own: {
      ask: "I want more customers",
      from: 15000,
      prices: [
        MADE("Up to 6 pages with WhatsApp and Google Maps."),
        { name: "Online store", price: planPrice("ecommerce", 0), text: "Up to 50 products, with online payment and delivery set up.", href: "/services/ecommerce-development" },
        ADS,
        { name: "Google Maps and search", price: "After a free check", text: "The listing, the reviews and the pages people look for.", href: "/services/seo" },
      ],
      advice: {
        title: "How a smaller name is found in a big city",
        text: "Many businesses want the same first place. These four things help the others.",
        items: [
          { title: "Choose your area and your speciality", text: "“Coaching in Dehradun” is very hard. “NDA coaching near Ballupur” is easier. Put both in your page title and your Google listing." },
          { title: "Give every service its own page", text: "One page with ten services is weak for all ten. One clear page for each gives Google something to show." },
          { title: "Show a price, or a starting price", text: "A person who has seen the price and still calls is closer to buying." },
          { title: "Answer quickly", text: "People often write to more than one place. A clear first answer helps, even if you are not the cheapest." },
        ],
      },
      questions: [
        { q: "Do you have an office in Dehradun?", a: "No. Our office is at Haripur Kalan, near Haridwar. We come to Dehradun for shoots with no travel charge, and most other talks happen on a call." },
        { q: "Why choose you over a Dehradun agency?", a: "Choose us if you want the filming, the website and the ads from one small team, and want to talk to the founders. If you need somebody in your office every day, a Dehradun agency suits you better." },
        { q: "Can you take over a website somebody else built?", a: "Usually, yes. We look at it first and tell you if it is cheaper to repair it or to build it again." },
        { q: "Do you run admission campaigns?", a: "We can make the film, the page and the ads. We agree the cost and the dates with you before the season starts." },
        PROMISE,
      ],
    },
  },
];

/** Films. Rishikesh first, because our own films are from here. Add a city when we have filmed two projects there. */
export const VIDEO_CITIES: City[] = [
  {
    path: "/video-production-rishikesh",
    name: "Rishikesh",
    service: "Video production",
    share: "/work/home/raga-on-the-ganges-film.webp",
    seo: {
      title: "Video Production Company in Rishikesh | Sidpin Digital",
      description: "Hotel films, reels, brand films and drone shots in Rishikesh and Tapovan. Watch our films for Raga on the Ganges and A Himalayan Yogi. From ₹6,999.",
    },
    title: "Video production in Rishikesh, from three reels to a full film",
    intro: "We film hotels, teachers, cafes and brands in Rishikesh, Tapovan and beside the Ganga. Watch two of our films first. Then tell us what you would like people to feel about your place.",
    workTitle: "Watch our films",
    work: [["recent-work", "raga-rishikesh"], ["recent-work", "himalayan-yogi"]],
    kindsTitle: "What shall we film?",
    kinds: [
      { title: "A hotel, homestay or retreat", text: "One film of the rooms, the food and the river, and reels from the same day.", label: "Hotel films", href: "/hotel-video-production-rishikesh" },
      { title: "A cafe or a restaurant", text: "One visit of up to 2 hours and three finished reels.", label: "Cafe Reel Pack", href: "/cafe-reels-rishikesh" },
      { title: "A yoga school or a teacher", text: "Real classes, clear words and captions, so students abroad understand you.", label: "Films and social media", href: "/services/social-media-management" },
      { title: "A brand, a product or a story", text: "An idea first, then the shoot, the sound and the colour.", label: "All films and reels", href: "/services/video-production" },
    ],
    own: {
      ask: "I need a film or reels",
      films: true,
      from: 6999,
      prices: [
        { name: "Cafe Reel Pack", price: "₹6,999", text: "One shoot of up to 2 hours and 3 finished reels.", href: "/cafe-reels-rishikesh" },
        { name: "Hotel and homestay films", price: "From ₹18,000", text: "Half a day, up to 5 rooms. One film and 3 reels.", href: "/hotel-video-production-rishikesh" },
        { name: "Brand film or documentary", price: "After we talk", text: "Priced from your idea, in writing, before the shoot.", href: "/services/video-production" },
        { name: "Editing only", price: "After a sample", text: "You send the footage, we send back the finished video.", href: "/services/video-editing" },
      ],
      advice: {
        title: "Ask any film team these four things",
        text: "Us too. The answers tell you more than a showreel.",
        items: [
          { title: "Can I see one full film?", text: "A showreel is the best two seconds of many projects. A full film shows if they can tell a story." },
          { title: "Who comes on the day?", text: "Ask for the names, how many people, and how much room they need around your guests." },
          { title: "What do I get at the end?", text: "How many videos, in which shapes, with captions or without, and how many rounds of changes." },
          { title: "Is the music allowed?", text: "Music without a licence can be muted or taken down on Instagram and YouTube." },
        ],
      },
      questions: [
        { q: "Can you fly a drone here?", a: "Only where it is allowed and safe. Some places near the river need permission, so we check first and promise nothing before that." },
        { q: "Which places do you cover?", a: "Rishikesh, Tapovan, Laxman Jhula, Haridwar and Dehradun, with no travel charge. For places further away, travel and stay are in the quote." },
        { q: "How long does it take?", a: "Reels are ready in a few days. A brand film usually takes 2 to 4 weeks from the idea to the final film." },
        { q: "Do I have to be on camera?", a: "No, but people trust a face. We make it easy, and you approve everything before it goes out." },
        { q: "Can you also post the videos and run ads?", a: "Yes, as separate services. The same team does it, so the film is made for the place where people will see it." },
      ],
    },
  },
];

const haridwar = MARKETING_CITIES[0].own!.advice;

/** The Ardh Kumbh dates were announced by the mela office: 14 January to 20 April 2027. */
export const adviceFor = (city: City, today = new Date()) =>
  city.name === "Haridwar" && city.own && today < KUMBH_ENDS
    ? { ...haridwar, title: "Before the Ardh Kumbh fills the city", text: "It runs from 14 January to 20 April 2027. You can do these four things today, without paying anyone." }
    : city.own?.advice;

/** Every local page we have. */
export const LOCAL_PAGES = [...MARKETING_CITIES, ...CITIES, ...VIDEO_CITIES];

export const getLocalPage = (path: string) => LOCAL_PAGES.find((page) => page.path === path)!;
export const pageName = (page: City) => t("{service} in {name}", { service: t(page.service), name: t(page.name) });

/** The other pages we have for the same city. */
export const samePlace = (page: City) => LOCAL_PAGES.filter((other) => other.name === page.name && other.path !== page.path);

/** Local pages that show this project. */
export const pagesShowing = (slug: string) => LOCAL_PAGES.filter((page) => page.work.some(([, shown]) => shown === slug));

/** Our three cities and what we do in each. Rishikesh comes first. */
export const PLACES: { name: string; text: string; links: { label: string; href: string }[] }[] = [
  {
    name: "Rishikesh",
    text: "Hotels, yoga schools, cafes, rafting and treks, from Tapovan to Muni Ki Reti.",
    links: [
      { label: "Video production", href: "/video-production-rishikesh" },
      { label: "Digital marketing", href: "/digital-marketing-rishikesh" },
      { label: "Website design", href: "/website-design-rishikesh" },
      { label: "Hotel films", href: "/hotel-video-production-rishikesh" },
    ],
  },
  {
    name: "Haridwar",
    text: "Hotels, ashrams, clinics, shops and contractors. Our office is close by, at Haripur Kalan.",
    links: [
      { label: "Digital marketing", href: "/digital-marketing-haridwar" },
      { label: "Website design", href: "/website-design-haridwar" },
      { label: "Google Maps and search", href: "/services/seo" },
      { label: "Films and reels", href: "/services/video-production" },
    ],
  },
  {
    name: "Dehradun",
    text: "Shops, institutes, clinics and brands, from Rajpur Road to Clement Town.",
    links: [
      { label: "Digital marketing", href: "/digital-marketing-dehradun" },
      { label: "Website design", href: "/website-design-dehradun" },
      { label: "Online stores", href: "/services/ecommerce-development" },
      { label: "Google and Meta ads", href: "/services/ppc" },
    ],
  },
];

/** Local pages that belong to a service page. */
export function pagesForService(slug: string) {
  if (/^(web-development|ecommerce-development|ui-ux-design)$/.test(slug)) return CITIES;
  if (/^(social-media-management|social-media-marketing|seo|ppc)$/.test(slug)) return MARKETING_CITIES;
  if (/^(video-production|video-editing)$/.test(slug)) return VIDEO_CITIES;
  return [];
}
