/**
 * "One system for your business in Rishikesh": the words for each kind of business.
 *
 * Rules for editing:
 * - Start from the owner's day and problem, not from our services.
 * - Promise only what we run ourselves. Never promise bookings, students or sales.
 * - `example` texts are made-up messages and are labelled "Example" on the page.
 * - `proof` is real client work only. Leave it out when there is none.
 */

export type SystemStep = { title: string; text: string };

export type Proof = { name: string; what: string; image?: string; alt?: string; logos?: { src: string; alt: string }[]; href?: string };

export type RishikeshBusiness = {
  key: string;
  label: string;
  /** Used in the WhatsApp message: "I run a yoga school in Rishikesh". */
  run: string;
  /** First half of the headline. The second half is always "We look after the rest." */
  headline: string;
  problem: string;
  steps: [SystemStep, SystemStep, SystemStep, SystemStep];
  example: {
    reel: string;
    page: string;
    pageItems: [string, string, string];
    ask: string;
    reply: string;
    list: [string, string][];
  };
  proof?: Proof;
  more?: { label: string; href: string };
};

export const RISHIKESH_BUSINESSES: RishikeshBusiness[] = [
  {
    key: "yoga",
    label: "Yoga school",
    run: "I run a yoga school",
    headline: "You teach yoga.",
    problem: "Students look at many schools before they choose one. A good reel or a good website alone is not enough.",
    steps: [
      { title: "Students find you", text: "Reels of your classes, Google Maps, and ads where your students live." },
      { title: "They trust you", text: "Dates, fees and teachers, clear on your own website." },
      { title: "They message you", text: "One tap opens WhatsApp. Ready answers help you reply fast." },
      { title: "You see everything", text: "Who asked, paid or needs a reply, in one app on your phone." },
    ],
    example: {
      reel: "Morning class by the Ganga",
      page: "200-hour teacher training",
      pageItems: ["Dates", "Fees", "Teachers"],
      ask: "Hi, any place in the March course?",
      reply: "Yes. Sending dates now.",
      list: [["Anna, March", "Reply today"], ["David, retreat", "Booked"], ["Meera, 100-hour", "Fees sent"]],
    },
    proof: {
      name: "Yog Adhyayan, Hith Yoga and Panchbhoot Yog",
      what: "A yoga school and two yoga brands we have worked with.",
      logos: [
        { src: "/logos/wall/vacation.webp", alt: "Yog Adhyayan Yoga School logo" },
        { src: "/work/hith-yoga.jpg", alt: "Hith Yoga logo" },
        { src: "/work/panchbhoot-yog.jpg", alt: "Panchbhoot Yog logo" },
      ],
      href: "/recent-work/hith-yoga",
    },
  },
  {
    key: "hotel",
    label: "Hotel or homestay",
    run: "I run a hotel or homestay",
    headline: "You look after guests.",
    problem: "Booking sites take a commission on each stay. Your own website and your own WhatsApp don't.",
    steps: [
      { title: "Guests find you", text: "Films of your rooms and view, Google Maps, and ads before the season." },
      { title: "They trust you", text: "Real rooms and prices, on your own website." },
      { title: "They message you", text: "They ask on WhatsApp and book with you directly." },
      { title: "You see everything", text: "Who asked, booked or still has to pay, in one app on your phone." },
    ],
    example: {
      reel: "Sunrise from the balcony",
      page: "Rooms by the Ganga",
      pageItems: ["Photos", "Prices", "Map"],
      ask: "Do you have a room from 12 to 15 March?",
      reply: "Yes, river view is free.",
      list: [["Sharma, 12 March", "Booked"], ["Emma, 3 nights", "Reply today"], ["Group of 8", "Price sent"]],
    },
    proof: {
      name: "Raga on the Ganges",
      what: "Film and social media for a riverside resort in Rishikesh.",
      image: "/clients/raga-on-the-ganges.webp",
      alt: "Three people meditating on stone steps beside the Ganga",
      href: "/recent-work/raga-rishikesh",
    },
    more: { label: "Hotel film prices", href: "/hotel-video-production-rishikesh" },
  },
  {
    key: "cafe",
    label: "Cafe",
    run: "I run a cafe",
    headline: "You make the food.",
    problem: "New visitors come to Rishikesh all the time, and they choose where to eat on Google Maps and Instagram.",
    steps: [
      { title: "Visitors find you", text: "Reels of your food and place, and a Google listing kept up to date." },
      { title: "They want to come", text: "Menu, photos, timings and directions, all correct." },
      { title: "They message you", text: "They ask on WhatsApp for a table, a birthday or a group." },
      { title: "You see everything", text: "Tables, group orders and messages, in one app on your phone." },
    ],
    example: {
      reel: "Fresh from the kitchen",
      page: "Today's menu",
      pageItems: ["Menu", "Timings", "Map"],
      ask: "Can we get a table for 6 tonight?",
      reply: "Yes, 8 pm is free.",
      list: [["Table for 6, 8 pm", "Booked"], ["Birthday, Sunday", "Reply today"], ["Group of 15", "Price sent"]],
    },
    more: { label: "Cafe reel shoots in Rishikesh", href: "/cafe-reels-rishikesh" },
  },
  {
    key: "tours",
    label: "Tours or rafting",
    run: "I run tours or rafting",
    headline: "You run the trips.",
    problem: "Travellers ask several operators at once. The first clear answer often gets the booking.",
    steps: [
      { title: "Travellers find you", text: "Videos from your real trips, Google Maps, and ads before the season." },
      { title: "They trust you", text: "Trips, prices and safety, clear on your own website." },
      { title: "They message you", text: "They ask on WhatsApp. Ready answers help you reply first." },
      { title: "You see everything", text: "Who asked, who booked and which trip has space, in one app." },
    ],
    example: {
      reel: "First rapid of the day",
      page: "Rafting from Shivpuri",
      pageItems: ["Price", "Timings", "Safety"],
      ask: "Rafting for 4 people on Sunday?",
      reply: "Yes, 10 am has space.",
      list: [["Sunday, 4 people", "Booked"], ["Camping, 2 days", "Reply today"], ["Office group, 20", "Price sent"]],
    },
    proof: {
      name: "Panchbhoot Yatra",
      what: "Travel website for Char Dham and Kumbh trips.",
      image: "/clients/panchbhoot-yatra.webp",
      alt: "Home page of the Panchbhoot Yatra website, with a search for Char Dham trips",
    },
  },
  {
    key: "teacher",
    label: "Teacher or creator",
    run: "I am a teacher or creator",
    headline: "You teach and create.",
    problem: "Filming, editing, posting and replying takes time away from the people you teach.",
    steps: [
      { title: "People find you", text: "We film your talks and turn them into reels and long videos." },
      { title: "They follow you", text: "Your story, events and videos, together on your own website." },
      { title: "They message you", text: "They ask on WhatsApp about an event, a session or a retreat." },
      { title: "You see everything", text: "Sign-ups, messages and payments, in one app on your phone." },
    ],
    example: {
      reel: "One minute from today's talk",
      page: "Next retreat",
      pageItems: ["Dates", "Place", "Videos"],
      ask: "When is the next retreat?",
      reply: "In April. Details here.",
      list: [["Sara, April", "Signed up"], ["Rahul, online", "Reply today"], ["Lena, session", "Details sent"]],
    },
    proof: {
      name: "A Himalayan Yogi",
      what: "Films, reels and posters for a spiritual teacher in Rishikesh, for events there and in London.",
      image: "/clients/a-himalayan-yogi.webp",
      alt: "A Himalayan Yogi seated beside the Ganga at sunset, with the title Omkar Initiation",
      href: "/recent-work/himalayan-yogi",
    },
  },
  {
    key: "shop",
    label: "Shop or studio",
    run: "I run a shop or studio",
    headline: "You make and sell.",
    problem: "People love your work when they visit. Then they go home, and you lose touch.",
    steps: [
      { title: "Visitors find you", text: "Reels of how things are made, and a Google listing with the right timings." },
      { title: "They buy or book", text: "An online shop or class booking that works after they go home." },
      { title: "They message you", text: "They ask on WhatsApp about a product, a class or delivery." },
      { title: "You see everything", text: "Orders, class bookings and messages, in one app on your phone." },
    ],
    example: {
      reel: "A bowl on the wheel",
      page: "Pottery class",
      pageItems: ["Price", "Timings", "Shop"],
      ask: "Can you send this bowl to Delhi?",
      reply: "Yes. Here is the price.",
      list: [["Bowl to Delhi", "Paid"], ["Class for 2, Friday", "Booked"], ["Cafe, 30 cups", "Reply today"]],
    },
    proof: {
      name: "Rishikesh Pottery Studio",
      what: "Brand guidelines, Instagram and the launch of a second studio.",
      image: "/clients/rishikesh-pottery-studio.webp",
      alt: "Two people shaping clay together on a potter's wheel",
    },
  },
];
