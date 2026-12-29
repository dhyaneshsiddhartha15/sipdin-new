/** Local pages. One only where we have real work to show in or around that city. */

export type City = {
  path: string;
  name: string;
  seo: { title: string; description: string };
  title: string;
  intro: string;
  work: ["case-studies" | "recent-work", string][];
  workTitle: string;
  kinds: { title: string; text: string; label: string; href: string }[];
  kindsTitle: string;
  areas: string;
};

export const CITIES: City[] = [
  {
    path: "/website-design-rishikesh",
    name: "Rishikesh",
    seo: {
      title: "Website Design in Rishikesh, from ₹2,499 | Sidpin Digital",
      description: "Websites for hotels, yoga schools, cafes and travel companies in Rishikesh. See local work, clear prices and your own name on a finished design. Office at Haripur Kalan.",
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
    seo: {
      title: "Website Design in Dehradun, with Clear Prices | Sidpin Digital",
      description: "Websites and online stores for institutes, shops, hotels and gyms in Dehradun. See RITM and Camera Market Dehradun, with prices from ₹2,499 and one team you can meet.",
    },
    title: "Website design in Dehradun, with work you can check",
    intro: "We built the website of the hospitality institute RITM and the online store of Camera Market Dehradun. Open both, then talk to us. Ready-made from ₹2,499, made for you from ₹15,000.",
    workTitle: "Our work in Dehradun and nearby",
    work: [["case-studies", "ritm-hospitality-institute-website"], ["case-studies", "camera-market-dehradun-photography-e-commerce"], ["case-studies", "panchbhoot-yatra-travel-website"]],
    kindsTitle: "What do you run here?",
    kinds: [
      { title: "A shop", text: "Products with price and stock, online payment, and a shop that is open at night too.", label: "Online stores", href: "/services/ecommerce-development" },
      { title: "An institute or a school", text: "Courses side by side, in English and Hindi, with enquiries on WhatsApp.", label: "Websites made for you", href: "/services/web-development" },
      { title: "A hotel or a cafe", text: "Rooms or menu, prices, photos and the way there.", label: "Ready-made designs", href: "/ready-websites" },
      { title: "A gym", text: "Fees, batches, trainers and a trial day.", label: "Gym websites", href: "/gym-website-design" },
    ],
    areas: "Rajpur Road, Clement Town, Prem Nagar, Sahastradhara Road, Doiwala, Mussoorie and Haripur Kalan",
  },
];

export const getCity = (name: string) => CITIES.find((city) => city.name === name)!;
