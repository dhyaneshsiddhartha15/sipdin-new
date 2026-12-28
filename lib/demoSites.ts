/**
 * The six sample websites that the homepage builds from a visitor's business name.
 * Everything here is sample wording. It never names a real client.
 */

export type DemoKind = "hotel" | "cafe" | "yoga" | "clinic" | "shop" | "tours";

export type DemoSite = {
  /** Word in the picker. */
  label: string;
  /** Shown until the visitor types a name. */
  example: string;
  /** Colour of the room around the website. White text sits on it. */
  room: string;
  /** Colour laid under the words so they stay readable on the picture. */
  wash: string;
  /** Text and button colours inside the sample site. */
  ink: string;
  button: string;
  buttonInk: string;
  serif?: boolean;
  nav: [string, string, string];
  line: string;
  cta: string;
  module: { type: "booking" | "list" | "slots" | "products"; items: [string, string][] };
  /** The rest of the story, told with the same business. */
  search: string;
  ad: string;
  person: string;
  message: string;
  reply: string;
  result: string;
};

export const DEMO_ORDER: DemoKind[] = ["hotel", "cafe", "yoga", "clinic", "shop", "tours"];

export const DEMO_SITES: Record<DemoKind, DemoSite> = {
  hotel: {
    label: "Hotel",
    example: "Hotel Devdaru",
    room: "#232a72",
    wash: "#1f2557",
    ink: "#ffffff",
    button: "#ffcf82",
    buttonInk: "#1a2042",
    serif: true,
    nav: ["Rooms", "Food", "Location"],
    line: "Quiet rooms. Mountain mornings.",
    cta: "Check dates",
    module: { type: "booking", items: [["Arrive", "Fri 16"], ["Leave", "Sun 18"], ["Guests", "2"]] },
    search: "hotel near me with mountain view",
    ad: "Your room is facing the mountains",
    person: "Meera",
    message: "Is a mountain room free from Friday to Sunday?",
    reply: "Yes, for 2 guests. Shall I hold it for you?",
    result: "Room booked",
  },
  cafe: {
    label: "Cafe",
    example: "Chai Pahadi",
    room: "#7a3512",
    wash: "#f1a13a",
    ink: "#3a1607",
    button: "#1f5a49",
    buttonInk: "#ffffff",
    nav: ["Menu", "Our story", "Find us"],
    line: "Hot chai, fresh buns, window seats.",
    cta: "See the menu",
    module: { type: "list", items: [["Masala chai", "All day"], ["Bun maska", "Fresh at 8"], ["Window table", "Book it"]] },
    search: "best chai near me",
    ad: "Rain outside. Chai inside.",
    person: "Rohit",
    message: "Can you keep the window table for 4 at 5 pm?",
    reply: "Done. See you at 5.",
    result: "Table booked",
  },
  yoga: {
    label: "Yoga school",
    example: "Udaya Yoga School",
    room: "#a03c2b",
    wash: "#f9c9a4",
    ink: "#3b1530",
    button: "#3b1530",
    buttonInk: "#ffffff",
    serif: true,
    nav: ["Courses", "Teachers", "Stay"],
    line: "Learn slowly. Teach with confidence.",
    cta: "See course dates",
    module: { type: "slots", items: [["6:00", "Pranayama"], ["7:30", "Hatha"], ["17:00", "Meditation"]] },
    search: "yoga teacher training rishikesh",
    ad: "Meet your teacher before you travel",
    person: "Anna",
    message: "I am a beginner. Is the March course right for me?",
    reply: "Yes. I will send you a video from the teacher.",
    result: "Place reserved",
  },
  clinic: {
    label: "Clinic",
    example: "Aarogya Dental",
    room: "#0c5a4d",
    wash: "#bfe3d6",
    ink: "#0a3a32",
    button: "#0f6f8f",
    buttonInk: "#ffffff",
    nav: ["Treatments", "Doctors", "Timings"],
    line: "Gentle care, on time.",
    cta: "Book a visit",
    module: { type: "slots", items: [["5:00", "Free"], ["5:30", "Free"], ["6:00", "Free"]] },
    search: "dentist near me open today",
    ad: "See the doctor today, without the queue",
    person: "Farhan",
    message: "Can I come today after 5?",
    reply: "5:30 is free. I have kept it for you.",
    result: "Visit booked",
  },
  shop: {
    label: "Shop",
    example: "Kesari Store",
    room: "#a51c2c",
    wash: "#fb6458",
    ink: "#ffffff",
    button: "#ffffff",
    buttonInk: "#a51c2c",
    nav: ["New", "Best sellers", "Track order"],
    line: "Good things, made close to home.",
    cta: "Shop now",
    module: { type: "products", items: [["Tote bag", "In stock"], ["Rose syrup", "In stock"], ["Cotton stole", "New"]] },
    search: "handmade gifts online",
    ad: "The gift they will not have already",
    person: "Kavya",
    message: "Do you deliver to Pune by Saturday?",
    reply: "Yes, if you order today.",
    result: "Order placed",
  },
  tours: {
    label: "Tours",
    example: "Himgiri Travels",
    room: "#0b4fa3",
    wash: "#1a6fcb",
    ink: "#ffffff",
    button: "#ff7a1a",
    buttonInk: "#1c0d02",
    nav: ["Trips", "Dates", "Contact"],
    line: "Small groups. Big mountains.",
    cta: "Plan my trip",
    module: { type: "list", items: [["Valley weekend", "2 days"], ["Four temples", "11 days"], ["First trek", "5 days"]] },
    search: "char dham yatra package from delhi",
    ad: "Your parents will thank you for this one",
    person: "Suresh",
    message: "4 people from Delhi in May. What is the plan?",
    reply: "Here is the day-by-day plan and the price.",
    result: "Trip confirmed",
  },
};
