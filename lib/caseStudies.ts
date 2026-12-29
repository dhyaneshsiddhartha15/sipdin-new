/**
 * Case studies: every client project we show, in plain words.
 * Only write what is true and already public for that client. No results without proof, no invented quotes.
 * Pictures live in /public/work/cs. To add a project, add one entry here; the pages, the list and the sitemap follow.
 */

export type Shot = { src: string; w: number; h: number; alt: string; caption?: string };
export type CrmStep = { where: string; title: string; text: string; shot: Shot };
export type WorkGroup = "travel" | "faith" | "shops" | "software";

export type CaseStudy = {
  /** Where the page lives: /case-studies/slug or /recent-work/slug. */
  base: "case-studies" | "recent-work";
  slug: string;
  name: string;
  /** What we did, in a few words. */
  what: string;
  group: WorkGroup;
  title: string;
  intro: string;
  seo: { title: string; description: string };
  /** The client's own colour, used as a soft background behind their pictures. */
  colour: string;
  /** Background of the card when the picture is a logo that must not be cut. */
  tile?: string;
  picture?: Shot;
  film?: { id: string; image: string; alt: string };
  facts?: { value: string; label: string }[];
  need: string;
  made: { title: string; text: string }[];
  phones?: Shot[];
  wide?: Shot[];
  swatches?: { name: string; hex: string }[];
  /** A phone placed over the first picture, and the background behind both. */
  heroPhone?: Shot;
  panel?: string;
  /** How Sidpin CRM runs this website, in three steps. */
  crm?: { title: string; text: string; steps: CrmStep[]; note: string };
  /** Questions people ask the client, and where the answer is now. */
  answers?: { title: string; rows: { ask: string; answer: string }[]; note?: string };
  result?: string;
  /** Words from the client's public Google review. */
  review?: { quote: string; name: string };
  links?: { label: string; href: string }[];
  /** A last step made for this reader. Without it, the page uses the usual one. */
  offer?: { title: string; text: string };
  /** The service that fits a reader who wants the same. */
  service: { label: string; href: string };
};

export const WORK_GROUPS: { key: WorkGroup; title: string }[] = [
  { key: "travel", title: "Travel, hotels and hospitality" },
  { key: "faith", title: "Yoga, faith and community" },
  { key: "shops", title: "Shops, studios and brands" },
  { key: "software", title: "Apps and business software" },
];

const pic = (name: string, w: number, h: number, alt: string): Shot => ({ src: `/work/cs/${name}.webp`, w, h, alt });

/** The real app with a sample shelter, so no client's private records are shown. */
const app = (name: string, h: number, alt: string): Shot => ({ src: `/ngo/${name}.webp`, w: 560, h, alt });

export const SHELTER_STEPS: CrmStep[] = [
  {
    where: "In the app",
    title: "Write two lines",
    text: "Choose the animal, say how it is today and add a photo. Add the bill if there is one.",
    shot: app("ngo-step-1", 1212, "Sidpin CRM on a phone: a new update for a dog called Bhura, marked as recovering, with the words Put his foot down today for the first time"),
  },
  {
    where: "On the website",
    title: "The page changes",
    text: "The animal's status, its diary and the money still needed are up to date within a minute.",
    shot: app("ngo-step-2", 1212, "The same dog's page on a shelter website, now marked as recovering, with the money raised so far and a button to help"),
  },
  {
    where: "Back in the app",
    title: "Check the donation",
    text: "The donor pays the shelter's own UPI ID. See it in your bank, then tap Money received. The receipt and thank-you are ready.",
    shot: app("ngo-step-3", 1212, "A donation in Sidpin CRM waiting to be checked, with a button that says Money received"),
  },
];

const WEBSITE = { label: "Websites: plans and prices", href: "/services/web-development" };
const STORE = { label: "Online stores: plans and prices", href: "/services/ecommerce-development" };
const APP = { label: "Apps and custom software", href: "/services/app-development" };
const FILMS = { label: "Films, reels and photos", href: "/services/video-production" };
const SOCIAL = { label: "Social media, managed for you", href: "/services/social-media-management" };
const BRAND = { label: "Design and branding", href: "/services/graphic-designing" };

const CASE_STUDIES: CaseStudy[] = [
  {
    base: "case-studies",
    slug: "panchbhoot-yatra-travel-website",
    name: "Panchbhoot Yatra",
    what: "Travel website with trip planner",
    group: "travel",
    title: "A travel website where pilgrims plan the whole yatra",
    intro: "Panchbhoot Yatra, near Rishikesh, takes people to Char Dham, Kumbh and across Uttarakhand. We built the website they plan and book from.",
    seo: {
      title: "Panchbhoot Yatra: travel website with trip planner | Sidpin Digital",
      description: "How we built panchbhootyatra.com for a yatra company near Rishikesh: 31 packages, a trip planner with a route map, customer login and one list for every enquiry.",
    },
    colour: "#A13424",
    picture: pic("yatra-1", 1280, 720, "Panchbhoot Yatra home page with the words Find your next yatra and a trip search"),
    facts: [
      { value: "31", label: "packages to search and compare" },
      { value: "2", label: "languages for travel guides: English and Hindi" },
      { value: "9", label: "currencies to see prices in" },
    ],
    need: "People planning a yatra have many questions: which dhams, how many days, what it costs, when the temples open. They want those answers before they talk to anyone.",
    made: [
      { title: "A trip planner", text: "Choose the dhams, the starting city and the comfort level. The route map, the number of days and a starting price change as you choose." },
      { title: "Clear packages", text: "Each package shows the days, the price, what is included and what is not. Visitors can compare three side by side." },
      { title: "Temple dates and weather", text: "A live board shows which temples are open, the opening dates and the mountain weather." },
      { title: "One list for every enquiry", text: "Plans, bookings and questions from the website all land in one place, so the team knows whom to call back." },
    ],
    phones: [
      pic("yatra-m1", 560, 1212, "Trip planner on a phone, asking which dhams to visit"),
      pic("yatra-m2", 560, 1212, "Route map of a yatra on a phone, with a form to send the plan"),
      pic("yatra-m3", 560, 1212, "Haridwar Kumbh Mela 2027 page on a phone, with a countdown to the first snan"),
    ],
    wide: [pic("yatra-2", 1600, 956, "The trip planner on a computer: chosen dhams, number of days and a starting estimate")],
    result: "The website is live, and we keep adding travel guides and Kumbh 2027 pages so more pilgrims can find it on Google.",
    links: [{ label: "Visit panchbhootyatra.com", href: "https://panchbhootyatra.com" }],
    service: WEBSITE,
  },
  {
    base: "case-studies",
    slug: "dohabus-qatar-tourism-platform",
    name: "Dohabus, Qatar",
    what: "Tour website with online booking",
    group: "travel",
    title: "One website for every tour in Doha",
    intro: "Dohabus has run sightseeing buses in Qatar since 2013. We built the website where visitors find a tour and book it.",
    seo: {
      title: "Dohabus Qatar: tour website with online booking | Sidpin Digital",
      description: "How we designed and built the Dohabus website in Qatar: city tours, desert safaris and transfers in one place, with online booking that works on a phone.",
    },
    colour: "#F4C400",
    picture: pic("dohabus-1", 1280, 575, "Dohabus home page with yellow safari buses in the desert"),
    facts: [
      { value: "2013", label: "the year Dohabus started" },
      { value: "9", label: "languages for the audio guide on tours" },
      { value: "7", label: "kinds of tours and transport, in one place" },
    ],
    need: "Dohabus was well known on the street and on travel portals, but it had no single website of its own. Visitors could not see all the tours together, and most of them were searching on a phone during their trip.",
    made: [
      { title: "All tours in one place", text: "Hop-on hop-off buses, desert safaris, city tours, cruises, airport transfers and private transport, sorted clearly." },
      { title: "Booking on the website", text: "Visitors choose a tour, see the price and book it without calling." },
      { title: "Made for the phone first", text: "Large buttons and short pages, for people who book during their trip." },
      { title: "Ready for Google", text: "Each tour has its own page, so people searching for that tour can find it." },
    ],
    phones: [
      pic("dohabus-m1", 347, 752, "Dohabus home page on a phone"),
      pic("dohabus-m2", 347, 752, "List of Dohabus tours on a phone"),
      pic("dohabus-m3", 342, 741, "A Doha city tour with its price on a phone"),
    ],
    wide: [pic("dohabus-2", 1280, 575, "Tour categories on the Dohabus website: desert, sea and cultural tours")],
    result: "Dohabus now has its own place to sell tours, next to the travel portals it already uses.",
    links: [
      { label: "Visit dohabus.com", href: "https://dohabus.com" },
      { label: "Tour websites in Qatar", href: "/qatar/tourism-website-development" },
    ],
    service: WEBSITE,
  },
  {
    base: "recent-work",
    slug: "raga-rishikesh",
    name: "Raga on the Ganges",
    what: "Film and social media for a riverside resort",
    group: "travel",
    title: "Showing a riverside resort the way it feels",
    intro: "Raga on the Ganges sits beside the river near Rishikesh. We film it, and we look after its Instagram, Facebook and YouTube.",
    seo: {
      title: "Raga on the Ganges, Rishikesh: resort film and social media | Sidpin Digital",
      description: "The film and social media work we do for Raga on the Ganges, a riverside resort near Rishikesh.",
    },
    colour: "#3E7A5A",
    film: { id: "5jEn7CBPMf0", image: "/work/home/raga-on-the-ganges-film.webp", alt: "The Ganga running through a valley near Rishikesh" },
    need: "Guests choose a resort before they have seen it. Room photos alone don't show the sound of the river, the mornings or the walk down to the water.",
    made: [
      { title: "The resort film", text: "A film of the resort and the river, on YouTube for guests to see before they book." },
      { title: "Reels and posts", text: "Short pieces for Instagram and Facebook, each about one reason to stay." },
      { title: "One look", text: "The same colours, words and pace everywhere, so the page feels like the place." },
    ],
    wide: [{ src: "/work/home/raga-steps.webp", w: 960, h: 540, alt: "Steps leading down to the Ganga at Raga on the Ganges" }],
    links: [
      { label: "See their Instagram", href: "https://www.instagram.com/ragarishikesh" },
      { label: "Hotel and resort films", href: "/hotel-video-production-rishikesh" },
    ],
    service: FILMS,
  },
  {
    base: "case-studies",
    slug: "ritm-hospitality-institute-website",
    name: "RITM, Dehradun",
    what: "Institute website in English and Hindi",
    group: "travel",
    title: "A hospitality institute that parents can trust at first look",
    intro: "RITM in Dehradun trains chefs, baristas and hotel staff. We built a website that explains six courses to students and their parents.",
    seo: {
      title: "RITM Dehradun: hospitality institute website | Sidpin Digital",
      description: "How we built the RITM website in Dehradun on a modest budget: six courses that are easy to compare, English and Hindi, and WhatsApp enquiries.",
    },
    colour: "#0E8A80",
    picture: pic("ritm-1", 1600, 802, "RITM home page with the words Hospitality is your career"),
    facts: [
      { value: "6", label: "courses, from 45 days to 18 months" },
      { value: "2", label: "languages: English and Hindi" },
    ],
    need: "RITM had a modest budget and little time, and it competes with much bigger institutes. Six different courses had to be easy to compare, for students and for parents who read Hindi.",
    made: [
      { title: "Courses side by side", text: "Every course shows how long it takes, who can join and where it can lead, in the same order." },
      { title: "English and Hindi", text: "One tap changes the language, so parents can read it too." },
      { title: "Enquiries on WhatsApp", text: "A call or a WhatsApp message is always one tap away." },
      { title: "A careful look, without a costly shoot", text: "We chose and edited the photos they already had, so the page feels professional within the budget." },
    ],
    wide: [pic("ritm-2", 1280, 579, "The Hindi version of the RITM website")],
    result: "Students and parents can now compare all six courses in their own language and ask a question in one tap.",
    service: WEBSITE,
  },
  {
    base: "recent-work",
    slug: "himalayan-yogi",
    name: "A Himalayan Yogi",
    what: "Films, reels and posters for a spiritual teacher",
    group: "faith",
    title: "Quiet films for a teacher from the Himalayas",
    intro: "Shri Advait Yogbhushan Ji teaches yoga and meditation in Rishikesh. We film his teaching and make the reels and posters for his page.",
    seo: {
      title: "A Himalayan Yogi: films for a spiritual teacher in Rishikesh | Sidpin Digital",
      description: "Films, reels and posters we make for A Himalayan Yogi, a yoga and meditation teacher in Rishikesh.",
    },
    colour: "#C98A3A",
    film: { id: "saw0uWa_2zE", image: "/clients/a-himalayan-yogi.webp", alt: "A Himalayan Yogi seated beside the Ganga at sunset, with the title Omkar Initiation" },
    need: "His teaching is calm and slow, and most of the internet is loud. The films had to hold attention without shouting, and without losing the meaning.",
    made: [
      { title: "Films", text: "Longer films of his teaching, beside the Ganga and around Rishikesh." },
      { title: "Reels", text: "One thought in each reel. The words, the pictures and the music all carry the same feeling." },
      { title: "Posters", text: "Covers and posters for initiations and talks, in one quiet style." },
    ],
    links: [
      { label: "See his Instagram", href: "https://www.instagram.com/ahimalayanyogi" },
      { label: "See his YouTube", href: "https://youtube.com/@advaityogbhushan" },
    ],
    service: FILMS,
  },
  {
    base: "case-studies",
    slug: "rescue-by-anuj-animal-rescue-website",
    name: "Rescue by Anuj",
    what: "Animal rescue website, run from Sidpin CRM",
    group: "faith",
    title: "Every rescued animal has its own page, run from one phone",
    intro: "Anuj rescues injured street animals in Rishikesh. We designed his website and connected it to Sidpin CRM, so a photo and two lines become the animal's page.",
    seo: {
      title: "Rescue by Anuj, Rishikesh: website and CRM for an animal rescuer | Sidpin Digital",
      description: "How we built rescuebyanuj.org for an animal rescuer in Rishikesh and connected it to Sidpin CRM: a page and diary for each animal, donations and rescue reports.",
    },
    colour: "#FFB73A",
    panel: "linear-gradient(160deg,#FFD471 0%,#FFB73A 100%)",
    picture: { src: "/work/rescue/home.webp", w: 1600, h: 956, alt: "Rescue by Anuj home page: Anuj holding a dog in front of green hills, with the words He stops" },
    heroPhone: { src: "/work/rescue/m-animal.webp", w: 560, h: 1212, alt: "The page of a rescued dog on a phone, with its number RBA-004 and the word Released" },
    facts: [
      { value: "13", label: "animals with a page of their own in the first week" },
      { value: "₹21", label: "looks after one dog for a day, and the home page shows it" },
      { value: "1 minute", label: "from an update on the phone to the website" },
    ],
    need: "People want to help, but they ask fair questions. Which animal? What happened to it? Where does the money go? A social media page can't answer that for every animal.",
    made: [
      { title: "A page for each animal", text: "Each animal has a number on a brass tag, photos, a medical record and a diary, from the rescue to the day it is well." },
      { title: "Giving you can picture", text: "Move the slider and the dogs light up: this is how many your amount looks after for a day. You can also give to one animal." },
      { title: "Report an injured animal", text: "A short form with a photo and the place, and first aid to give until help comes." },
      { title: "Help without money", text: "Adopt, give a few hours, or send blankets and supplies." },
      { title: "An open book", text: "A page for bills and donations, with a photo of each bill, as they are recorded." },
    ],
    crm: {
      title: "Sidpin CRM runs the website",
      text: "There is no website editor to learn and no developer to call. What Anuj adds goes into one app on the phone, and the website reads it from there.",
      steps: SHELTER_STEPS,
      note: "This is the real app, shown with a sample shelter. Anuj's own records stay private: phone numbers, emails and PAN never go to the website.",
    },
    answers: {
      title: "What this takes off his hands",
      rows: [
        { ask: "How is that dog now?", answer: "The dog's own page says it, with its status and diary. Anuj sends one link." },
        { ask: "Where does my money go?", answer: "The page shows what an amount covers. Bills and donations go into the open book." },
        { ask: "There is an injured dog here.", answer: "The form asks for the photo and the place at once, and the report arrives in the app with a phone number and a map link." },
        { ask: "Can I adopt, or come and help?", answer: "Everyone who asks is in one list, with who has replied and what comes next." },
      ],
      note: "The website is new, from December 2026. We will write about donations here when there are real numbers.",
    },
    phones: [
      { src: "/work/rescue/m-home.webp", w: 560, h: 1212, alt: "Rescue by Anuj home page on a phone" },
      { src: "/work/rescue/m-donate.webp", w: 560, h: 1212, alt: "The donation page on a phone, asking where you are giving from" },
      { src: "/work/rescue/m-report.webp", w: 560, h: 1212, alt: "The page to report an injured animal, on a phone" },
    ],
    wide: [
      { src: "/work/rescue/yard.webp", w: 1500, h: 1125, alt: "A yard full of small dogs. 28 of them are lit up for a gift of 600 rupees", caption: "₹600 looks after 28 dogs for a day. Move the slider and more of them light up." },
      { src: "/work/rescue/steps.webp", w: 1500, h: 771, alt: "Four small scenes: you send the place, Anuj treats it, it gets a number, it finds its place", caption: "From the street to safety, in four steps anyone understands." },
      { src: "/work/rescue/animal.webp", w: 1500, h: 896, alt: "The page of a rescued dog with Anuj, a brass tag, four steps from rescue to release and its medical record", caption: "RBA-004, found with a bad wound. Well again after 25 days." },
    ],
    links: [{ label: "Visit rescuebyanuj.org", href: "https://rescuebyanuj.org" }],
    offer: { title: "Do you run a shelter or an NGO too?", text: "Send us your Instagram or website. We look at it the way a donor would and tell you what is missing. That check is free." },
    service: { label: "Websites for NGOs and shelters", href: "/ngo-website-design" },
  },
  {
    base: "case-studies",
    slug: "akhil-bhartiya-shri-shyam-akhada-parishad",
    name: "Shri Shyam Akhada Parishad",
    what: "Website for a spiritual trust",
    group: "faith",
    title: "A calm home online for a trust and its five ashrams",
    intro: "Akhil Bhartiya Shri Shyam Akhada Parishad is a spiritual and service organisation based in Haridwar. We designed and built its website.",
    seo: {
      title: "Shri Shyam Akhada Parishad, Haridwar: website for a spiritual trust | Sidpin Digital",
      description: "How we designed and built the website of a spiritual trust in Haridwar: its story, five ashrams, service work, gallery and events in one place.",
    },
    colour: "#C2410C",
    picture: pic("shyam-1", 1600, 760, "Shri Shyam Akhada Parishad home page at sunset, with the words Haare Ka Sahara, Baba Shyam Hamara"),
    facts: [
      { value: "5", label: "ashrams in three states" },
      { value: "8", label: "sections, one for each question a devotee asks" },
    ],
    need: "The trust has ashrams in Haryana, Uttar Pradesh and Uttarakhand. Devotees needed one place to learn about the ashrams, the story of Khatu Shyam Baba and the service work.",
    made: [
      { title: "The five ashrams", text: "Each ashram has its own place on the website, with its name, location and an introduction." },
      { title: "The story", text: "The story of Lord Barbarik and Khatu Shyam Baba, told in simple words." },
      { title: "Service work", text: "Langar, care for cows, education and health, shown clearly." },
      { title: "Room to grow", text: "Gallery and events pages the trust can keep adding to." },
    ],
    phones: [
      pic("shyam-m1", 380, 823, "Home page of the trust on a phone"),
      pic("shyam-m2", 383, 830, "Page about the five ashrams on a phone"),
      pic("shyam-m3", 387, 832, "Photo gallery of the trust on a phone"),
    ],
    wide: [pic("shyam-2", 1600, 756, "The ashrams listed on the trust's website")],
    service: WEBSITE,
  },
  {
    base: "case-studies",
    slug: "ag-fitness-gym-website",
    name: "AG Fitness",
    what: "Gym website and social media",
    group: "faith",
    title: "A gym website with one job: book the free trial",
    intro: "Most people want to try a gym before they join. We built the AG Fitness website around that, and we look after its social media.",
    seo: {
      title: "AG Fitness: gym website and social media | Sidpin Digital",
      description: "How we built the AG Fitness website around one step, the free trial, with programs, facilities, a tour of the gym and WhatsApp.",
    },
    colour: "#F5B301",
    picture: pic("ag-1", 1600, 740, "AG Fitness home page with the words Your strongest version starts here and a Book Free Trial button"),
    need: "Many people look at a gym online and never walk in. They don't know what it looks like inside, what it offers or whom to ask.",
    made: [
      { title: "The free trial first", text: "The first screen asks for one thing: book a free trial, or chat on WhatsApp." },
      { title: "A look inside", text: "Programs, facilities and a tour of the gym, so the first visit feels familiar." },
      { title: "Competitions", text: "A place for events and competitions, which bring members and their friends together." },
      { title: "Social media", text: "Posts and reels that show the gym between visits to the website." },
    ],
    service: WEBSITE,
  },
  {
    base: "recent-work",
    slug: "panchbhoot-yog",
    name: "Panchbhoot Yog",
    what: "Social media for a yoga brand",
    group: "faith",
    title: "Old yoga, explained for today",
    intro: "Panchbhoot Yog teaches yoga through the five elements. We plan and make its posts, reels and videos.",
    seo: {
      title: "Panchbhoot Yog: social media for a yoga brand | Sidpin Digital",
      description: "The Instagram, Facebook and YouTube work we do for Panchbhoot Yog, a yoga brand built on the five elements.",
    },
    colour: "#7C5CBF",
    need: "The five elements are a deep subject. On social media, people give a post two seconds.",
    made: [
      { title: "One idea in each post", text: "One element, one practice or one question at a time, in words a beginner understands." },
      { title: "Reels and videos", text: "Short practices for Instagram and Facebook, and videos for YouTube." },
      { title: "A steady rhythm", text: "Posts planned ahead, so the page stays active even in busy weeks." },
    ],
    links: [
      { label: "See their Instagram", href: "https://www.instagram.com/panchbhootyog" },
      { label: "See their YouTube", href: "https://youtube.com/@panchbhootyog" },
    ],
    service: SOCIAL,
  },
  {
    base: "recent-work",
    slug: "hith-yoga",
    name: "Hith Yoga",
    what: "Social media for a yoga studio",
    group: "faith",
    title: "Making yoga part of an ordinary day",
    intro: "Hith Yoga is a modern yoga studio. We make reels and posts for people who want to practise a little every day.",
    seo: {
      title: "Hith Yoga: social media for a yoga studio | Sidpin Digital",
      description: "The reels and posts we make for Hith Yoga, a modern yoga studio, for people who want yoga to be part of every day.",
    },
    colour: "#2B8AA0",
    need: "Good teaching is quiet. People only notice it when they see it often, and a quiet page can look like a closed studio.",
    made: [
      { title: "Short lessons", text: "Reels that teach one posture or one breath, so a follower learns something each time." },
      { title: "Regular posting", text: "Posts planned and prepared before they are needed." },
      { title: "Simple words", text: "Captions that a beginner can follow, with a clear way to join a class." },
    ],
    links: [{ label: "See their Instagram", href: "https://www.instagram.com/hithyoga" }],
    service: SOCIAL,
  },
  {
    base: "case-studies",
    slug: "rudradharma-spiritual-ecommerce",
    name: "Rudradharma",
    what: "Online store, product photos and ads",
    group: "shops",
    title: "A Rudraksha shop from 1953, now open online",
    intro: "Rudradharma sold Nepali Rudraksha from one shop for 70 years. We built the online store, photographed the beads and ran the ads.",
    seo: {
      title: "Rudradharma: online store, product photos and ads | Sidpin Digital",
      description: "How we took a Rudraksha shop from 1953 online: a Shopify store with 500+ products, photos of every bead and Meta ads with a 10 to 12 times return.",
    },
    colour: "#E08A34",
    picture: pic("rudradharma-1", 1600, 876, "The Rudradharma online store on a laptop and a phone, with Rudraksha beads around them"),
    facts: [
      { value: "500+", label: "products in the store" },
      { value: "10–12×", label: "return on Meta ads" },
      { value: "₹500", label: "a day on ads, roughly" },
    ],
    need: "The shop had decades of trust, but no website, no good product photos and no way to sell online. And people who buy a bead online worry that it is fake.",
    made: [
      { title: "The store", text: "A Shopify store with 500+ products and online payment, opened for Diwali 2024." },
      { title: "A photo of each bead", text: "Every bead is photographed from two or three sides, with its real size and weight. You receive the one you see." },
      { title: "The ads", text: "Facebook and Instagram ads on a small daily budget, tracked up to the enquiry and the order." },
      { title: "Words people search for", text: "Each product page explains the bead simply, so Google can show it." },
    ],
    phones: [
      pic("rudradharma-m1", 356, 734, "Product categories in the Rudradharma store on a phone"),
      pic("rudradharma-m2", 359, 737, "Rudraksha beads with size and weight on a phone"),
      pic("rudradharma-m3", 357, 735, "Bead list with prices and a WhatsApp help button on a phone"),
    ],
    result: "The ads brought back about 10 to 12 times what was spent on them. The shop now sells to people who have never visited it.",
    service: STORE,
  },
  {
    base: "case-studies",
    slug: "camera-market-dehradun-photography-e-commerce",
    name: "Camera Market Dehradun",
    what: "Online store and social media",
    group: "shops",
    title: "A local camera shop, open day and night",
    intro: "Camera Market Dehradun has sold cameras for more than seven years. We put the shop online and look after its social media.",
    seo: {
      title: "Camera Market Dehradun: online camera store | Sidpin Digital",
      description: "How we built an online store for a camera shop in Dehradun: new and pre-owned cameras, lenses, lights and accessories that are easy to find and buy.",
    },
    colour: "#F59E0B",
    picture: pic("camera-1", 1280, 578, "Camera Market Dehradun home page with product categories and a tripod offer"),
    need: "A camera is a big purchase. People want to compare models, check the price and be sure of the seller. A shop can answer that in person, but only for people who are near it and only while it is open.",
    made: [
      { title: "Easy to find", text: "Cameras, lenses, drones, gimbals, lights and bags, each one tap from the home page." },
      { title: "Details that help you choose", text: "Photos, price, stock and what the product is good for, on every page." },
      { title: "New and pre-owned", text: "A separate place for used equipment, for people who want a better camera for less." },
      { title: "Reels and posts", text: "New products and offers for photographers in and around Dehradun." },
    ],
    phones: [
      pic("camera-m1", 347, 752, "Camera Market Dehradun home page on a phone"),
      pic("camera-m2", 342, 741, "Action cameras in the store on a phone"),
      pic("camera-m3", 342, 741, "A gimbal with its price on a phone"),
    ],
    wide: [pic("camera-2", 1280, 579, "The lenses page of the store on a computer")],
    review: { quote: "Their team has handled everything professionally.", name: "Camera Market Dehradun, on Google" },
    links: [{ label: "See their Instagram", href: "https://www.instagram.com/cameramarketdehradun" }],
    service: STORE,
  },
  {
    base: "case-studies",
    slug: "trimurti-photography-wedding-website",
    name: "Trimurti Photography",
    what: "Logo, brand and wedding website",
    group: "shops",
    title: "A wedding studio's work, ready for couples anywhere",
    intro: "Trimurti Photography has covered weddings in Haridwar since 2004. We made the logo and brand, and a website for couples in India and abroad.",
    seo: {
      title: "Trimurti Photography, Haridwar: logo and wedding website | Sidpin Digital",
      description: "How we built the brand and website of a wedding studio in Haridwar: portfolio, films, saved favourites and calls booked in the couple's own time zone.",
    },
    colour: "#B03A5B",
    picture: pic("trimurti-1", 1280, 720, "A pink bridal lehenga hanging under flowers, with the Trimurti logo"),
    facts: [
      { value: "2004", label: "the year the studio started" },
      { value: "63", label: "photos in the portfolio" },
      { value: "7", label: "kinds of moments to look through, from rituals to details" },
    ],
    need: "The studio has more than twenty years of weddings to show. Couples who live abroad cannot visit it, and finding a time to talk across time zones is hard.",
    made: [
      { title: "Logo and brand", text: "A name that carries the shape of Devanagari letters, with its own colours and fonts." },
      { title: "A portfolio you can save from", text: "Couples tap a heart on the photos they love. The studio sees the taste before the first call." },
      { title: "Calls in your own time", text: "Pick a day and time where you live. The website shows the same time in India." },
      { title: "Films and real weddings", text: "Full stories of real weddings with their films, not only the best single photos." },
    ],
    phones: [
      pic("trimurti-m1", 560, 1212, "Wedding details in the Trimurti portfolio on a phone"),
      pic("trimurti-m2", 560, 1212, "Choosing a day and time for a call on a phone"),
    ],
    wide: [pic("trimurti-2", 1600, 956, "The portfolio page for wedding details, with a bride's bangles and hands")],
    links: [{ label: "See their Instagram", href: "https://www.instagram.com/trimurti._photography/" }],
    service: WEBSITE,
  },
  {
    base: "case-studies",
    slug: "rishikesh-pottery-studio-brand",
    name: "Rishikesh Pottery Studio",
    what: "Brand guide and Instagram",
    group: "shops",
    title: "Giving a pottery studio one look, made from clay",
    intro: "Rishikesh Pottery Studio in Tapovan teaches people to work with clay. We wrote its brand guide, and we make its Instagram and posters.",
    seo: {
      title: "Rishikesh Pottery Studio: brand guide and Instagram | Sidpin Digital",
      description: "The brand guide, colours, posters and Instagram work we do for a pottery studio in Tapovan, Rishikesh.",
    },
    colour: "#C45F56",
    picture: pic("pottery-1", 1400, 1152, "Two people shaping clay together on a potter's wheel"),
    need: "The studio already had a logo people knew. It needed the same care for everything around it: posters, posts and highlights.",
    made: [
      { title: "The logo stays", text: "We kept the round terracotta logo and built everything else around it." },
      { title: "A brand guide", text: "Colours, fonts and photo style in one document, so anyone can make something that fits." },
      { title: "Instagram", text: "Profile, highlight icons, posts and reels in the same warm look." },
      { title: "Workshops and openings", text: "Posters and launch material for workshops and the new studio in Upper Tapovan." },
    ],
    swatches: [
      { name: "Terracotta", hex: "#C45F56" },
      { name: "Clay cream", hex: "#F3E9DB" },
      { name: "Earth brown", hex: "#8A5945" },
      { name: "Sand beige", hex: "#D5B99A" },
      { name: "Charcoal", hex: "#34302C" },
    ],
    links: [{ label: "See their Instagram", href: "https://www.instagram.com/rishikesh_pottery_studio" }],
    service: BRAND,
  },
  {
    base: "case-studies",
    slug: "dharohar-dhaagon-ki-brand-identity",
    name: "Dharohar Dhaagon Ki",
    what: "Logo and brand for a clothing boutique",
    group: "shops",
    title: "One letter, a needle and a thread",
    intro: "Dharohar Dhaagon Ki (धरोहर धागों की) means “heritage of threads”. We gave this women's clothing boutique its logo, colours and signs in one week.",
    seo: {
      title: "Dharohar Dhaagon Ki: logo and brand for a boutique | Sidpin Digital",
      description: "How we designed the logo, colours, labels and shop sign of a women's clothing boutique in one week, from the Hindi letter ध.",
    },
    colour: "#B58350",
    tile: "#F7EBDD",
    picture: pic("dharohar-1", 1254, 1344, "The Dharohar Dhaagon Ki logo: the Hindi letter dha with a needle, a thread and a fold of cloth"),
    facts: [
      { value: "1 week", label: "from the first talk to the final files" },
      { value: "2", label: "rounds of changes" },
    ],
    need: "The boutique sells handmade ethnic wear. It wanted a mark that feels Indian and premium, and that still reads well on a small cloth label.",
    made: [
      { title: "The logo", text: "The letter ध, the first sound of the name, with a needle, a thread and a fold of cloth drawn into it." },
      { title: "The colours", text: "Deep olive, brass and ivory, taken from cloth and old metal." },
      { title: "Labels, bags and the shop sign", text: "We tested the mark on everything a customer touches before we finished it." },
    ],
    wide: [
      pic("dharohar-2", 1600, 859, "The first sketch of the letter beside the finished logo"),
      pic("dharohar-3", 1370, 1470, "The logo on cloth labels, a card, a shopping bag and the shop front"),
    ],
    result: "The boutique uses the logo on its shop sign and inside the store.",
    service: BRAND,
  },
  {
    base: "case-studies",
    slug: "anvi-partners-landing-page",
    name: "Anvi Partners",
    what: "One-page website for a marketing firm",
    group: "shops",
    title: "One page that leads to one free call",
    intro: "Anvi Partners helps businesses with ads and tracking. We built a single page that explains the work and books a free 15-minute check.",
    seo: {
      title: "Anvi Partners: one-page website | Sidpin Digital",
      description: "How we built a one-page website for Anvi Partners in WordPress, made to explain the service quickly and book a free 15-minute check.",
    },
    colour: "#6D5AE6",
    picture: pic("anvi-1", 1600, 753, "Anvi Partners home page with the words More than campaigns"),
    need: "Visitors decide in seconds. The page had to say what the firm does, prove it and ask for one small step.",
    made: [
      { title: "One clear order", text: "What they do, how they work, past work, then the form. Nothing else to click." },
      { title: "One step to ask for", text: "Every button leads to the same free 15-minute check." },
      { title: "Easy to change", text: "Built in WordPress, so their own team can edit the words." },
    ],
    service: WEBSITE,
  },
  {
    base: "case-studies",
    slug: "cro-fragrance-beauty-retailer",
    name: "Online perfume and beauty store",
    what: "Five changes that make buying easier",
    group: "shops",
    title: "Five small changes to a busy online store",
    intro: "A large online perfume and beauty store sold well, but shoppers had to work too hard. We changed five things without rebuilding the store.",
    seo: {
      title: "Online store improvements for a perfume and beauty store | Sidpin Digital",
      description: "Five changes we made to an online perfume and beauty store so shoppers can compare, choose and pay with less effort.",
    },
    colour: "#D6336C",
    need: "Hundreds of brands and thousands of products look alike. Shoppers had to open each product to see its price, and offers were easy to miss. We don't name this client here.",
    made: [
      { title: "Price on the list", text: "The price range and the discount show before you open a product." },
      { title: "Compare without leaving", text: "Size, price and options can be seen on the list itself." },
      { title: "Brands with pictures", text: "Product photos took the place of plain text names on the home page." },
      { title: "Offers in the cart", text: "Useful offers appear where people decide, including small items that complete free delivery." },
      { title: "More than one offer at a time", text: "The home page shows several current offers together." },
    ],
    service: STORE,
  },
  {
    base: "case-studies",
    slug: "wafeeq-inclusive-digital-learning",
    name: "Wafeeq",
    what: "Sign language learning platform",
    group: "software",
    title: "A school for sign language, in your pocket",
    intro: "Wafeeq teaches sign language online, in Arabic and English. We built the website, the app and the dashboards behind it.",
    seo: {
      title: "Wafeeq: sign language learning platform and app | Sidpin Digital",
      description: "How we built Wafeeq, an online academy for sign language: lessons, live classes, booking, payments and certificates. Best Digital Experience, Qatar Digital Business Award 2025.",
    },
    colour: "#7C5CE0",
    picture: pic("wafeeq-1", 1600, 761, "Wafeeq home page with the words Learn sign languages, connect without limits"),
    facts: [
      { value: "227", label: "screens designed and built" },
      { value: "2", label: "languages, with Arabic read from right to left" },
      { value: "4", label: "kinds of users: learners, teachers, companies and the Wafeeq team" },
    ],
    need: "Most online courses are made for people who hear. Captions help, but for many Deaf learners sign language is the first language, not written text. And nobody tells you when your sign is wrong.",
    made: [
      { title: "Lessons and live classes", text: "Learners sign in, follow recorded courses at their own pace, or book an hour with a teacher." },
      { title: "Payments", text: "Courses and classes are paid online. Teachers see what they earned and ask for their money there." },
      { title: "Certificates people can check", text: "After the quizzes, each certificate has its own link and QR code, so an employer can see that it is real." },
      { title: "Training for companies", text: "A company gets a proper invoice in English or Arabic and pays with a link, without making an account." },
      { title: "A sign dictionary", text: "Search a sign by letter, by subject or by country, and watch it." },
      { title: "Practice with the camera", text: "Make the sign and get a score. The check runs on the learner's own device, and the video is never uploaded." },
      { title: "A screen for each person", text: "Learners see their progress, and teachers see their classes. The Wafeeq team approves courses, payments and teachers from one place." },
    ],
    phones: [
      pic("wafeeq-m1", 560, 1213, "Wafeeq app home screen with lessons and progress"),
      pic("wafeeq-m2", 560, 1213, "Sign dictionary in the Wafeeq app"),
      pic("wafeeq-m3", 560, 1213, "The A to Z of signs in the Wafeeq app"),
    ],
    wide: [pic("wafeeq-2", 1600, 753, "Camera practice in the Wafeeq dashboard on a computer")],
    result: "Wafeeq won Best Digital Experience at the Qatar Digital Business Award 2025.",
    links: [
      { label: "Visit wafeeq.com", href: "https://wafeeq.com" },
      { label: "See the list of winners", href: "https://qna.org.qa/en/News-Area/News/2025-10/22/mcit-announces-winners-of-9th-edition-of-qatar-digital-business-award-2025" },
    ],
    offer: { title: "Do you teach? Have an academy under your own name", text: "Your teachers, your courses and your brand, with lessons, live classes, booking, payments and certificates. Tell us what you teach." },
    service: APP,
  },
  {
    base: "case-studies",
    slug: "solbit-crm-ai-business-os",
    name: "SOLBiT CRM",
    what: "Software for sales, messages and follow-ups",
    group: "software",
    title: "One screen for leads, messages and bills",
    intro: "SOLBiT is for companies that lose customers between WhatsApp, email and spreadsheets. We designed and built it, first for businesses in Qatar.",
    seo: {
      title: "SOLBiT CRM: business software we designed and built | Sidpin Digital",
      description: "How we designed and built SOLBiT CRM: one inbox for WhatsApp, Instagram and email, lead scoring, automatic follow-ups, invoices and nine kinds of business.",
    },
    colour: "#0D9488",
    picture: pic("solbit-1", 1600, 756, "SOLBiT website with the words Your business runs on six disconnected apps, SOLBiT runs it on one"),
    facts: [
      { value: "9", label: "kinds of business it adapts to" },
      { value: "5", label: "message channels in one inbox" },
      { value: "40+", label: "other tools it can connect to" },
    ],
    need: "Leads came from WhatsApp, Instagram, email and walk-ins, and nobody saw them all. Follow-ups happened late, and every report was made by hand.",
    made: [
      { title: "One inbox", text: "WhatsApp, Instagram, Messenger, email and website chat, all in one list." },
      { title: "The right lead first", text: "Each lead gets a score, so the team knows whom to call now." },
      { title: "Work that does itself", text: "Reminders, replies and next steps start on their own when something happens." },
      { title: "It speaks your trade", text: "The screens change for real estate, car dealers, restaurants, clinics and more." },
    ],
    phones: [
      pic("solbit-m1", 379, 821, "SOLBiT website on a phone"),
      pic("solbit-m2", 383, 829, "What SOLBiT does, on a phone"),
      pic("solbit-m3", 379, 821, "Tools that connect to SOLBiT, on a phone"),
    ],
    wide: [pic("solbit-2", 1600, 756, "The list of SOLBiT modules on a computer")],
    links: [{ label: "Visit solbitcrm.com", href: "https://solbitcrm.com" }],
    service: { label: "CRM for your business", href: "/services/crm-solutions" },
  },
];

export const workPath = (study: CaseStudy) => `/${study.base}/${study.slug}`;

export function getAllCaseStudies(): CaseStudy[] {
  return CASE_STUDIES;
}

export function getCaseStudy(base: CaseStudy["base"], slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.base === base && study.slug === slug);
}

/** Two or three other projects: the same kind of business first. */
export function moreWork(study: CaseStudy, count = 3): CaseStudy[] {
  const others = CASE_STUDIES.filter((other) => other !== study && (other.picture || other.film));
  return [...others.filter((other) => other.group === study.group), ...others.filter((other) => other.group !== study.group)].slice(0, count);
}
